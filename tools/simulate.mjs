// The simulations behind the numbers of the workshop. Runs the same files as the phones and the projector.
//
//   node tools/simulate.mjs
//
// Prof. Dr. Utku Kose, 2026. MIT License.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const docs = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'assets');
globalThis.window = globalThis;
for (const f of ['js/stats.js', 'js/markov.js', 'js/hunt.js', 'js/galaxy.js', 'js/acts.js', 'js/content.js', 'data/corpus-tr.js', 'data/corpus-en.js'])
  vm.runInThisContext(readFileSync(join(docs, f), 'utf8'), { filename: f });
const { S, A, Hunt, Galaxy, Markov } = globalThis.HP;
const pc = (x, d = 1) => (100 * x).toFixed(d) + '%';

// 1. The signal hunt: recordings of pure noise
{
  const R = 4000, plan = Hunt.index(Hunt.PLAN);
  let one = 0, any = 0, bonf = 0;
  for (let i = 0; i < R; i++) {
    const p = Hunt.scan(Hunt.make('simulate-' + i)), m = Math.min(...p);
    if (p[plan] < 0.05) one++;
    if (m < 0.05) any++;
    if (m < 0.05 / 120) bonf++;
  }
  console.log(`Signal hunt, ${R} recordings of pure noise`);
  console.log(`  false alarms of the one planned analysis          ${pc(one / R)}`);
  console.log(`  at least one of the 120 analyses with p < 0.05    ${pc(any / R)}`);
  console.log(`  at least one below the Bonferroni threshold       ${pc(bonf / R)}`);
}

// 2. The "I don't know" experiment: power of the crossover design
{
  const power = (n, p0, p1, R = 4000) => {
    let hit = 0;
    for (let k = 0; k < R; k++) {
      const r = S.rng('power' + n + p0 + p1 + k), rows = [], team = {};
      for (let i = 0; i < n; i++) {
        const id = 'x' + i, v = {};
        team[id] = i % 2 ? 's' : 'm';
        for (let q = 0; q < 6; q++) v['q' + q] = [r() < (A.rule(team[id], q) ? p1 : p0) ? 4 : 0, 0];
        rows.push({ id, v });
      }
      const e = A.bilmem(rows, (id) => team[id], [0, 0, 0, 0, 0, 0].map(() => ({ a: 0 }))).idk;
      if (e && e.lo > 0) hit++;
    }
    return hit / R;
  };
  console.log('"I don\'t know" experiment, share of rooms in which the whole 95% interval lies above zero');
  for (const n of [20, 40, 80]) console.log(`  n = ${n}: ${pc(power(n, 0.1, 0.4))} when the penalty moves the share from 10% to 40%, ${pc(power(n, 0.2, 0.2))} when it does nothing`);
}

// 3. Counting galaxies: do the three intervals cover the true share?
Galaxy.catalogue((cat) => {
  const truth = S.mean(Array.from(cat.truth)), R = 4000;
  console.log(`Counting galaxies, true share of spirals ${pc(truth, 2)}`);
  for (const n of [60, 140, 260]) {
    const c = { labels: 0, ai: 0, ppi: 0 }, w = { labels: 0, ppi: 0 };
    for (let k = 0; k < R; k++) {
      const r = S.rng('ppi' + n + '-' + k), ids = r.shuffle(Array.from({ length: cat.N }, (_, i) => i)).slice(0, n);
      const e = S.ppi(ids.map((i) => (r() < 0.03 ? 1 - cat.truth[i] : cat.truth[i])), ids.map((i) => cat.ai[i]), Array.from(cat.ai));
      for (const m of ['labels', 'ai', 'ppi']) if (e[m].lo <= truth && truth <= e[m].hi) c[m]++;
      w.labels += (e.labels.hi - e.labels.lo) / 2 / R; w.ppi += (e.ppi.hi - e.ppi.lo) / 2 / R;
    }
    console.log(`  ${n} labels: coverage of labels only ${pc(c.labels / R)}, AI only ${pc(c.ai / R)}, prediction-powered ${pc(c.ppi / R)}. Mean margin of error ${pc(w.labels)} and ${pc(w.ppi)}`);
  }
});

// 4. The letter model on text that it has not seen
for (const l of ['tr', 'en']) {
  const t = globalThis.HP_CORPUS[l], cut = Math.floor(t.length * 0.95), m = new Markov.Model(t.slice(0, cut), l, 5), x = t.slice(cut, cut + 6000);
  console.log(`Letter model (${l}), bits per letter on unseen text for a context of 0 to 5 letters: ${[0, 1, 2, 3, 4, 5].map((k) => m.bits(x, k).toFixed(2)).join(', ')}`);
}
