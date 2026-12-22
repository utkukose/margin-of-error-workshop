"""
Hata Payı / Margin of Error: live session server.

A small FastAPI application that connects the projector screen and the phones of the participants over
WebSockets. The projector decides which activity is open, the phones send their answers, and the server
passes the answers on to the projector, where the analysis runs. Everything is kept in memory: no e-mail
address or password is requested, nothing is written to disk, and a room is forgotten ten hours after it
was created. The web application in ../docs is served by the same process.

Settings (environment variables):
  HP_ORIGINS           other addresses whose pages may use this server, separated by commas
                       (pages served by this server itself are always accepted)
  HP_ROOM_TTL          lifetime of a room in seconds (36000)
  HP_MAX_PARTICIPANTS  largest number of participants in a room (400)
  HP_STATIC            folder of the web application (../docs)

Prof. Dr. Utku Kose, 2026.
"""

import asyncio
import json
import os
import random
import secrets
import time
import unicodedata
from collections import Counter
from contextlib import asynccontextmanager
from typing import Any, Dict, List, Optional
from urllib.parse import urlsplit

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

HERE = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.environ.get("HP_STATIC", os.path.join(HERE, "..", "docs"))
ORIGINS = [o.strip().rstrip("/") for o in os.environ.get("HP_ORIGINS", "https://utkukose.github.io").split(",") if o.strip()]
ROOM_TTL = int(os.environ.get("HP_ROOM_TTL", str(10 * 3600)))
MAX_PARTICIPANTS = int(os.environ.get("HP_MAX_PARTICIPANTS", "400"))
MAX_MESSAGE = 16 * 1024          # largest message of a phone, in characters
MAX_PRESENTER = 1024 * 1024      # largest message of the projector, in characters
MAX_KEYS = 12                    # largest number of keys in one answer
NAME_MAX = 20
AVATAR_MAX = 999999
FLUSH_EVERY = 0.25               # the projector receives new answers at most four times a second
GRACE = 3.0                      # answers on their way when the time ends are still accepted
N_ADJ, N_NOUN = 16, 16           # number of adjectives and nouns of the nicknames


# --------------------------------------------------------------------------- #
# Model                                                                       #
# --------------------------------------------------------------------------- #

class Participant:
    def __init__(self, pid: str, group: str, lvl: str, adj: int, noun: int, num: int, team: str, name: str, av: Optional[int]):
        self.pid = pid
        self.group, self.lvl = group, lvl
        self.adj, self.noun, self.num = adj, noun, num
        self.team = team
        self.name = name
        self.av = av
        self.ws: Optional[WebSocket] = None
        self.answers: Dict[str, Any] = {}
        self.joined = time.time()
        self.bucket, self.bucket_t = 20.0, time.time()

    def me(self) -> Dict[str, Any]:
        """What a participant receives about their own place in the room."""
        return dict(self.pawn(), t="you", pid=self.pid, lvl=self.lvl, answers=self.answers)

    def pawn(self) -> Dict[str, Any]:
        """What the projector receives about a participant."""
        return {"adj": self.adj, "noun": self.noun, "num": self.num, "name": self.name, "av": self.av,
                "group": self.group, "team": self.team}

    def allow(self) -> bool:
        """At most 20 answers at once and 8 a second."""
        now = time.time()
        self.bucket = min(20.0, self.bucket + (now - self.bucket_t) * 8.0)
        self.bucket_t = now
        if self.bucket < 1:
            return False
        self.bucket -= 1
        return True


