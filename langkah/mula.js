/* Menghidupkan artikel: formulir + animasi, tema, hitungan klik Clarity. */
(function () {
  var lg = document.documentElement.lang, bar = document.getElementById('bar'), akar = document.getElementById('langkah');
  akar.classList.add('v-akar');
  LANGKAH.pasang(akar, { mode: 'web', bhs: lg, aset: '/langkah/', logo: '/img/ai/', atas: function () { return bar.offsetHeight; },
    gaya: KIT_VID.map(function (v) { return { id: v.id, n: v.id, poster: '/img/video/' + v.id + '.jpg', teks: function () { return v.prompt[lg]; } }; }),
    saatSalin: function (t, b) { if (window.clarity) clarity('event', 'langkah_salin_' + (b.dataset.vSalin || 'lain')); } });
  document.getElementById('tema').addEventListener('click', function () {
    var r = document.documentElement, b = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = b; try { localStorage.setItem('langkah_tema', b); } catch (e) { }
  });
  function c() { if (window.clarity) window.clarity.apply(null, arguments); }
  c('set', 'situs', 'demo'); c('set', 'bahasa', lg); c('set', 'halaman', 'langkah-video');
  document.addEventListener('click', function (ev) { var a = ev.target.closest('[data-ev]'); if (a) c('event', a.dataset.ev); });
})();
