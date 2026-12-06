const test = require('node:test'), assert = require('node:assert/strict');
const Q = require('../assets/js/quiz-core.js'), quiz = require('../data/quiz.json'), products = require('../data/products.json');
const ids = products.jars.map(j => j.id);

test('every jar in the quiz exists in the product data', () => {
  Object.keys(quiz.results).forEach(id => assert.ok(ids.includes(id), id));
  Object.values(quiz.results).forEach(r => assert.ok(ids.includes(r.pairWith)));
  quiz.questions.forEach(q => q.options.forEach(o => Object.keys(o.w).forEach(k => assert.ok(ids.includes(k), k))));
});
test('quiz has 5 to 7 questions and every jar can win', () => {
  assert.ok(quiz.questions.length >= 5 && quiz.questions.length <= 7);
  const winners = new Set();
  // exhaustive search over all answer combinations
  const n = quiz.questions.map(q => q.options.length);
  const total = n.reduce((a, b) => a * b, 1);
  for (let c = 0; c < total; c++) {
    let x = c; const ans = n.map(len => { const v = x % len; x = Math.floor(x / len); return v; });
    winners.add(Q.score(quiz, ans).top.id);
  }
  ids.forEach(id => assert.ok(winners.has(id), id + ' can never win'));
});
test('scoring is deterministic and ranks by points', () => {
  const a = Q.score(quiz, [0, 0, 0, 0, 0, 0]);
  assert.deepEqual(a, Q.score(quiz, [0, 0, 0, 0, 0, 0]));
  for (let i = 1; i < a.ranked.length; i++) assert.ok(a.ranked[i - 1].points >= a.ranked[i].points);
  assert.equal(a.ranked[0].share, 100);
});
test('a breakfast-gravy answer path lands on a biscuit or gravy jar', () => {
  const r = Q.score(quiz, [0, 0, 1, 2, 0, 4]);
  assert.ok(['country-gravy', 'buttermilk-biscuits'].includes(r.top.id), r.top.id);
});
test('result copy avoids claims we cannot make', () => {
  assert.doesNotMatch(JSON.stringify(quiz), /gluten[- ]free|plant[- ]based|vegan|healthy|\$\d/i);
});
