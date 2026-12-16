// Jana artikel "step by step buat video" 3 bahasa → {id,ms,en}/step-by-step-buat-video/index.html
// Jalankan: node _build/jana-langkah.mjs   (isi: langkah/isi.js, tampilan: langkah/langkah.js + css)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const ROOT = path.join(import.meta.dirname, '..'), rq = createRequire(import.meta.url);
const { LANGKAH_ISI } = rq('../langkah/isi.js'), L = rq('../langkah/langkah.js');
const SLUG = 'step-by-step-buat-video', DOM = 'https://demoprompt.edugamelabs.com', ic = L.ic, e = L.e;
const V = crypto.createHash('md5').update(['isi.js', 'langkah.js', 'langkah.css', 'halaman.css', 'ikon.js', 'mula.js'].map(f => fs.readFileSync(ROOT + '/langkah/' + f)).join('')).digest('hex').slice(0, 8);
const LOC = { id: 'id', ms: 'ms', en: 'en' }, M = '/langkah/media/';
for (const lg of ['id', 'ms', 'en']) {
  const T = LANGKAH_ISI[lg], W = T.web, url = `${DOM}/${lg}/${SLUG}/`, lebih = `https://lpvideo.edugamelabs.com/${lg}/`;
  const ctx = { mode: 'web', aset: '/langkah/', logo: '/img/ai/', lebih, gaya: ['tipografi-kinetik', 'promo-tutorial'].map(id => ({ id, poster: `/img/video/${id}.jpg` })) };
  const polos = s => s.replace(/`/g, '');
  const ld = { '@context': 'https://schema.org', '@type': 'HowTo', name: W.title, description: W.desc, inLanguage: lg, image: DOM + M + 'reaksi-kartun.jpg',
    step: T.langkahH.map((h, i) => { const s = T.langkahS[i]; return { '@type': 'HowToStep', position: i + 1, name: h, url: `${url}#langkah-${i + 1}`, text: (Array.isArray(s) ? s : s.web || s.gemini).map(x => polos(x[1])).join(' ') }; }) };
  const h = `<!doctype html>
<html lang="${LOC[lg]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(W.title)}</title>
<meta name="description" content="${e(W.desc)}">
<link rel="canonical" href="${url}">
${['id', 'ms', 'en'].map(x => `<link rel="alternate" hreflang="${x}" href="${DOM}/${x}/${SLUG}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${DOM}/${SLUG}">
<meta property="og:type" content="article"><meta property="og:title" content="${e(W.title)}"><meta property="og:description" content="${e(W.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${DOM}/langkah/media/og-${lg}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23F05323'/%3E%3Cpath d='M12 9l11 7-11 7z' fill='white'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&family=DM+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/langkah/langkah.css?v=${V}"><link rel="stylesheet" href="/langkah/halaman.css?v=${V}">
<script>(function(r){var t;try{t=localStorage.getItem('langkah_tema')}catch(e){}r.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})(document.documentElement)</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","xh6pboeonq");</script>
</head>
<body class="v-akar">
<header class="h-bar" id="bar"><div class="h-w">
<a class="h-logo" href="/${lg}"><img src="${M}auzan-hasfi.jpg" alt="Auzan Hasfi" width="38" height="38"><span><b>${e(W.logo)}</b><small>EduGame Labs</small></span></a>
<nav class="h-bhs" aria-label="${lg === 'en' ? 'Language' : 'Bahasa'}">${['id', 'ms', 'en'].map(x => `<a href="/${x}/${SLUG}/" hreflang="${x}"${x === lg ? ' aria-current="page"' : ''}>${x.toUpperCase()}</a>`).join('')}</nav>
<button type="button" class="h-tema" id="tema" aria-label="${{ id: 'Ganti mode gelap atau terang', ms: 'Tukar mod gelap atau terang', en: 'Switch dark or light mode' }[lg]}"><span class="t">${ic('moon')}</span><span class="g">${ic('sun')}</span></button>
<a class="h-cta" href="${lebih}" target="_blank" rel="noopener" data-ev="langkah_pro_atas">${ic('play')}${e(W.cta)}</a>
</div></header>
<main>
<section class="h-hero"><div class="h-w h-grid">
<div><a class="h-eye" style="text-decoration:none;min-height:44px" href="/${lg}/artikel/">${ic('footprints')}${e({ id: 'Lihat semua artikel', ms: 'Lihat semua artikel', en: 'See all guides' }[lg])}</a><h1>${W.h1}</h1><p class="h-lead">${e(W.lead)}</p>
<div class="v-baris"><a class="v-btn v-btn-a" href="#langkah-1">${e(W.mulai)}${ic('arrow-down')}</a><a class="v-btn v-btn-b" href="${lebih}" target="_blank" rel="noopener" data-ev="langkah_pro_hero">${e(W.gayaL)}</a></div><p class="h-nota">${e(W.nota)}</p></div>
<div class="h-pang"><div class="h-hp"><video autoplay muted loop playsinline poster="${M}film-3d-toon.jpg" src="${M}film-3d-toon.mp4" aria-hidden="true"></video></div>
<ol class="h-alur">${W.alur.map((a, i) => `<li style="--i:${i}"><span>${ic(a[0])}</span><span><b>${e(a[1])}</b><small>${e(a[2])}</small></span></li>`).join('')}</ol></div>
</div></section>
<div class="h-w">
<div class="h-kep" style="margin-top:0"><h2>${W.prosesH}</h2><p>${e(W.prosesP)}</p></div>
<div id="langkah">${L.html(lg, ctx)}</div>
<section class="h-faq"><h2>${e(W.faqH)}</h2><div>${T.faq.map(f => `<details><summary>${e(f[0])}${ic('chevron-down')}</summary><p>${e(f[1])}</p></details>`).join('')}</div></section>
<section class="h-aj"><div><h2 style="margin:0">${e(W.ctaH)}</h2><p>${e(W.ctaP)}</p><div class="v-baris"><a class="v-btn v-btn-a" href="${lebih}" target="_blank" rel="noopener" data-ev="langkah_pro_bawah">${e(W.ctaB)}${ic('arrow-up-right')}</a><a class="h-l" href="https://mentoring1on1.edugamelabs.com/${lg}/" target="_blank" rel="noopener" data-ev="langkah_mentoring">${e(W.ctaM)}</a><a class="h-l" href="/${lg}">${e(W.ctaG)}</a></div></div>
<div class="h-tiga" aria-hidden="true">${['hari-kerja-isometrik', 'reaksi-kartun', 'peta-vintaj'].map(x => `<img src="${M}${x}.jpg" alt="" width="540" height="960" loading="lazy">`).join('')}</div></section>
</div></main>
<footer class="h-kaki"><div class="h-w">${e(W.kaki)}</div></footer>
<script src="/langkah/ikon.js?v=${V}"></script><script src="/langkah/isi.js?v=${V}"></script><script src="/langkah/langkah.js?v=${V}"></script><script src="/js/kit-video-data.js"></script><script src="/langkah/mula.js?v=${V}"></script>
<script src="/js/kontak.js" defer data-halaman="Step by step buat video"></script>
</body>
</html>
`;
  const d = `${ROOT}/${lg}/${SLUG}`; fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(d + '/index.html', h); console.log(lg, h.length);
}
