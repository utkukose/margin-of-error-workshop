// Simulated phones for a rehearsal of the live session.
//
//   node tools/rehearsal.mjs <live server> <room code> [number of phones]
//   node tools/rehearsal.mjs https://hatapayi.utkukose.com 4821 40
//
// Open docs/present.html, start a live session, and give its room code here. The phones join the room and answer
// every activity with the rules of docs/assets/js/bots.js. Needs Node 22 or later and no packages.
// Prof. Dr. Utku Kose, 2026. MIT License.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const [server, room, count] = process.argv.slice(2);
if (!server || !/^\d{4}$/.test(room || '')) {
  console.error('Usage: node tools/rehearsal.mjs <live server> <room code> [number of phones]');
  process.exit(1);
}
const N = Math.max(1, Math.min(300, Number(count) || 40));
const docs = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets');
globalThis.window = globalThis;
for (const f of ['js/stats.js', 'js/markov.js', 'js/hunt.js', 'js/galaxy.js', 'js/acts.js', 'js/content.js', 'js/bots.js', 'data/corpus-tr.js', 'data/corpus-en.js'])
  vm.runInThisContext(readFileSync(join(docs, f), 'utf8'), { filename: f });

const { A, C, Bots, Markov } = globalThis.HP;
const models = {};
const model = (l) => (models[l] ||= new Markov.Model(globalThis.HP_CORPUS[l], l, 5));
const NAMES = ['Ada', 'Bora', 'Ceren', 'Deniz', 'Ege', 'Funda', 'Gökhan', 'Hande', 'Irmak', 'Kaan', 'Lale', 'Mina', 'Nil', 'Onur', 'Pelin', 'Rüya', 'Sinan', 'Tuna', 'Umay', 'Yağız'];
const stat = { joined: 0, sent: 0, ack: 0, nack: 0, closed: 0 };

function phone(k) {
  const ws = new WebSocket(server.replace(/^http/, 'ws').replace(/\/$/, '') + `/ws?room=${room}&role=participant`);
  let me = null, seen = '';
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.t === 'hello') {
      const l = C.LEVELS[Math.random() < 0.7 ? 0 : 1];
      ws.send(JSON.stringify({ t: 'join', group: l.g, lvl: l.lvl, name: Math.random() < 0.6 ? NAMES[k % 20] + ' ' + String.fromCharCode(65 + (k * 7) % 26) + '.' : '', av: Math.floor(Math.random() * 1e6) }));
    } else if (m.t === 'you' && !me) {
      me = { adj: m.adj, noun: m.noun, num: m.num, team: m.team, lvl: C.LEVELS.find((x) => x.g === m.group && x.lvl === m.lvl).id };
      stat.joined++;
    } else if (m.t === 'stage' && me) {
      const s = m.stage, p = s.pub || {};
      if (s.phase !== 'open' || !p.a || seen === s.id) return;
      seen = s.id;
      const total = (m.timer && m.timer.left) || 9000;
      const ctx = { room, lang: p.l, model: model(p.l || 'tr'), msg: C.MSG[p.l || 'tr'], quiz: C.QUIZ, pool: p.pool, gen: p.g || 0, k: p.k, late: !!p.late };
      setTimeout(() => {
        const v = Bots.answer(p.a, me, ctx);
        ws.send(JSON.stringify({ t: 'answer', id: s.id, data: { p: Object.assign(A.idKeys(me, me.lvl), v) } }));
        stat.sent++;
      }, Math.min(total * 0.8, 12000) * (0.08 + 0.85 * Math.random()));
    } else if (m.t === 'ack') stat.ack++;
    else if (m.t === 'nack') stat.nack++;
    else if (m.t === 'closed') stat.closed++;
    else if (m.t === 'error') { console.error('The server answered:', m.code); process.exit(1); }
  };
  ws.onerror = () => { if (!me) { console.error('No connection to ' + server); process.exit(1); } };
}
for (let k = 0; k < N; k++) setTimeout(phone, k * 40, k);
setInterval(() => console.log(`phones ${stat.joined}/${N}   answers sent ${stat.sent}   accepted ${stat.ack}   late ${stat.nack}`), 5000);