class Room:
    def __init__(self, code: str, key: str):
        self.code, self.key = code, key
        self.created = time.time()
        self.presenters: List[WebSocket] = []
        self.people: Dict[str, Participant] = {}
        self.stage: Dict[str, Any] = {}
        self.timer: Optional[Dict[str, Any]] = None
        self.saved: Any = None
        self.dirty = self.roster_dirty = True
        self.closed = False

    def timer_info(self) -> Optional[Dict[str, Any]]:
        tm, st = self.timer, self.stage
        if not tm or tm["id"] != st.get("id") or tm["phase"] != st.get("phase"):
            return None
        return {"id": tm["id"], "phase": tm["phase"], "left": int(1000 * (tm["ends"] - time.time())), "total": int(1000 * tm["total"])}

    def roster(self) -> Dict[str, Any]:
        return {"t": "roster", "n": len(self.people), "online": sum(1 for p in self.people.values() if p.ws is not None)}

    def assign_team(self, group: str, lvl: str) -> str:
        """The two teams are balanced by level of study. Ties are broken at random."""
        def key(team: str):
            mates = [p for p in self.people.values() if p.team == team]
            same = [p for p in mates if p.group == group]
            return (len(same), sum(1 for p in same if p.lvl == lvl), len(mates), random.random())
        return min(("m", "s"), key=key)

    def unique_name(self, name: str) -> str:
        """A chosen name is kept as typed. A name already in the room gets a number."""
        taken = {p.name.casefold() for p in self.people.values() if p.name}
        if not name or name.casefold() not in taken:
            return name
        for k in range(2, 100):
            cand = f"{name[:NAME_MAX - 3].rstrip()} {k}"
            if cand.casefold() not in taken:
                return cand
        return ""

    def nickname(self):
        """An adjective, a noun and a number that nobody else in the room has."""
        used = {(p.adj, p.noun, p.num) for p in self.people.values()}
        while True:
            c = (random.randrange(N_ADJ), random.randrange(N_NOUN), random.randint(10, 99))
            if c not in used:
                return c

    def accepting(self, sid: str) -> bool:
        st, tm = self.stage, self.timer
        if st.get("id") != sid or st.get("type") != "map" or st.get("phase") != "open":
            return False
        return not (tm and tm["id"] == sid and tm["phase"] == "open" and time.time() > tm["ends"] + GRACE)

    def answers(self, sid: str) -> Dict[str, Any]:
        """The answers to one activity, as one list of number pairs per key. Position i of every list belongs
        to the same participant: answers with other keys than the rest are left out, and the keys a and b,
        the numbers of the nickname, are filled in here and not taken from the phone."""
        rows = []
        for p in self.people.values():
            pairs = (p.answers.get(sid) or {}).get("p")
            if pairs:
                rows.append(dict(pairs, a=[p.adj, p.noun], b=[p.num // 10, p.num % 10]))
        if not rows:
            return {"n": 0, "tasks": {}}
        keys = Counter(tuple(sorted(r)) for r in rows).most_common(1)[0][0]
        rows = [r for r in rows if tuple(sorted(r)) == keys]
        return {"n": len(rows), "tasks": {k: {"pts": [r[k] for r in rows]} for k in keys}}


ROOMS: Dict[str, Room] = {}


# --------------------------------------------------------------------------- #
# Input                                                                       #
# --------------------------------------------------------------------------- #

def clean_name(raw: Any) -> str:
    """Display names: printable characters only, single spaces, at most NAME_MAX characters."""
    if not isinstance(raw, str):
        return ""
    s = unicodedata.normalize("NFC", raw[:200])
    s = "".join(ch for ch in s if unicodedata.category(ch)[0] != "C")
    return " ".join(s.split())[:NAME_MAX].strip()


def clean_avatar(raw: Any) -> Optional[int]:
    return raw if isinstance(raw, int) and not isinstance(raw, bool) and 0 <= raw <= AVATAR_MAX else None


def clean_answer(data: Any) -> Optional[Dict[str, Any]]:
    """An answer is a set of keys, each with a pair of whole numbers from 0 to 100."""
    pairs = data.get("p") if isinstance(data, dict) else None
    if not isinstance(pairs, dict) or not pairs or len(pairs) > MAX_KEYS:
        return None
    out = {}
    for k, v in pairs.items():
        if not (isinstance(v, (list, tuple)) and len(v) == 2 and all(isinstance(x, (int, float)) and abs(x) < 1e6 for x in v)):
            return None
        out[str(k)[:12]] = [max(0, min(100, int(round(x)))) for x in v]
    return {"p": out}


def parse(raw: str, limit: int) -> Dict[str, Any]:
    if len(raw) > limit:
        return {}
    try:
        msg = json.loads(raw)
    except ValueError:
        return {}
    return msg if isinstance(msg, dict) else {}


# --------------------------------------------------------------------------- #
# Output                                                                      #
# --------------------------------------------------------------------------- #

async def send(ws: Optional[WebSocket], msg: Dict[str, Any]) -> None:
    await broadcast([ws], msg)


async def broadcast(sockets: List[Optional[WebSocket]], msg: Dict[str, Any]) -> None:
    data = json.dumps(msg, ensure_ascii=False, separators=(",", ":"))

    async def one(ws: WebSocket) -> None:
        try:
            await ws.send_text(data)
        except Exception:
            pass
    await asyncio.gather(*(one(ws) for ws in sockets if ws is not None))


async def to_presenters(room: Room, msg: Dict[str, Any]) -> None:
    await broadcast(list(room.presenters), msg)


async def to_people(room: Room, msg: Dict[str, Any]) -> None:
    await broadcast([p.ws for p in room.people.values()], msg)


async def flusher() -> None:
    """Passes new answers and the number of connected phones on to the projector, and forgets old rooms."""
    swept = time.time()
    while True:
        await asyncio.sleep(FLUSH_EVERY)
        for room in list(ROOMS.values()):
            try:
                if room.roster_dirty and room.presenters:
                    room.roster_dirty = False
                    await to_presenters(room, room.roster())
                if room.dirty and room.presenters and room.stage.get("type") == "map":
                    room.dirty = False
                    sid = room.stage["id"]
                    await to_presenters(room, {"t": "agg", "id": sid, "phase": room.stage["phase"], "data": room.answers(sid)})
            except Exception:
                pass
        if time.time() - swept > 60:
            swept = time.time()
            for code, room in list(ROOMS.items()):
                if swept - room.created > ROOM_TTL:
                    await close_room(room)
                    ROOMS.pop(code, None)


async def close_room(room: Room) -> None:
    """Ends the session: every screen is told, the phones are disconnected and nobody can join any more."""
    room.closed = True
    room.timer = None
    for p in list(room.people.values()):
        ws = p.ws
        if ws is not None:
            await send(ws, {"t": "closed", "room": room.code})
            try:
                await ws.close(code=4410)
            except Exception:
                pass
    await to_presenters(room, {"t": "closed", "room": room.code})


# --------------------------------------------------------------------------- #
# HTTP                                                                        #
# --------------------------------------------------------------------------- #

@asynccontextmanager
async def lifespan(_app):
    task = asyncio.create_task(flusher())
    yield
    task.cancel()


app = FastAPI(title="Margin of Error live server", docs_url=None, redoc_url=None, openapi_url=None, lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=ORIGINS, allow_methods=["GET", "POST"], allow_headers=["*"])


@app.middleware("http")
async def revalidate(request, call_next):
    """Browsers check the pages again on every load, so an update reaches every phone at once."""
    response = await call_next(request)
    response.headers["Cache-Control"] = "no-store" if request.url.path.startswith("/api/") else "no-cache"
    return response


@app.get("/api/health")
async def health():
    return {"ok": True, "app": "margin-of-error", "rooms": len(ROOMS)}


@app.post("/api/rooms")
async def create_room():
    rnd = random.SystemRandom()
    for _ in range(2000):
        code = str(rnd.randint(1000, 9999))
        if code not in ROOMS:
            room = ROOMS[code] = Room(code, secrets.token_urlsafe(18))
            return {"room": code, "key": room.key}
    raise HTTPException(503, "No free room code")


# --------------------------------------------------------------------------- #
# WebSocket                                                                   #
# --------------------------------------------------------------------------- #

def origin_ok(ws: WebSocket) -> bool:
    origin = ws.headers.get("origin")
    return origin is None or origin in ORIGINS or urlsplit(origin).netloc == ws.headers.get("host")


async def refuse(ws: WebSocket, msg: Dict[str, Any], code: int) -> None:
    await ws.accept()
    await send(ws, msg)
    await ws.close(code=code)


@app.websocket("/ws")
async def endpoint(ws: WebSocket, room: str = "", role: str = "participant", key: str = "", pid: str = ""):
    rm = ROOMS.get(room)
    if not origin_ok(ws):
        await ws.close(code=4403)
    elif rm is None:
        await refuse(ws, {"t": "error", "code": "noroom"}, 4404)
    elif role == "presenter" and not secrets.compare_digest(key.encode(), rm.key.encode()):
        await refuse(ws, {"t": "error", "code": "badkey"}, 4401)
    elif rm.closed:
        await refuse(ws, {"t": "closed", "room": rm.code}, 4410)
    elif role == "presenter":
        await presenter_loop(ws, rm)
    else:
        await participant_loop(ws, rm, pid)


async def presenter_loop(ws: WebSocket, room: Room) -> None:
    await ws.accept()
    room.presenters.append(ws)
    await send(ws, {"t": "welcome", "room": room.code, "saved": room.saved, "stage": room.stage,
                    "people": [p.pawn() for p in room.people.values()]})
    await send(ws, room.roster())
    room.dirty = True
    try:
        while True:
            msg = parse(await ws.receive_text(), MAX_PRESENTER)
            t = msg.get("t")
            if t == "stage":
                st = msg.get("stage")
                if not isinstance(st, dict) or not st.get("id"):
                    continue
                room.stage = {"id": str(st["id"])[:24], "type": str(st.get("type", ""))[:12],
                              "phase": str(st.get("phase", ""))[:12], "pub": st.get("pub") or {}}
                room.dirty = True
                await to_people(room, {"t": "stage", "stage": room.stage, "timer": room.timer_info()})
            elif t == "timer":
                sid, phase = str(msg.get("id", ""))[:24], str(msg.get("phase", ""))[:12]
                left, total = msg.get("left"), msg.get("total")
                if isinstance(left, (int, float)) and isinstance(total, (int, float)) and total > 0:
                    room.timer = {"id": sid, "phase": phase, "ends": time.time() + max(0.0, float(left)), "total": float(total)}
                else:
                    room.timer = None
                await to_people(room, dict(room.timer_info() or {"id": sid, "phase": phase, "left": None, "total": None}, t="timer"))
            elif t == "save":
                room.saved = msg.get("blob")
            elif t == "reset":
                room.timer = None
                room.dirty = True
                for p in list(room.people.values()):
                    p.answers.clear()
                    await send(p.ws, p.me())
            elif t == "close":
                await close_room(room)
            elif t == "ping":
                await send(ws, {"t": "pong"})
    except WebSocketDisconnect:
        pass
    except Exception:
        pass
    finally:
        if ws in room.presenters:
            room.presenters.remove(ws)


async def participant_loop(ws: WebSocket, room: Room, pid: str) -> None:
    await ws.accept()
    me = room.people.get(pid) if pid else None
    if me is None:
        await send(ws, {"t": "hello", "stage": room.stage})
    else:
        old, me.ws = me.ws, ws
        if old is not None:
            try:
                await old.close(code=4000)
            except Exception:
                pass
        await send(ws, me.me())
        await send(ws, {"t": "stage", "stage": room.stage, "timer": room.timer_info()})
        room.roster_dirty = True
    try:
        while True:
            msg = parse(await ws.receive_text(), MAX_MESSAGE)
            t = msg.get("t")
            if t == "join" and me is None:
                if len(room.people) >= MAX_PARTICIPANTS:
                    await send(ws, {"t": "error", "code": "full"})
                    continue
                group = "a" if msg.get("group") == "a" else "i"
                lvl = "p" if msg.get("lvl") == "p" else "y"
                adj, noun, num = room.nickname()
                me = Participant(secrets.token_urlsafe(12), group, lvl, adj, noun, num, room.assign_team(group, lvl),
                                 room.unique_name(clean_name(msg.get("name"))), clean_avatar(msg.get("av")))
                me.ws = ws
                room.people[me.pid] = me
                room.roster_dirty = True
                await to_presenters(room, dict(me.pawn(), t="joined"))
                await send(ws, me.me())
                await send(ws, {"t": "stage", "stage": room.stage, "timer": room.timer_info()})
            elif t == "answer" and me is not None:
                if not me.allow():
                    continue
                sid = str(msg.get("id", ""))[:24]
                if not room.accepting(sid):
                    await send(ws, {"t": "nack", "id": sid})
                    continue
                data = clean_answer(msg.get("data"))
                if data is None:
                    continue
                me.answers[sid] = data
                room.dirty = True
                await send(ws, {"t": "ack", "id": sid})
            elif t == "ping":
                await send(ws, {"t": "pong"})
    except WebSocketDisconnect:
        pass
    except Exception:
        pass
    finally:
        if me is not None and me.ws is ws:
            me.ws = None
            room.roster_dirty = True


# The web application is mounted last, so that it does not cover the routes above.
if os.path.isdir(STATIC_DIR):
    app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="web")
