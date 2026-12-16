// Jana artikel step by step GAME, APP, LANDING PAGE (3 bahasa) + daftar artikel /{lg}/artikel/
// Jalankan: node _build/jana-bangun.mjs [folder-app]   folder-app = repo prompt-generator; bila diberi, komponen disalin ke <folder-app>/bangun/
// Sumber: bangun/isi.js (isi), bangun/bangun.js + bangun.css (tampilan). bangun/prompt-cerita.js = salinan js/prompt-cerita.js dari repo app.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ROOT = path.join(import.meta.dirname, '..'), APP = process.argv[2], rq = createRequire(import.meta.url);
if (APP) {
  fs.copyFileSync(APP + '/js/prompt-cerita.js', ROOT + '/bangun/prompt-cerita.js'); fs.mkdirSync(APP + '/bangun', { recursive: true });
  for (const f of ['isi.js', 'ikon.js', 'bangun.js', 'bangun.css']) fs.copyFileSync(`${ROOT}/bangun/${f}`, `${APP}/bangun/${f}`);
  fs.copyFileSync(ROOT + '/langkah/langkah.css', APP + '/bangun/langkah.css');
}
const { BANGUN_ISI: ISI } = rq('../bangun/isi.js'), B = rq('../bangun/bangun.js'), { LANGKAH_ISI } = rq('../langkah/isi.js'), { ic, e } = B;
const DOM = 'https://demoprompt.edugamelabs.com', LG = ['id', 'ms', 'en'], M = '/langkah/media/';
const SLUG = { video: 'step-by-step-buat-video', game: 'step-by-step-buat-game', app: 'step-by-step-buat-app', lp: 'step-by-step-buat-landing-page' };
const V = crypto.createHash('md5').update(['bangun/isi.js', 'bangun/bangun.js', 'bangun/bangun.css', 'bangun/ikon.js', 'bangun/prompt-cerita.js', 'bangun/mula.js', 'bangun/artikel.css', 'langkah/langkah.css', 'langkah/halaman.css'].map(f => fs.readFileSync(ROOT + '/' + f)).join('')).digest('hex').slice(0, 8);
const W = {
  id: { logo: 'Artikel step by step', mulai: 'Mulai dari langkah 1', lain: 'Lihat semua artikel', nota: 'Diperbarui 16 Desember 2026. Setiap langkah punya animasi.', prosesH: 'Tujuh langkahnya', prosesP: 'Ikuti dari atas. Isian dan tanda selesai tersimpan di browser ini, jadi boleh dilanjutkan besok.', faqH: 'Yang sering ditanyakan', lainH: 'Artikel lainnya', ctaH: 'Mau ceritanya dibuatkan otomatis?', ctaP: 'Prompt Generator punya Storytelling untuk game, app, dan landing page, lengkap dengan semua gaya dan panduan ini di dalamnya.', ctaB: 'Lihat Prompt Generator', ctaM: 'Mau dipandu langsung? Mentoring 1-on-1', ctaG: 'Galeri prompt gratis', kaki: 'Info alat diperiksa 16 Desember 2026. Tampilan dan batas gratisnya bisa berubah.',
    daftar: { title: 'Artikel step by step: game, app, landing page, dan video dengan AI', desc: 'Empat panduan beranimasi untuk membuat game, app belajar, landing page, dan video dengan AI. Gratis, dalam 3 bahasa.', h1: 'Mau membuat apa hari ini?', lead: 'Empat panduan langkah demi langkah dengan animasi. Pilih satu, lalu ikuti sambil mengerjakan.', baca: 'Buka panduan' }, video: ['Video', 'Video: cerita, suara, gaya, lalu jadi video.'] },
  ms: { logo: 'Artikel langkah demi langkah', mulai: 'Mula dari langkah 1', lain: 'Lihat semua artikel', nota: 'Dikemas kini 16 Disember 2026. Setiap langkah ada animasi.', prosesH: 'Tujuh langkahnya', prosesP: 'Ikut dari atas. Isian dan tanda selesai disimpan dalam pelayar ini, jadi boleh disambung esok.', faqH: 'Yang selalu ditanya', lainH: 'Artikel lain', ctaH: 'Mahu ceritanya dibuat secara automatik?', ctaP: 'Prompt Generator ada Storytelling untuk game, aplikasi dan landing page, lengkap dengan semua gaya dan panduan ini di dalamnya.', ctaB: 'Lihat Prompt Generator', ctaM: 'Mahu dibimbing terus? Mentoring 1-on-1', ctaG: 'Galeri prompt percuma', kaki: 'Maklumat alat disemak pada 16 Disember 2026. Paparan dan had percumanya boleh berubah.',
    daftar: { title: 'Artikel langkah demi langkah: game, aplikasi, landing page dan video dengan AI', desc: 'Empat panduan beranimasi untuk membina game, aplikasi belajar, landing page dan video dengan AI. Percuma, dalam 3 bahasa.', h1: 'Nak bina apa hari ini?', lead: 'Empat panduan langkah demi langkah dengan animasi. Pilih satu, kemudian ikut sambil membuatnya.', baca: 'Buka panduan' }, video: ['Video', 'Video: cerita, suara, gaya, kemudian jadi video.'] },
  en: { logo: 'Step-by-step guides', mulai: 'Start at step 1', lain: 'See all guides', nota: 'Updated 16 December 2026. Every step is animated.', prosesH: 'The seven steps', prosesP: 'Follow them from the top. Your entries and finished steps are saved in this browser, so you can continue tomorrow.', faqH: 'What people often ask', lainH: 'More guides', ctaH: 'Want the story written for you?', ctaP: 'Prompt Generator has Storytelling for games, apps and landing pages, with every style and this guide built in.', ctaB: 'See Prompt Generator', ctaM: 'Want personal guidance? 1-on-1 mentoring', ctaG: 'Free prompt gallery', kaki: 'Tool details checked on 16 December 2026. Screens and free limits may change.',
    daftar: { title: 'Step-by-step guides: games, apps, landing pages and videos with AI', desc: 'Four animated guides to making games, learning apps, landing pages and videos with AI. Free, in 3 languages.', h1: 'What will you make today?', lead: 'Four animated step-by-step guides. Pick one and follow along as you work.', baca: 'Open guide' }, video: ['Video', 'Video: story, voice, style, then the finished video.'] }
};
const PRO = lg => `https://lptoolsid.edugamelabs.com/${lg}/`;
const kepala = (lg, o) => `<!doctype html>
<html lang="${lg}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(o.title)}</title>
<meta name="description" content="${e(o.desc)}">
<link rel="canonical" href="${DOM}/${lg}/${o.slug}/">
${LG.map(x => `<link rel="alternate" hreflang="${x}" href="${DOM}/${x}/${o.slug}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${DOM}/${o.slug}">
<meta property="og:type" content="article"><meta property="og:title" content="${e(o.title)}"><meta property="og:description" content="${e(o.desc)}"><meta property="og:url" content="${DOM}/${lg}/${o.slug}/"><meta property="og:image" content="${DOM}/bangun/og/${o.og}-${lg}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23F05323'/%3E%3Cpath d='M12 9l11 7-11 7z' fill='white'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=DM+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/langkah/langkah.css?v=${V}"><link rel="stylesheet" href="/langkah/halaman.css?v=${V}"><link rel="stylesheet" href="/bangun/bangun.css?v=${V}"><link rel="stylesheet" href="/bangun/artikel.css?v=${V}">
<script>(function(r){var t;try{t=localStorage.getItem('langkah_tema')}catch(e){}r.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})(document.documentElement)</script>
<script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, '\\u003c')}</script>
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","xh6pboeonq");</script>
</head>
<body class="v-akar" data-halaman="${o.og}">
<header class="h-bar" id="bar"><div class="h-w">
<a class="h-logo" href="/${lg}"><img src="${M}auzan-hasfi.jpg" alt="Auzan Hasfi" width="38" height="38"><span><b>${e(W[lg].logo)}</b><small>EduGame Labs</small></span></a>
<nav class="h-bhs" aria-label="${lg === 'en' ? 'Language' : 'Bahasa'}">${LG.map(x => `<a href="/${x}/${o.slug}/" hreflang="${x}"${x === lg ? ' aria-current="page"' : ''}>${x.toUpperCase()}</a>`).join('')}</nav>
<button type="button" class="h-tema" id="tema" aria-label="${{ id: 'Ganti mode gelap atau terang', ms: 'Tukar mod gelap atau terang', en: 'Switch dark or light mode' }[lg]}"><span class="t">${ic('moon')}</span><span class="g">${ic('sun')}</span></button>
<a class="h-cta" href="${PRO(lg)}" target="_blank" rel="noopener" data-ev="bangun_pro_atas">${ic('crown')}Prompt Generator</a>
</div></header>
<main>`;
const kaki = (lg, skrip, hal) => `</main>
<footer class="h-kaki"><div class="h-w">${e(W[lg].kaki)}</div></footer>
${skrip}<script src="/bangun/mula.js?v=${V}"></script>
<script src="/js/kontak.js" defer data-halaman="${hal}"></script>
</body>
</html>
`;
const gambar = (j, lg) => `<span class="a-gb a-${j}" aria-hidden="true">${j === 'video' ? `<img src="${M}reaksi-kartun.jpg" alt="" width="540" height="960" loading="lazy"><img src="${M}film-3d-toon.jpg" alt="" width="540" height="960" loading="lazy"><img src="${M}peta-vintaj.jpg" alt="" width="540" height="960" loading="lazy">` : B.tiru(j, lg, j === 'game' ? 'senang' : '')}</span>`;
const kartu = (j, lg) => { const t = j === 'video' ? W[lg].video : [ISI[lg][j].nama, ISI[lg][j].web.ket]; return `<a class="a-k" href="/${lg}/${SLUG[j]}/" data-ev="artikel_${j}">${gambar(j, lg)}<span class="a-t"><b>${e(t[0])}</b><small>${e(t[1].replace(/^[^:]+: ?/, '').replace(/^./, c => c.toUpperCase()))}</small><em>${e(W[lg].daftar.baca)}${ic('arrow-right')}</em></span></a>`; };
const tulis = (lg, slug, h) => { const d = `${ROOT}/${lg}/${slug}`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/index.html', h); console.log(lg, slug, h.length); };

for (const lg of LG) {
  const w = W[lg], aj = `<section class="h-aj a-aj"><div><h2 style="margin:0">${e(w.ctaH)}</h2><p>${e(w.ctaP)}</p><div class="v-baris"><a class="v-btn v-btn-a" href="${PRO(lg)}" target="_blank" rel="noopener" data-ev="bangun_pro_bawah">${e(w.ctaB)}${ic('arrow-up-right')}</a><a class="h-l" href="https://mentoring1on1.edugamelabs.com/${lg}/" target="_blank" rel="noopener" data-ev="bangun_mentoring">${e(w.ctaM)}</a><a class="h-l" href="/${lg}">${e(w.ctaG)}</a></div></div></section>`;
  for (const j of ['game', 'app', 'lp']) {
    const T = ISI[lg][j], X = T.web, url = `${DOM}/${lg}/${SLUG[j]}/`, polos = s => s.replace(/`/g, '');
    const ld = { '@context': 'https://schema.org', '@type': 'HowTo', name: X.title, description: X.desc, inLanguage: lg, image: `${DOM}/bangun/og/${j}-${lg}.jpg`, step: T.h.map((h, i) => ({ '@type': 'HowToStep', position: i + 1, name: h, url: `${url}#langkah-${i + 1}`, text: (Array.isArray(T.s[i]) ? T.s[i] : T.s[i].web).map(x => polos(x[1])).join(' ') })) };
    tulis(lg, SLUG[j], kepala(lg, { ...X, slug: SLUG[j], og: j, ld }) + `
<section class="h-hero"><div class="h-w h-grid">
<div><a class="h-eye a-balik" href="/${lg}/artikel/">${ic('newspaper')}${e(w.lain)}</a><h1>${e(X.h1)}</h1><p class="h-lead">${e(X.lead)}</p>
<div class="v-baris"><a class="v-btn v-btn-a" href="#langkah-1">${e(w.mulai)}${ic('arrow-down')}</a></div><p class="h-nota">${e(w.nota)}</p></div>
<div class="a-hero a-hero-${j}"><div class="a-tiru">${B.tiru(j, lg, j === 'game' ? 'senang' : j === 'app' ? 'maju' : '')}</div>
<ol class="h-alur">${X.alur.map((a, i) => `<li style="--i:${i}"><span>${ic(a[0])}</span><span><b>${e(a[1])}</b><small>${e(a[2])}</small></span></li>`).join('')}</ol></div>
</div></section>
<div class="h-w">
<div class="h-kep" style="margin-top:0"><h2>${e(w.prosesH)}</h2><p>${e(w.prosesP)}</p></div>
<div id="langkah" data-jenis="${j}">${B.html(j, lg, { mode: 'web', logo: '/img/ai/', lebih: PRO(lg) })}</div>
<section class="h-faq"><h2>${e(w.faqH)}</h2><div>${T.faq.map(f => `<details><summary>${e(f[0])}${ic('chevron-down')}</summary><p>${e(f[1])}</p></details>`).join('')}</div></section>
<section class="a-lain"><h2>${e(w.lainH)}</h2><div class="a-dft a-3">${['game', 'app', 'lp', 'video'].filter(x => x !== j).map(x => kartu(x, lg)).join('')}</div></section>
${aj}</div>` + kaki(lg, `<script src="/bangun/ikon.js?v=${V}"></script><script src="/bangun/isi.js?v=${V}"></script><script src="/bangun/prompt-cerita.js?v=${V}"></script><script src="/bangun/bangun.js?v=${V}"></script>`, 'Step by step buat ' + (j === 'lp' ? 'landing page' : j)));
  }
  const D = w.daftar;
  tulis(lg, 'artikel', kepala(lg, { ...D, slug: 'artikel', og: 'artikel', ld: { '@context': 'https://schema.org', '@type': 'ItemList', name: D.title, inLanguage: lg, itemListElement: Object.keys(SLUG).map((j, i) => ({ '@type': 'ListItem', position: i + 1, name: j === 'video' ? LANGKAH_ISI[lg].web.title : ISI[lg][j].web.title, url: `${DOM}/${lg}/${SLUG[j]}/` })) } }) + `
<div class="h-w a-hal"><h1>${e(D.h1)}</h1><p class="h-lead">${e(D.lead)}</p><div class="a-dft">${['game', 'app', 'lp', 'video'].map(j => kartu(j, lg)).join('')}</div>${aj}</div>` + kaki(lg, '', 'Daftar artikel'));
}
