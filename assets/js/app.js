(function () {
  'use strict';
  var $ = CC.$, esc = CC.esc, PRODUCTS = null, QUIZ = null, jarsById = {}, answers = [], step = 0, outcome = null;

  Promise.all([CC.loadProducts(), fetch('data/quiz.json').then(function (r) { return r.json(); })]).then(function (r) {
    PRODUCTS = r[0]; QUIZ = r[1]; PRODUCTS.jars.forEach(function (j) { jarsById[j.id] = j; });
    $('#startBtn').disabled = false;
  }).catch(function (e) { $('#start').innerHTML = '<p>Could not load the quiz: ' + esc(e.message) + '</p>'; });

  $('#startBtn').addEventListener('click', function () { answers = []; step = 0; $('#start').classList.add('hidden'); $('#result').classList.add('hidden'); $('#quiz').classList.remove('hidden'); showQ(); });
  $('#backBtn').addEventListener('click', function () { if (step > 0) { step--; showQ(); } else { $('#quiz').classList.add('hidden'); $('#start').classList.remove('hidden'); } });
  $('#retake').addEventListener('click', function () { $('#result').classList.add('hidden'); $('#start').classList.remove('hidden'); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  function showQ() {
    var q = QUIZ.questions[step], n = QUIZ.questions.length;
    $('#qnum').textContent = 'Question ' + (step + 1) + ' of ' + n;
    $('#pgBar').style.width = Math.round(100 * step / n) + '%'; $('#pg').setAttribute('aria-valuenow', Math.round(100 * step / n));
    $('#qtext').textContent = q.q;
    $('#opts').innerHTML = q.options.map(function (o, i) { return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="' + (answers[step] === i) + '">' + esc(o.label) + '</button>'; }).join('');
    $('#qtext').focus({ preventScroll: true });
  }
  $('#opts').addEventListener('click', function (e) {
    var b = e.target.closest('.opt'); if (!b) return;
    answers[step] = +b.getAttribute('data-i');
    if (step < QUIZ.questions.length - 1) { step++; showQ(); } else finish();
  });

  function finish() {
    outcome = CCQuiz.score(QUIZ, answers);
    $('#pgBar').style.width = '100%';
    $('#quiz').classList.add('hidden'); $('#result').classList.remove('hidden');
    var top = outcome.top, res = QUIZ.results[top.id], jar = jarsById[top.id], pair = jarsById[res.pairWith], ru = jarsById[outcome.runnerUp.id];
    $('#resultHero').innerHTML = CC.jarSVG(jar) + '<div class="rjar">Your jar</div><div class="rtitle">' + esc(res.title) + '</div>' +
      '<h3 style="margin:6px 0">' + esc(jar.name) + '</h3><p>' + esc(res.blurb) + '</p>' +
      '<p class="small"><b class="muted">Best for:</b> ' + esc(jar.bestFor.slice(0, 3).join(', ')) + '</p>' +
      '<p class="small"><b class="muted">Try this:</b> ' + esc(res.try) + '</p>' +
      '<p class="small"><b class="muted">Pairs well with:</b> ' + esc(pair.name) + '.' + (ru.id !== pair.id ? ' <b class="muted">Runner-up:</b> ' + esc(ru.name) + '.' : '') + '</p>';
    $('#bars').innerHTML = outcome.ranked.filter(function (r) { return r.points > 0; }).slice(0, 5).map(function (r) {
      return '<div class="share-row"><span>' + esc(jarsById[r.id].short) + '</span><div class="bar"><i style="width:' + r.share + '%"></i></div><b>' + r.points + '</b></div>';
    }).join('');
    $('#facts').innerHTML = '<div><b>Ingredients:</b> ' + esc(jar.ingredients.join(', ')) + '.</div><div><b>Contains:</b> ' + esc(jar.contains) + '</div><div><b>Yield:</b> ' + esc(jar.yield) + '</div><div><b>Jar sizes:</b> ' + esc(jar.sizes.join(', ')) + '</div><div><b>Label directions:</b> ' + esc(jar.labelDirections) + '</div>';
    drawCard().then(function () { $('#resultHero').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  function resultText() {
    var res = QUIZ.results[outcome.top.id], jar = jarsById[outcome.top.id];
    return 'My Cosmic Cowboy jar: ' + jar.name + ' (' + res.title + ')\n' + res.blurb + '\nPairs well with: ' + jarsById[res.pairWith].name + '\nTake the quiz: https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/';
  }

  async function drawCard() {
    var W = 1080, H = 1350, res = QUIZ.results[outcome.top.id], jar = jarsById[outcome.top.id];
    var b = await CC.brandCanvas(W, H, 'Flavor Quiz'), ctx = b.ctx;
    ctx.textAlign = 'center'; ctx.fillStyle = CC.ORANGE; ctx.font = '700 30px Georgia, serif'; ctx.fillText('MY JAR IS', W / 2, 290);
    try { var img = await CC.svgToImage(CC.jarSVG(jar), 360, 468); ctx.drawImage(img, W / 2 - 180, 320, 360, 468); } catch (e) { /* art optional */ }
    ctx.fillStyle = CC.GOLD; ctx.font = '700 64px Georgia, serif'; var y = CC.wrap(ctx, res.title, W / 2, 855, W - 160, 70, 2);
    ctx.fillStyle = CC.CREAM; ctx.font = '700 38px Georgia, serif'; ctx.fillText(jar.name, W / 2, y + 6);
    ctx.font = '30px Georgia, serif'; ctx.fillStyle = '#d9def2'; ctx.textAlign = 'left';
    var lines = res.blurb; var ty = y + 62;
    ctx.textAlign = 'center';
    var words = lines.split(' '), line = '', ly = ty;
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > W - 200 && line) { ctx.fillText(line, W / 2, ly); ly += 40; line = w; } else line = t; });
    ctx.fillText(line, W / 2, ly);
    ctx.fillStyle = '#ffc59a'; ctx.font = 'italic 28px Georgia, serif'; ctx.fillText('Pairs well with ' + jarsById[res.pairWith].name, W / 2, ly + 62);
    ctx.fillStyle = CC.CREAM; ctx.font = '24px Georgia, serif'; ctx.fillText('Which jar are you? Pickup in Greendale, Indiana.', W / 2, H - 100);
    ctx.fillStyle = CC.GOLD; ctx.fillText('bigo47025.github.io/cosmic-cowboy-flavor-quiz', W / 2, H - 62);
    var cv = $('#cardCanvas'); cv.width = W; cv.height = H; cv.getContext('2d').drawImage(b.canvas, 0, 0);
  }
  function blob() { return CC.toBlob($('#cardCanvas')); }
  $('#shareBtn').addEventListener('click', async function () {
    if (!outcome) return; var r = await CC.shareImage(await blob(), 'cosmic-cowboy-my-jar.png', 'My Cosmic Cowboy jar', resultText());
    if (r === 'downloaded') CC.toast('Your device cannot share directly, so the image was saved instead.');
  });
  $('#dlBtn').addEventListener('click', async function () { if (outcome) CC.download(await blob(), 'cosmic-cowboy-my-jar.png'); });
  $('#copyBtn').addEventListener('click', function () { if (outcome) CC.copyText(resultText()); });
  $('#startBtn').disabled = true;
  window.__quiz = { text: function () { return outcome ? resultText() : ''; } };
})();
