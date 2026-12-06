/* Scoring for the flavor quiz. Pure functions: answers is an array of option indexes, one per question. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CCQuiz = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function score(quiz, answers) {
    var totals = {}, max = {};
    quiz.questions.forEach(function (q, qi) {
      var best = {};
      q.options.forEach(function (o) { Object.keys(o.w).forEach(function (k) { best[k] = Math.max(best[k] || 0, o.w[k]); }); });
      Object.keys(best).forEach(function (k) { max[k] = (max[k] || 0) + best[k]; });
      var a = answers[qi];
      if (a == null || !q.options[a]) return;
      var w = q.options[a].w;
      Object.keys(w).forEach(function (k) { totals[k] = (totals[k] || 0) + w[k]; });
    });
    var ids = Object.keys(quiz.results), order = ids.slice();
    var ranked = ids.map(function (id) { return { id: id, points: totals[id] || 0, possible: max[id] || 1 }; })
      .sort(function (a, b) { return b.points - a.points || order.indexOf(a.id) - order.indexOf(b.id); });
    var topPts = ranked[0].points || 1;
    ranked.forEach(function (r) { r.share = Math.round(100 * r.points / topPts); });
    return { ranked: ranked, top: ranked[0], runnerUp: ranked[1], topPoints: topPts };
  }
  return { score: score };
});
