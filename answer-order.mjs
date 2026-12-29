/* Answer positions.

   Every multiple-choice item on this site was written with the right answer
   first, so the key was the same in every quiz: pick A and you pass. This
   module spreads the right answer evenly over the four positions at build
   time, and it is the only thing that decides where it sits.

   Why the build and not the browser:
     - A learner's place survives a reload and a redeploy, because the order is
       fixed by this function, not by Math.random().
     - Feedback that talks about an option still means the same option.
     - The key can be audited: `node audit-answers.mjs` prints the position of
       the right answer for every item on the built site.

   How it stays balanced: within one group (one lesson's practice, one review,
   one test section, one TCF level) each item takes the position that has been
   used least so far, with a seeded coin toss between equally empty positions.
   The counts can never differ by more than one. It also never takes the
   position the item before it took, unless balance forces that, so a quiz does
   not show a run of the same letter either.

   The seed is the group's name, so the result is stable: the same content
   gives the same order on every build and every machine.

   What does not move: an option whose text refers to another option's position
   ("both a and b", "all of the above", "the second one"). Moving it would make
   it a lie, so those items keep the order they were written in and
   audit-answers.mjs lists them. */

const hash = (s) => {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
};

const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = (list, rand) => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const t = list[i];
    list[i] = list[j];
    list[j] = t;
  }
  return list;
};

const POSITIONAL = /\bboth [a-d] and [a-d]\b|\ball of the above\b|\bnone of the above\b|\boption [a-d]\b|\bthe (first|second|third|fourth|last) (option|one)\b/i;

const touched = new WeakSet();

export const talksAboutAPosition = (q) => Array.isArray(q.opts) && q.opts.some((o) => POSITIONAL.test(String(o)));

export const isMultipleChoice = (q) => !!q && Array.isArray(q.opts) && Number.isInteger(q.a) && q.a >= 0 && q.a < q.opts.length;

/* Spread the right answer of `items` (an array of { opts, a }) over positions,
   in place. `key` names the group and is the only source of randomness. */
export function balanceAnswerPositions(items, key) {
  const movable = (items || []).filter((q) => isMultipleChoice(q) && !talksAboutAPosition(q) && !touched.has(q));
  if (!movable.length) return items;

  const rand = rng(hash(key));
  const used = [];
  let previous = -1;

  for (const q of movable) {
    const k = q.opts.length;
    let fewest = Infinity;
    for (let p = 0; p < k; p++) fewest = Math.min(fewest, used[p] || 0);
    const emptiest = [];
    for (let p = 0; p < k; p++) if ((used[p] || 0) === fewest) emptiest.push(p);
    const fresh = emptiest.filter((p) => p !== previous);
    const pool = fresh.length ? fresh : emptiest;
    const target = pool[Math.floor(rand() * pool.length)];
    used[target] = (used[target] || 0) + 1;
    previous = target;

    const right = q.opts[q.a];
    const others = q.opts.filter((_, i) => i !== q.a);
    shuffle(others, rng(hash(`${key}|${q.q}|${right}`)));

    const opts = [];
    for (let p = 0; p < k; p++) opts.push(p === target ? right : others.shift());
    q.opts = opts;
    q.a = target;
    touched.add(q);
  }
  return items;
}
