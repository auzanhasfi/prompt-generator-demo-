/* Menghidupkan artikel game/app/landing page dan daftar artikel: formulir + animasi, tema, hitungan klik Clarity. */
(function () {
  var lg = document.documentElement.lang, bar = document.getElementById('bar'), akar = document.getElementById('langkah');
  if (akar) { akar.classList.add('v-akar'); BANGUN.pasang(akar, { mode: 'web', jenis: akar.dataset.jenis, bhs: lg, logo: '/img/ai/', atas: function () { return bar.offsetHeight; }, saatSalin: function (t, b) { if (window.clarity) clarity('event', 'bangun_salin_' + (b.dataset.vSalin || 'lain')); } }); }
  document.getElementById('tema').addEventListener('click', function () { var r = document.documentElement, b = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = b; try { localStorage.setItem('langkah_tema', b); } catch (e) { } });
  function c() { if (window.clarity) window.clarity.apply(null, arguments); }
  c('set', 'situs', 'demo'); c('set', 'bahasa', lg); c('set', 'halaman', 'artikel-' + document.body.dataset.halaman);
  document.addEventListener('click', function (ev) { var a = ev.target.closest('[data-ev]'); if (a) c('event', a.dataset.ev); });
})();
