// Headless Chromium checks. Run: node tests/browser.test.js (needs puppeteer-core and Chrome; set CHROME_PATH if needed)
const http = require('http'), fs = require('fs'), path = require('path');
const puppeteer = require('puppeteer-core');
const root = path.join(__dirname, '..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.error('FAIL: ' + m); } else console.log('ok   ' + m); };
const server = () => new Promise(res => { const s = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, () => res(s)); });

(async () => {
  const s = await server(), base = process.env.LIVE_URL || ('http://localhost:' + s.address().port + '/');
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] });
  for (const vp of [{ name: 'phone', width: 390, height: 844, mobile: true }, { name: 'desktop', width: 1280, height: 900 }]) {
    console.log('\n== ' + vp.name);
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.mobile ? 2 : 1, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
    const errors = [], reqs = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('requestfailed', r => errors.push('reqfail ' + r.url())); page.on('request', r => reqs.push(r.url()));
    await page.goto(base, { waitUntil: 'networkidle0' });
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), vp.name + ': no horizontal scroll');
    await page.waitForFunction(() => !document.querySelector('#startBtn').disabled);
    await page.click('#startBtn');
    let count = 0;
    while (await page.$('#quiz:not(.hidden)')) {
      const opts = await page.$$('#opts .opt'); ok(opts.length >= 3, vp.name + ': question ' + (count + 1) + ' has ' + opts.length + ' options');
      if (count === 2) { await page.click('#backBtn'); await page.waitForFunction(() => /Question 2/.test(document.querySelector('#qnum').textContent)); await page.click('#opts .opt'); }
      await (await page.$$('#opts .opt'))[0].click(); count++;
      await new Promise(r => setTimeout(r, 120)); if (count > 12) break;
    }
    ok(count >= 6 && count <= 8, vp.name + ': finished after ' + count + ' answers');
    await page.waitForSelector('#result:not(.hidden) .rtitle');
    const title = await page.$eval('.rtitle', e => e.textContent), jar = await page.$eval('#resultHero h3', e => e.textContent);
    ok(title.length > 4 && jar.length > 3, vp.name + ': result is ' + title + ' / ' + jar);
    await new Promise(r => setTimeout(r, 800));
    const px = await page.evaluate(() => { const c = document.querySelector('#cardCanvas'); return [c.width, c.height, c.toDataURL().length]; });
    ok(px[0] === 1080 && px[1] === 1350 && px[2] > 30000, vp.name + ': result card drawn (' + px[2] + ' chars)');
    ok(/Cosmic Cowboy jar/.test(await page.evaluate(() => window.__quiz.text())), vp.name + ': share text built');
    ok((await page.$$('#bars .share-row')).length >= 3, vp.name + ': score bars shown');
    // different answers -> a different jar
    await page.click('#retake'); await page.click('#startBtn');
    for (let i = 0; i < 6; i++) { const o = await page.$$('#opts .opt'); await o[o.length - 1].click(); await new Promise(r => setTimeout(r, 100)); }
    await page.waitForSelector('#result:not(.hidden) .rtitle');
    const jar2 = await page.$eval('#resultHero h3', e => e.textContent);
    ok(jar2 !== jar, vp.name + ': different answers -> ' + jar2);
    ok(reqs.every(u => u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')), vp.name + ': no outside requests');
    ok(errors.length === 0, vp.name + ': no console errors ' + JSON.stringify(errors.slice(0, 3)));
    if (process.env.SHOTS) {
      await page.evaluate(() => window.scrollTo(0, 0)); await new Promise(r => setTimeout(r, 400));
      await page.screenshot({ path: path.join(root, 'screenshots', vp.name + '-result.png') });
      await page.click('#retake'); await page.click('#startBtn'); await new Promise(r => setTimeout(r, 300));
      await page.screenshot({ path: path.join(root, 'screenshots', vp.name + '-question.png') });
      if (vp.name === 'phone') {
        for (let i = 0; i < 6; i++) { await (await page.$$('#opts .opt'))[i === 1 ? 2 : 0].click(); await new Promise(r => setTimeout(r, 100)); }
        await new Promise(r => setTimeout(r, 900));
        fs.writeFileSync(path.join(root, 'screenshots', 'result-card.png'), Buffer.from((await page.evaluate(() => document.querySelector('#cardCanvas').toDataURL())).split(',')[1], 'base64'));
      }
    }
    await page.close();
  }
  await browser.close(); s.close();
  console.log(fails ? '\n' + fails + ' FAILED' : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();
