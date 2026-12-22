"""Builds the two letter streams of the counting model from public-domain texts.

    python tools/build/corpus.py <clone of birtohum/sesli-klasikler> <plain text of Project Gutenberg eBook 36>

Turkish: 18 stories by Omer Seyfettin (1884-1920), transcribed by the volunteers of Vikikaynak.
English: The War of the Worlds by H. G. Wells (1866-1946).
Only lower-case letters and single spaces are kept. The sources are listed in THIRD_PARTY_NOTICES.md.

Prof. Dr. Utku Kose, 2026. MIT License.
"""
import glob
import json
import os
import re
import sys
import unicodedata

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "docs", "assets", "data")
LETTERS = "abcçdefgğhıijklmnoöprsştuüvyz"


def clean_tr(t):
    t = t.replace("İ", "i").replace("I", "ı").lower()
    t = t.translate(str.maketrans({"â": "a", "î": "i", "û": "u", "ê": "e", "ô": "o", "q": "k", "w": "v", "x": "k"}))
    t = re.sub(r"['’`´]", "", t)
    return re.sub(" +", " ", re.sub(f"[^{LETTERS}]+", " ", t)).strip()


def clean_en(t):
    t = unicodedata.normalize("NFKD", t.lower())
    t = re.sub(r"['’_]", "", t)
    return re.sub(" +", " ", re.sub("[^a-z]+", " ", t)).strip()


def write(name, text):
    with open(os.path.join(OUT, f"corpus-{name}.js"), "w", encoding="utf-8") as f:
        f.write(f"window.HP_CORPUS=window.HP_CORPUS||{{}};window.HP_CORPUS.{name}=" + json.dumps(text, ensure_ascii=False) + ";\n")
    print(name, len(text), "characters")


def main(stories, war):
    parts = []
    for path in sorted(glob.glob(os.path.join(stories, "site", "kitap", "*", "metin.json"))):
        d = json.load(open(path, encoding="utf-8"))
        if d["yazar"] == "Ömer Seyfettin":
            parts.append(clean_tr(" ".join(x["t"] for p in d["paragraflar"] for x in p)))
            print(d["baslik"], d["kaynak"], len(parts[-1]))
    write("tr", " ".join(parts))
    raw = open(war, encoding="utf-8", errors="ignore").read()
    body = raw[raw.index("\n", raw.index("*** START")):raw.index("*** END")]
    body = body[body.find("No one would have believed"):]
    end = body.rfind("End of the Project Gutenberg")
    write("en", clean_en(body[:end] if end > 0 else body))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
