const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const p = await b.newPage();
  await p.goto('file:///D:/Downloads/AhmadWebsite/resume-source/resume.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const over = await p.$$eval('.page', ps => ps.map(pg => { const m = pg.querySelector('main'), a = pg.querySelector('aside'); return [m.scrollHeight, m.clientHeight, a.scrollHeight, a.clientHeight]; }));
  console.log(JSON.stringify(over));
  await p.pdf({ path: process.argv[2], format: 'Letter', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
