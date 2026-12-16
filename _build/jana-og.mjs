// Gambar pratinjau (1200x630) artikel + kartu beranda (640x400) → bangun/og/. Perlu server: node _build/serve.mjs 8937, dan puppeteer-core di folder kerja.
import { createRequire } from 'node:module'; import path from 'node:path';
const p = createRequire(process.cwd() + '/')('puppeteer-core'), OUT = path.join(import.meta.dirname, '../bangun/og/'), U = 'http://localhost:8937';
const b = await p.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' }), pg = await b.newPage();
await pg.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
for (const lg of ['id', 'ms', 'en']) {
  await pg.setViewport({ width: 1200, height: 630 }); await pg.goto(`${U}/${lg}/artikel/`); await pg.evaluate(() => document.fonts.ready);
  const kartu = await pg.evaluate(() => [...document.querySelectorAll('.a-dft .a-k')].slice(0, 4).map(k => k.querySelector('.a-gb').outerHTML)), judul = await pg.evaluate(() => document.querySelector('h1').textContent), merek = await pg.evaluate(() => document.querySelector('.h-logo b').textContent);
  for (const [i, j] of ['game', 'app', 'lp', 'artikel'].entries()) {
    const h1 = j === 'artikel' ? judul : await (async () => { const t = await (await fetch(`${U}/${lg}/step-by-step-buat-${j === 'lp' ? 'landing-page' : j}/`)).text(); return t.match(/<h1>(.*?)<\/h1>/)[1]; })();
    await pg.evaluate((h1, g, merek, j) => { document.body.innerHTML = `<div id="og" style="width:1200px;height:630px;display:grid;grid-template-columns:${j === 'game' ? '520px 1fr' : '640px 1fr'};align-items:center;background:#FBF7EE;overflow:hidden"><div style="padding:0 20px 0 64px"><p style="display:flex;align-items:center;gap:14px;font:700 24px/1.2 Outfit;color:#191512"><img src="/langkah/media/auzan-hasfi.jpg" style="width:54px;height:54px;border-radius:50%">${merek}</p><h1 style="margin-top:30px;font:700 ${j === 'game' ? 62 : 70}px/1.04 Outfit;letter-spacing:-.035em;color:#191512">${h1}</h1><p style="margin-top:26px;font:700 24px/1.2 'Plus Jakarta Sans';color:#C23A12">demoprompt.edugamelabs.com</p></div><div class="ogk">${g}</div></div><style>.ogk .a-gb{height:630px;align-items:center;background:#F9C9A0;gap:18px}.ogk .m-game{font-size:20px!important;margin:0!important;border-radius:1em!important}.ogk .m-hp{font-size:18.5px!important;margin:0!important}.ogk img{margin:0!important}</style>`; }, h1, j === 'artikel' ? kartu[1].replace('</span>', '') : kartu[i], merek, j);
    await new Promise(r => setTimeout(r, 350)); await pg.screenshot({ path: `${OUT}${j}-${lg}.jpg`, type: 'jpeg', quality: 86 });
  }
  for (const [i, j] of ['game', 'app', 'lp', 'video'].entries()) {
    await pg.setViewport({ width: 640, height: 400 }); await pg.evaluate((g, w) => { document.body.innerHTML = `<div class="ogk" style="width:640px;height:400px;overflow:hidden">${g}</div><style>.ogk .a-gb{height:400px;background:${w};gap:20px}.ogk .m-game{font-size:20px!important;margin-top:34px!important}.ogk .m-hp{font-size:20px!important;margin-top:40px!important}.ogk img{width:170px!important;height:302px!important;border-radius:20px!important;margin-top:48px!important}.ogk img:nth-child(2){margin-top:72px!important}</style>`; }, kartu[i], ['#F6C7A4', '#BFD9EC', '#CFE3CF', '#F8D98C'][i]);
    await new Promise(r => setTimeout(r, 400)); await pg.screenshot({ path: `${OUT}k-${j}-${lg}.jpg`, type: 'jpeg', quality: 86 });
  }
}
await b.close();
