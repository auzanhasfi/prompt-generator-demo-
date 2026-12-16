/* =========================================================
   Komponen step by step GAME, APP, LANDING PAGE (kulit & mesin gerak sama dengan langkah/langkah.js).
   BANGUN.html(jenis, bahasa, ctx)  -> HTML (dipakai juga oleh node saat menjana artikel)
   BANGUN.pasang(el, ctx)           -> menghidupkan formulir, animasi, tanda selesai
   ctx = { mode:'web'|'app', jenis, bhs, logo:'/img/ai/', lebih:url, data?:{topik,untuk,naskah,gaya}, simpan?:fn, lgCerita?:fn, atas?:fn, saatSalin?:fn }
   Perlu: BANGUN_ISI, BANGUN_SUSUN (isi.js), BANGUN_IKON (ikon.js), CPROMPT (prompt-cerita.js).
   ========================================================= */
(function (G) {
  var node = typeof module !== 'undefined', M = node ? require('./isi.js') : G;
  var ISI = M.BANGUN_ISI, SUSUN = M.BANGUN_SUSUN, IKON = node ? require('./ikon.js').BANGUN_IKON : G.BANGUN_IKON, CP = node ? require('./prompt-cerita.js') : G.CPROMPT;
  var AI = { gemini: ['Gemini', 'https://gemini.google.com/app'], claude: ['Claude', 'https://claude.ai/new'], chatgpt: ['ChatGPT', 'https://chatgpt.com/'] };
  var KUNCI = 'bangun_v1', N = 7, GRATIS = 2;

  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, c) { return '<svg class="v-ik' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IKON[n] || '') + '</svg>'; }
  function md(t) { return e(t).replace(/`(.+?)`/g, '<kbd>$1</kbd>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function isi(t, v) { return t.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }); }

  /* ---------- isi tiap langkah ---------- */
  function kotak(U, id, label, teks, ikon) { return '<div class="v-kotak"><div class="v-kotak-a"><b>' + ic(ikon) + e(label) + '</b><button type="button" class="v-sal" data-v-salin="' + id + '">' + ic('copy') + '<span>' + e(U.salin) + '</span></button></div><pre class="v-pre" id="' + id + '" tabindex="0">' + e(teks) + '</pre></div>'; }
  function bukaAi(U, ctx) { return '<div class="v-baris">' + Object.keys(AI).map(function (a) { return '<a class="v-btn v-btn-b" href="' + AI[a][1] + '" target="_blank" rel="noopener" data-ev="bangun_buka_' + a + '"><img src="' + ctx.logo + a + '.svg" alt="" width="20" height="20">' + e(U.bukaDi + ' ' + AI[a][0]) + ic('arrow-up-right') + '</a>'; }).join('') + '</div>'; }
  function blok(T, U, j, lg, i, ctx) {
    var S = SUSUN[j], h = '', app = ctx.mode === 'app';
    if (i === 0) { var lb = CP.label(j, lg), c = CP.contoh(j, lg); h += '<div class="v-form">' + ['topik', 'untuk'].map(function (k, n) { return '<label class="v-f"><span>' + e(lb[n]) + '</span><input type="text" data-v-in="' + k + '" maxlength="200" placeholder="' + e(c[n]) + '"></label>'; }).join('') + '</div>'; }
    if (i === 1) {
      var nas = '<label class="v-f v-nas"><span>' + e(U.ceritaL) + '</span><textarea data-v-in="naskah" rows="7" placeholder="' + e(U.ceritaPh) + '"></textarea><small data-v-info></small></label>',
        lain = '<details class="v-lain"' + (app ? '' : ' open') + '><summary>' + e(app ? U.manual : U.manualW) + ic('chevron-down') + '</summary>' + kotak(U, 'v-manual', U.manualL, CP.manual({ jenis: j, lg: lg }), 'pencil-line') + bukaAi(U, ctx) + '</details>';
      h += app ? '<div class="v-stb"><button type="button" class="v-btn v-btn-a" data-ce-buka="' + j + '">' + ic('pencil-line') + e(U.stB) + ic('arrow-right') + '</button><p>' + e(U.stN) + '</p></div>' + nas + lain : '<div class="v-stb"><p>' + e(U.stW) + '</p></div>' + lain + nas;
    }
    if (i === S.gaya) {
      var g = CP.GAYA[j], pakai = app ? g : g.slice(0, GRATIS);
      h += '<div class="b-gaya" role="radiogroup" aria-label="' + e(U.gayaL) + '">' + pakai.map(function (x) { var n = CP.namaGaya(x, lg); return '<button type="button" role="radio" aria-checked="false" data-v-gk="' + x + '"><span class="b-warna">' + CP.WARNA[x].map(function (w) { return '<i style="background:' + w + '"></i>'; }).join('') + '</span><b>' + e(n[0]) + '</b><small>' + e(n[1]) + '</small><i class="v-cek">' + ic('check') + '</i></button>'; }).join('') + '</div>' +
        (app ? '' : '<a class="b-kunci" href="' + ctx.lebih + '" target="_blank" rel="noopener" data-ev="bangun_gaya_lain">' + ic('crown') + e(isi(U.kunci, { n: g.length - GRATIS })) + ic('arrow-up-right') + '</a>') +
        '<div class="v-kotak v-akhir"><div class="v-kotak-a"><b>' + ic('sparkles') + e(U.akhirL) + '</b></div><p class="v-status" data-v-status role="status"></p><button type="button" class="v-btn v-btn-a" data-v-salin="v-akhir" data-ev="bangun_salin_prompt">' + ic('copy') + '<span>' + e(U.salinP) + '</span></button><details><summary>' + e(U.lihat) + ic('chevron-down') + '</summary><pre class="v-pre v-tinggi" id="v-akhir" tabindex="0"></pre></details></div>';
    }
    if (i === S.ai) h += bukaAi(U, ctx);
    if (i === S.wa) h += '<div class="v-form"><label class="v-f"><span>' + e(U.waL) + '</span><input type="tel" inputmode="tel" data-v-wa="nomor" maxlength="30" placeholder="' + e(U.waPh) + '"></label><label class="v-f"><span>' + e(U.waP) + '</span><input type="text" data-v-wa="pesan" maxlength="200" placeholder="' + e(U.waPi) + '"></label></div>' + kotak(U, 'v-wa', U.waH, U.waK, 'message-circle') + '<a class="v-btn v-btn-b b-wacoba" data-v-wacoba target="_blank" rel="noopener" hidden>' + e(U.waC) + ic('arrow-up-right') + '</a>';
    if (i === S.cek) h += '<fieldset class="b-cek"><legend>' + e(U.cekL) + '</legend>' + T.cek.map(function (c, n) { return '<label><input type="checkbox" data-v-cek="' + n + '"><i>' + ic('check') + '</i><span>' + e(c) + '</span></label>'; }).join('') + '</fieldset>';
    if (i === S.revisi) h += '<div class="v-rev"><b>' + e(U.revisiL) + '</b>' + T.revisi.map(function (r) { return '<button type="button" data-v-teks="' + e(r) + '"><span>' + e(r) + '</span>' + ic('copy') + '</button>'; }).join('') + '</div>';
    if (i === 6) h += '<div class="v-baris"><a class="v-btn v-btn-a" href="https://app.netlify.com/drop" target="_blank" rel="noopener" data-ev="bangun_netlify">' + ic('upload') + e(U.drop) + ic('arrow-up-right') + '</a></div>';
    return h;
  }
  function layar(U, kelas) { return '<div class="v-layar ' + kelas + '"><div class="v-layar-a"><i class="v-hidup"></i><span data-v-lnama></span><span class="v-lb" data-v-lno></span><button type="button" data-v-jeda aria-label="' + e(U.jeda) + '">' + ic('pause') + '</button></div><div class="v-pentas" aria-hidden="true" data-v-pentas></div><p class="v-ilus">' + e(U.ilustrasi) + '</p></div>'; }
  function html(j, lg, ctx) {
    var U = ISI[lg].u, T = ISI[lg][j], S = SUSUN[j], h = '<div class="v-siap"><h3>' + e(U.siapH) + '</h3><ul>' + T.siap.map(function (s) { return '<li><span class="v-si">' + ic(s[0]) + '</span><span><b>' + e(s[1]) + '</b><small>' + e(s[2]) + '</small></span></li>'; }).join('') + '</ul></div>';
    h += '<nav class="v-tangga" aria-label="' + e(U.nav) + '"><ol>' + T.pendek.map(function (p, i) { return '<li><button type="button" data-v-ke="' + i + '"><span class="v-bul">' + ic(S.ik[i]) + '</span><span class="v-tx">' + (i + 1) + '. ' + e(p) + '</span></button></li>'; }).join('') + '</ol><div class="v-rel"><i data-v-rel></i></div></nav><div class="v-proses"><div class="v-senarai">';
    for (var i = 0; i < N; i++) {
      var s = T.s[i]; if (!Array.isArray(s)) s = s[ctx.mode];
      h += '<section class="v-langkah" id="langkah-' + (i + 1) + '" data-v-l="' + i + '"><div class="v-kep"><span class="v-nomor">' + (i + 1) + '</span><span class="v-kep-ik">' + ic(S.ik[i]) + '</span></div><h3>' + e(T.h[i]) + '</h3><p class="v-ket">' + e(T.p[i]) + '</p>' + layar(U, 'v-kecil') +
        '<ol class="v-sub">' + s.map(function (x, n) { return '<li><span class="v-no2">' + (n + 1) + '</span><span class="v-si">' + ic(x[0]) + '</span><span>' + md(x[1]) + '</span></li>'; }).join('') + '</ol>' + blok(T, U, j, lg, i, ctx) +
        '<p class="v-awas">' + ic('lightbulb') + '<span><b>' + e(U.mentok) + '</b><span>' + md(T.awas[i]) + '</span></span></p><button type="button" class="v-tanda" aria-pressed="false" data-v-tanda="' + i + '"><i>' + ic('check') + '</i><span>' + e(U.tandai) + '</span></button></section>';
    }
    return h + '<div class="v-tamat"><span data-v-progres>' + e(isi(U.progres, { a: 0, b: N })) + '</span><button type="button" data-v-ulang>' + ic('rotate-ccw') + e(U.ulang) + '</button></div></div><div class="v-lekat">' + layar(U, 'v-besar') + '</div></div>';
  }

  /* ---------- tiruan hasil: game toko roti, app bus, landing page (ukuran ikut font-size) ---------- */
  function orang(o) {
    return '<svg class="m-org ' + o.k + '" viewBox="0 0 64 92"><path d="M10 92c0-24 8-34 22-34s22 10 22 34z" fill="' + o.baju + '"/>' + (o.celemek ? '<path d="M20 92V70q12 7 24 0v22z" fill="#FFF9EC"/>' : '') + '<path d="M27 50h10v11q-5 4-10 0z" fill="' + o.kulit + '"/><ellipse cx="32" cy="36" rx="17" ry="18" fill="' + o.kulit + '"/>' + o.rambut +
      '<circle cx="26" cy="38" r="2" fill="#2B1B12"/><circle cx="38" cy="38" r="2" fill="#2B1B12"/><path class="m-biasa" d="M28 45h8" stroke="#2B1B12" stroke-width="2" stroke-linecap="round"/><path class="m-senyum" d="M26 43q6 8 12 0z" fill="#7A2A18"/></svg>';
  }
  var NARA = orang({ k: 'm-nara', kulit: '#E7AE82', baju: '#2F7D6B', celemek: 1, rambut: '<path d="M14 38C12 18 22 14 32 14s20 4 18 24c-2-9-6-13-18-13s-16 4-18 13z" fill="#3A2118"/><path d="M19 17c-6-8 2-14 7-11 3-6 12-5 13 0 7-2 11 5 6 11z" fill="#FFF9EC" stroke="#E4D3B2" stroke-width="1.2"/>' });
  var TAMU = orang({ k: 'm-tamu', kulit: '#C98B5E', baju: '#3C5FA8', rambut: '<path d="M14 34C13 18 22 15 33 15s19 6 17 21c-4-8-8-9-18-9-9 0-14 1-18 7z" fill="#1F1512"/>' });
  function pai(a, b) { return '<i class="m-pai" style="--a:' + a / b * 360 + 'deg;--b:' + 360 / b + 'deg"></i>'; }
  function opsi(a, b, k) { return '<b class="m-op ' + k + '">' + pai(a, b) + a + '/' + b + '</b>'; }
  function mGame(A, k) { return '<div class="m-game ' + (k || '') + '"><div class="m-tenda"></div><div class="m-rak"><i></i><i></i><i></i><i></i></div>' + NARA + TAMU + '<div class="m-minta">' + pai(1, 2) + '1/2</div><div class="m-meja"></div><div class="m-hud"><span class="m-hati">' + [0, 1, 2].map(function () { return '<svg viewBox="0 0 24 24"><path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z"/></svg>'; }).join('') + '</span><span>' + A.skor + ' <b class="m-skor">0</b></span></div><div class="m-ops">' + opsi(1, 4, 'o0') + opsi(2, 4, 'o1') + opsi(3, 4, 'o2') + '</div></div>'; }
  function mApp(A, k) {
    return '<div class="m-hp m-app ' + (k || '') + '"><div class="m-app-a"><b>' + e(A.nama) + '</b></div><div class="m-jalan"><svg viewBox="0 0 170 120" preserveAspectRatio="xMidYMax slice"><rect width="170" height="120" fill="#CFE6F2"/><circle cx="140" cy="24" r="12" fill="#FFC94D"/><path d="M0 78q30-30 62-8 26-26 56-2 26-18 52 2v50H0z" fill="#9CCB9A"/><rect y="88" width="170" height="32" fill="#56616B"/><path d="M4 104h162" stroke="#FBE7A8" stroke-width="3" stroke-dasharray="12 9"/></svg><span class="m-bus"><svg viewBox="0 0 64 40"><rect x="2" y="3" width="60" height="28" rx="7" fill="#F2A41E"/><rect x="8" y="9" width="11" height="10" rx="2" fill="#EAF6FB"/><rect x="22" y="9" width="11" height="10" rx="2" fill="#EAF6FB"/><rect x="36" y="9" width="11" height="10" rx="2" fill="#EAF6FB"/><rect x="50" y="9" width="10" height="13" rx="2" fill="#EAF6FB"/><path d="M2 25h60" stroke="#C97C0B" stroke-width="3"/><circle cx="16" cy="32" r="6" fill="#23292E"/><circle cx="48" cy="32" r="6" fill="#23292E"/><circle cx="16" cy="32" r="2.4" fill="#CDD6DB"/><circle cx="48" cy="32" r="2.4" fill="#CDD6DB"/></svg></span></div><div class="m-halte"><span>' + e(A.halte) + ' <b class="m-h3">3</b><b class="m-h4">4</b></span><p><i></i><i></i><i></i><i></i><i></i><i></i></p></div><span class="m-lanjut">' + e(A.lanjut) + '</span><div class="m-soal"><b>6 × 7</b><p><span>36</span><span class="m-ya">42</span><span>48</span></p></div></div>';
  }
  function mLp(A, k) {
    return '<div class="m-hp m-lp ' + (k || '') + '"><div class="m-gulir"><h6>' + e(A.judul) + '</h6><p class="m-sub">' + e(A.sub) + '</p><div class="m-foto"><svg viewBox="0 0 150 84" preserveAspectRatio="xMidYMid slice"><rect width="150" height="84" fill="#FBE3C4"/><rect x="92" y="8" width="38" height="30" rx="3" fill="#9CC7DE"/><path d="M111 8v30M92 23h38" stroke="#fff" stroke-width="2.5"/><path d="M34 0v13" stroke="#6B5140" stroke-width="2"/><path d="M22 24q12-18 24 0z" fill="#E0552B"/><circle cx="52" cy="40" r="10" fill="#C98B5E"/><path d="M42 39c0-12 20-14 20 0-5-5-14-6-20 0z" fill="#241813"/><path d="M38 70c0-15 6-20 14-20s14 5 14 20z" fill="#2F7D6B"/><circle cx="86" cy="45" r="8" fill="#E7AE82"/><path d="M78 45c-1-12 17-12 16 0-4-5-12-5-16 0z" fill="#4A2A1B"/><path d="M75 70c0-12 5-16 11-16s11 4 11 16z" fill="#D9430F"/><rect y="66" width="150" height="18" fill="#B77B48"/><path d="M58 66l10-4 11 4 11-4 10 4v3H58z" fill="#fff" stroke="#8A5A33" stroke-width="1"/></svg><em>' + ic('image') + '</em></div><span class="m-cta">' + ic('message-circle') + e(A.tombol) + '</span><p class="m-kisah">' + e(A.kisah) + '</p><ol>' + A.cara.map(function (c, n) { return '<li><b>' + (n + 1) + '</b>' + e(c) + '</li>'; }).join('') + '</ol><p class="m-harga"><b>' + e(A.harga) + '</b>' + e(A.per) + '</p></div><span class="m-lekat">' + ic('message-circle') + e(A.tombol) + '</span></div>';
  }
  function tiru(j, A, k) { return (j === 'game' ? mGame : j === 'app' ? mApp : mLp)(A, k); }

  /* ---------- adegan: HTML awal + skrip gerak ----------
     Skrip = [aksi, sasaran, nilai]. aksi: k kursor ke · c klik · t ketik · a tambah kelas · b buang kelas · w tunggu(ms) */
  function adegan(j, i, T, U, ctx) {
    var A = T.ad, kur = '<span class="v-kur"><svg viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#191512" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>';
    var atas = function (n) { return '<div class="v-jdl"><i></i><i></i><i></i><span>' + n + '</span></div>'; }, pil = function (t, k) { return '<div class="v-pil p">' + ic(k || 'check') + e(t) + '</div>'; };
    var urut = function (arr, f) { return arr.reduce(function (a, x, n) { return a.concat(f(x, n)); }, []); };
    var nama = SUSUN[j].ad[i];
    var D = {
      catat: function () { var ik = ['target', 'users', 'list-checks', 'triangle-alert']; return { n: A.catatT, h: atas(A.catatT) + '<div class="b-kertas">' + A.catat.map(function (c, n) { return '<p class="b-brs c' + n + '">' + ic(ik[n]) + '<small>' + e(c[0]) + '</small><b class="t' + n + '"></b></p>'; }).join('') + '</div>' + pil(A.cta, 'pencil-line') + kur,
        g: urut(A.catat, function (c, n) { return [['k', '.c' + n], ['c', '.c' + n], ['a', '.c' + n, 'on'], ['t', '.t' + n, c[1]], ['w', '', 320]]; }).concat([['a', '.p', 'on'], ['w', '', 2000]]) }; },
      biasa: function () { var ik = ['user-round', 'clock', 'gauge']; return { n: A.biasaT, h: atas(A.biasaT) + '<div class="b-kertas">' + A.biasa.map(function (c, n) { return '<p class="b-brs c' + n + '">' + ic(ik[n]) + '<small>' + e(c[0]) + '</small><b class="t' + n + '"></b></p>'; }).join('') + '<div class="b-hari">' + A.hari.map(function (d, n) { return '<span class="h' + n + '">' + d + '<i>' + ic('check') + '</i></span>'; }).join('') + '</div></div>' + pil(A.cta, 'repeat') + kur,
        g: urut(A.biasa, function (c, n) { return [['k', '.c' + n], ['c', '.c' + n], ['a', '.c' + n, 'on'], ['t', '.t' + n, c[1]], ['w', '', 260]]; }).concat(urut(A.hari, function (d, n) { return [['a', '.h' + n, 'on'], ['w', '', 230]]; }), [['a', '.p', 'on'], ['w', '', 2000]]) }; },
      bahan: function () { var ik = ['store', 'coins', 'user-round', 'image', 'message-circle']; return { n: A.bahanT, h: atas(A.bahanT) + '<div class="b-kertas b-rapat">' + A.bahan.map(function (c, n) { return '<p class="b-brs b-cekl c' + n + '">' + ic(ik[n]) + '<b>' + e(c) + '</b><i>' + ic('check') + '</i></p>'; }).join('') + '</div>' + pil(A.cta, 'folder') + kur,
        g: urut(A.bahan, function (c, n) { return [['k', '.c' + n + ' i'], ['c', '.c' + n + ' i'], ['a', '.c' + n, 'on'], ['w', '', 380]]; }).concat([['a', '.p', 'on'], ['w', '', 2000]]) }; },
      cerita: function () { return { n: 'Storytelling', h: atas('Prompt Generator · Storytelling') + '<div class="v-a3 v-a2"><div class="v-a3n"><label>' + e(A.topik) + '<b class="tp v-ph"></b></label><span class="v-run hk">' + ic('sparkles') + e(A.ideB) + '</span>' + A.ide.map(function (h, n) { return '<p class="v-hk h' + n + '">' + e(h) + '</p>'; }).join('') + '</div><div class="v-a3k">' + A.naskah.map(function (b, n) { return '<p class="v-br r' + n + '"><small>' + e(b[0]) + '</small>' + e(b[1]) + '</p>'; }).join('') + '<span class="v-mini s">' + ic('copy') + e(U.salin) + '</span></div></div>' + kur,
        g: [['k', '.tp'], ['c', '.tp'], ['a', '.tp', 'on'], ['t', '.tp', A.topikI], ['k', '.hk'], ['c', '.hk'], ['a', '.hk', 'sibuk'], ['w', '', 800], ['b', '.hk', 'sibuk'], ['a', '.h0', 'ada'], ['w', '', 260], ['a', '.h1', 'ada'], ['w', '', 260], ['a', '.h2', 'ada'], ['w', '', 600], ['k', '.h0'], ['c', '.h0'], ['a', '.h0', 'on'], ['w', '', 500], ['a', '.r0', 'on'], ['w', '', 650], ['a', '.r1', 'on'], ['w', '', 650], ['a', '.r2', 'on'], ['w', '', 600], ['a', '.s', 'on'], ['w', '', 420], ['k', '.s'], ['c', '.s'], ['a', '.s', 'ok'], ['w', '', 1800]] }; },
      gaya: function () { var g = CP.GAYA.game; return { n: U.gayaL, h: atas(e(U.gayaL)) + '<div class="b-gal">' + g.map(function (x, n) { return '<div class="b-kg k' + n + ' b-' + x + '">' + mGame(A) + '<span>' + e(CP.namaGaya(x, ctx.bhs)[0]) + '</span><i>' + ic('check') + '</i></div>'; }).join('') + '</div>' + pil(U.salinP, 'copy') + kur,
        g: [['k', '.k2'], ['a', '.k2', 'sorot'], ['w', '', 700], ['b', '.k2', 'sorot'], ['k', '.k0'], ['a', '.k0', 'sorot'], ['w', '', 700], ['b', '.k0', 'sorot'], ['k', '.k1'], ['a', '.k1', 'sorot'], ['w', '', 500], ['c', '.k1'], ['a', '.k1', 'on'], ['w', '', 400], ['a', '.p', 'on'], ['w', '', 450], ['k', '.p'], ['c', '.p'], ['w', '', 2000]] }; },
      kirim: function () { return { n: 'Gemini', h: atas('<img src="' + ctx.logo + 'gemini.svg" alt="" width="16" height="16">Gemini · Canvas') + '<div class="b-kirim"><div class="b-kiri"><div class="v-susun">' + A.prompt.map(function (x, n) { return '<span class="x' + n + '">' + ic(['file-text', 'palette', 'list-checks'][n]) + e(x) + '</span>'; }).join('') + '</div><div class="v-tulis"><span class="q" data-ph="Ctrl + V"></span><b class="kirim">' + ic('send') + '</b></div></div><div class="b-kanan"><div class="b-kod kd"><small>' + e(A.tulis) + '</small>' + [82, 60, 91, 45, 74, 66, 88, 52, 70, 38].map(function (w, n) { return '<i class="l' + n + '" style="--w:' + w + '%"></i>'; }).join('') + '</div><div class="b-jadi jd">' + tiru(j, A) + '</div></div></div>' + pil(A.jadi) + kur,
        g: [['k', '.q'], ['c', '.q'], ['a', '.x0', 'on'], ['w', '', 350], ['a', '.x1', 'on'], ['w', '', 350], ['a', '.x2', 'on'], ['w', '', 600], ['k', '.kirim'], ['c', '.kirim'], ['a', '.kd', 'on']].concat(urut([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], function (n) { return [['a', '.l' + n, 'on'], ['w', '', 200]]; }), [['a', '.jd', 'on'], ['w', '', 600], ['a', '.p', 'on'], ['w', '', 2200]]) }; },
      mainGame: function () { return { n: A.ide[0], h: atas(e(A.ide[0])) + '<div class="b-main">' + mGame(A, 'm-besar gm') + '<p class="b-ket x">' + ic('x') + e(A.salah) + '</p><p class="b-ket y">' + ic('check') + e(A.benar) + '</p></div>' + kur,
        g: [['w', '', 500], ['k', '.o0'], ['w', '', 300], ['c', '.o0'], ['a', '.o0', 'salah'], ['a', '.x', 'on'], ['w', '', 1700], ['b', '.x', 'on'], ['k', '.o1'], ['w', '', 250], ['c', '.o1'], ['a', '.o1', 'ya'], ['a', '.gm', 'senang'], ['t', '.m-skor', '10', 9], ['a', '.y', 'on'], ['w', '', 2400]] }; },
      revGame: function () { return { n: U.revisiL, h: atas('<img src="' + ctx.logo + 'gemini.svg" alt="" width="16" height="16">Gemini') + '<div class="b-rev"><div class="b-chat"><div class="v-bub u b0">' + e(A.minta) + '</div><div class="v-bub m b1">' + e(A.jawab) + '</div></div><div class="b-banding"><span class="b-lab l0 on">' + e(A.seb) + '</span><span class="b-lab l1">' + e(A.ses) + '</span>' + mGame(A, 'gm halang') + '</div></div>',
        g: [['w', '', 900], ['a', '.b0', 'on'], ['w', '', 1500], ['a', '.b1', 'on'], ['w', '', 500], ['b', '.gm', 'halang'], ['b', '.l0', 'on'], ['a', '.l1', 'on'], ['w', '', 700], ['a', '.gm', 'senang'], ['w', '', 2300]] }; },
      alur: function () { var ik = ['user-round', 'bus', 'lightbulb', 'pencil-line', 'check']; return { n: T.pendek[2], h: atas(e(A.nama)) + '<div class="b-alur"><ol>' + A.layar.map(function (x, n) { return '<li class="y' + n + '"><span>' + ic(ik[n]) + '<i></i><i></i><b></b></span><small>' + e(x) + '</small></li>'; }).join('') + '</ol><p class="b-balik bl"><svg viewBox="0 0 400 46" preserveAspectRatio="none"><path d="M372 2v20q0 18-18 18H136q-18 0-18-18V8" fill="none" stroke="#D9430F" stroke-width="3.5" stroke-linecap="round" pathLength="1" vector-effect="non-scaling-stroke"/></svg><b>' + ic('repeat') + e(A.besok) + '</b></p></div>' + kur,
        g: urut(A.layar, function (x, n) { return [['k', '.y' + n + ' span'], ['a', '.y' + n, 'on'], ['w', '', 420]]; }).concat([['a', '.bl', 'on'], ['w', '', 2600]]) }; },
      mainApp: function () { return { n: A.nama, h: atas(e(A.nama)) + '<div class="b-coba">' + mApp(A, 'ap') + '<div class="b-catatan"><p class="q1">' + ic('x') + e(A.tutup) + '</p><p class="q2">' + ic('check') + e(A.tetap) + '</p></div></div>' + kur,
        g: [['w', '', 500], ['k', '.m-lanjut'], ['c', '.m-lanjut'], ['a', '.ap', 'tanya'], ['w', '', 800], ['k', '.m-ya'], ['c', '.m-ya'], ['a', '.m-ya', 'ok'], ['w', '', 600], ['b', '.ap', 'tanya'], ['a', '.ap', 'maju'], ['w', '', 1500], ['a', '.ap', 'mati'], ['a', '.q1', 'on'], ['w', '', 1300], ['b', '.ap', 'mati'], ['w', '', 500], ['a', '.q2', 'on'], ['w', '', 2200]] }; },
      revApp: function () { return { n: U.revisiL, h: atas('<img src="' + ctx.logo + 'claude.svg" alt="" width="16" height="16">Claude') + '<div class="b-rev"><div class="b-chat"><div class="v-bub u b0">' + e(A.minta) + '</div><div class="v-bub m b1">' + e(A.jawab) + '</div></div><ol class="b-bab">' + A.bab.map(function (b, n) { return '<li class="z' + n + (n < 4 ? ' on' : '') + '"><b>' + (n + 1) + '</b>' + e(b) + '</li>'; }).join('') + '</ol></div>',
        g: [['w', '', 900], ['a', '.b0', 'on'], ['w', '', 1600], ['a', '.b1', 'on'], ['w', '', 500], ['a', '.z4', 'on'], ['a', '.z4', 'baru'], ['w', '', 2600]] }; },
      pasang: function () { return { n: T.pendek[6], h: atas(e(A.link)) + '<div class="b-pasang"><div class="m-hp b-web wb"><div class="b-url"><span>' + e(A.link) + '</span><b class="tt">⋮</b></div>' + mApp(A) + '<div class="v-menu mn">' + A.menu.map(function (m, n) { return '<span class="' + (n === 1 ? 'up' : '') + '">' + e(m) + '</span>'; }).join('') + '</div></div><div class="m-hp b-rumah rm"><p>' + [0, 1, 2, 3, 4, 5, 6].map(function () { return '<i></i>'; }).join('') + '<i class="b-ikon ik">' + ic('bus') + '<small>' + e(A.nama) + '</small></i></p></div></div>' + pil(A.terbit, 'smartphone') + kur,
        g: [['w', '', 500], ['k', '.tt'], ['c', '.tt'], ['a', '.mn', 'on'], ['w', '', 700], ['k', '.up'], ['c', '.up'], ['b', '.mn', 'on'], ['w', '', 300], ['a', '.rm', 'on'], ['w', '', 500], ['a', '.ik', 'on'], ['w', '', 700], ['a', '.p', 'on'], ['w', '', 2300]] }; },
      klaim: function () { return { n: A.klaimT, h: atas(e(A.klaimT)) + '<div class="b-kertas b-klaim">' + A.klaim.map(function (c, n) { return '<p class="b-brs c' + n + '"><b><span>' + e(c[0]) + '</span>' + (c[1] ? '' : '<em>' + e(A.ganti) + '</em>') + '</b><i>' + ic(c[1] ? 'check' : 'x') + ic('check') + '</i></p>'; }).join('') + '</div>' + pil(A.aman, 'shield-check') + kur,
        g: urut(A.klaim, function (c, n) { var s = '.c' + n; return [['k', s], ['a', s, 'baca'], ['w', '', 700], ['b', s, 'baca'], ['a', s, c[1] ? 'sah' : 'ragu'], ['w', '', 450]]; }).concat([['k', '.c1'], ['c', '.c1'], ['a', '.c1', 'coret'], ['w', '', 700], ['a', '.c1', 'ganti'], ['w', '', 900], ['a', '.p', 'on'], ['w', '', 2200]]) }; },
      wa: function () { return { n: 'WhatsApp', h: atas(e(T.pendek[4])) + '<div class="b-coba b-wa"><div class="b-catatan"><label>' + e(A.nomor) + '<b class="nm"></b></label><span class="v-file fi">' + ic('image') + e(A.foto) + '</span><div class="b-chatwa cw"><small>' + ic('message-circle') + 'WhatsApp</small><p>' + e(A.chat) + '</p></div></div>' + mLp(A, 'lp tanpafoto') + '</div>' + pil(A.tersambung) + kur,
        g: [['k', '.nm'], ['c', '.nm'], ['a', '.nm', 'on'], ['t', '.nm', A.nomorI, 1], ['w', '', 400], ['a', '.fi', 'on'], ['w', '', 500], ['k', '.m-foto'], ['b', '.lp', 'tanpafoto'], ['w', '', 800], ['k', '.m-cta'], ['c', '.m-cta'], ['a', '.cw', 'on'], ['w', '', 900], ['a', '.p', 'on'], ['w', '', 2200]] }; },
      cekhp: function () { return { n: T.pendek[5], h: atas(e(A.link)) + '<div class="b-coba">' + mLp(A, 'lp') + '<div class="b-catatan">' + A.cek.map(function (c, n) { return '<p class="q' + n + ' y">' + ic('check') + e(c) + '</p>'; }).join('') + '</div></div>' + pil(A.lulus),
        g: [['w', '', 1000], ['a', '.q0', 'on'], ['w', '', 700], ['a', '.lp', 'g1'], ['w', '', 1300], ['a', '.q1', 'on'], ['w', '', 600], ['a', '.lp', 'g2'], ['w', '', 1300], ['a', '.q2', 'on'], ['w', '', 900], ['a', '.p', 'on'], ['w', '', 2200]] }; },
      terbit: function () { return { n: 'Netlify Drop', h: atas('Netlify Drop') + '<div class="b-terbit"><div class="b-zona zn"><span class="b-map fo">' + ic('folder') + '<b>' + e(A.folder) + '</b><small>index.html</small></span><p>' + ic('upload') + e(A.seret) + '</p></div><div class="b-hasil hs"><div class="b-url"><span class="lk"></span></div>' + tiru(j, A, j === 'game' ? '' : 'm-mini') + '</div></div>' + pil(A.terbit, 'link') + kur,
        g: [['k', '.fo'], ['c', '.fo'], ['a', '.fo', 'angkat'], ['w', '', 250], ['k', '.zn'], ['a', '.fo', 'masuk'], ['a', '.zn', 'on'], ['w', '', 1100], ['a', '.hs', 'on'], ['t', '.lk', A.link], ['w', '', 700], ['a', '.p', 'on'], ['w', '', 2400]] }; }
    };
    return D[nama]();
  }

  /* ---------- menghidupkan ---------- */
  var giliran = 0;
  function pasang(akar, ctx) {
    var j = ctx.jenis, U = ISI[ctx.bhs].u, T = ISI[ctx.bhs][j], $ = function (s, r) { return (r || akar).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || akar).querySelectorAll(s)); };
    var kurang = matchMedia('(prefers-reduced-motion: reduce)').matches, semua = {};
    try { semua = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (x) { } if (typeof semua !== 'object') semua = {};
    var st = { selesai: [], cek: [], nomor: '', pesan: '', topik: '', untuk: '', naskah: '', gaya: '' }, lama = semua[j];
    if (lama && typeof lama === 'object') for (var k in st) if (typeof lama[k] === typeof st[k] && Array.isArray(lama[k]) === Array.isArray(st[k])) st[k] = lama[k];
    var data = ctx.data || st, pilihan = ctx.mode === 'app' ? CP.GAYA[j] : CP.GAYA[j].slice(0, GRATIS); // di app, cerita berbagi data dengan halaman Storytelling
    if (pilihan.indexOf(data.gaya) < 0) data.gaya = pilihan[j === 'game' && ctx.mode === 'web' ? 1 : 0];
    function simpan() { if (ctx.simpan) ctx.simpan(); semua[j] = st; try { localStorage.setItem(KUNCI, JSON.stringify(semua)); } catch (x) { } }
    function lgC() { return ctx.lgCerita ? ctx.lgCerita() : ctx.bhs; }
    function segar() {
      $('#v-manual').textContent = CP.manual({ jenis: j, lg: ctx.bhs, topik: data.topik, untuk: data.untuk });
      var n = data.naskah.trim() ? data.naskah.trim().split(/\s+/).length : 0, s = $('[data-v-status]');
      $('[data-v-info]').textContent = n ? isi(U.ceritaI, { k: n }) : '';
      s.textContent = n ? U.siapSalin : U.kurang; s.classList.toggle('ok', !!n);
      $('#v-akhir').textContent = CP.susun({ jenis: j, lg: n ? lgC() : ctx.bhs, cerita: data.naskah, gaya: data.gaya });
      $$('[data-v-gk]').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.vGk === data.gaya); }); simpan();
    }
    function segarWa() {
      if (!$('#v-wa')) return; var a = st.nomor.replace(/\D/g, '').replace(/^00/, ''); if (a[0] === '0') a = U.waN ? U.waN + a.slice(1) : '';
      var url = a.length >= 8 && a.length <= 15 ? 'https://wa.me/' + a + '?text=' + encodeURIComponent(st.pesan.trim() || U.waPi) : '', c = $('[data-v-wacoba]');
      $('#v-wa').textContent = url || U.waK; $('[data-v-salin="v-wa"]').disabled = !url; c.hidden = !url; if (url) c.href = url; simpan();
    }
    function segarTanda() {
      var n = 0; $$('[data-v-tanda]').forEach(function (b) { var i = +b.dataset.vTanda, on = st.selesai.indexOf(i) >= 0; n += on; b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? U.sudah : U.tandai; $('[data-v-ke="' + i + '"]').classList.toggle('siap', on); });
      $('[data-v-progres]').textContent = isi(U.progres, { a: n, b: N }); $('[data-v-rel]').style.transform = 'scaleX(' + n / N + ')';
      $$('[data-v-cek]').forEach(function (c) { c.checked = st.cek.indexOf(+c.dataset.vCek) >= 0; }); simpan();
    }
    function isiForm() { $$('[data-v-in]').forEach(function (x) { x.value = data[x.dataset.vIn]; }); $$('[data-v-wa]').forEach(function (x) { x.value = st[x.dataset.vWa]; }); }
    akar.addEventListener('input', function (ev) {
      var d = ev.target.dataset || {};
      if (d.vIn) { data[d.vIn] = ev.target.value; segar(); } else if (d.vWa) { st[d.vWa] = ev.target.value; segarWa(); }
      else if (d.vCek) { var n = +d.vCek; st.cek = st.cek.filter(function (x) { return x !== n; }); if (ev.target.checked) st.cek.push(n); simpan(); }
    });
    function salin(teks, b) {
      var beres = function (ok) { var s = $('span', b) || b, asal = b.dataset.asal || (b.dataset.asal = s.textContent); s.textContent = ok ? U.tersalin : U.gagal; b.classList.toggle('ok', ok); clearTimeout(b._t); b._t = setTimeout(function () { s.textContent = asal; b.classList.remove('ok'); }, ok ? 1800 : 4500); if (ok && ctx.saatSalin) ctx.saatSalin(teks, b); };
      var cad = function () { var t = document.createElement('textarea'); t.value = teks; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (x) { } t.remove(); beres(ok); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(function () { beres(true); }, cad); else cad();
    }
    function ke(i, langsung) { $('[data-v-l="' + i + '"]').scrollIntoView({ behavior: kurang || langsung ? 'instant' : 'smooth', block: 'start' }); }
    akar.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !akar.contains(b)) return; var d = b.dataset;
      if (d.vSalin) { if (d.vSalin === 'v-akhir' && !data.naskah.trim()) { ke(1); $('[data-v-in="naskah"]').focus({ preventScroll: true }); return; } salin($('#' + d.vSalin).textContent, b); }
      else if (d.vTeks) salin(d.vTeks, b);
      else if (d.vGk) { data.gaya = d.vGk; segar(); }
      else if (d.vKe) ke(+d.vKe);
      else if (d.vTanda) { var i = +d.vTanda, p = st.selesai.indexOf(i); if (p >= 0) st.selesai.splice(p, 1); else st.selesai.push(i); segarTanda(); if (p < 0 && i < N - 1) ke(i + 1); }
      else if ('vJeda' in d) { henti = !henti; $$('[data-v-jeda]').forEach(function (x) { x.innerHTML = ic(henti ? 'play' : 'pause'); x.setAttribute('aria-label', henti ? U.main : U.jeda); }); akar.classList.toggle('v-henti', henti); }
      else if ('vUlang' in d) { if (confirm(U.yakin)) { data.naskah = data.topik = data.untuk = ''; st.nomor = st.pesan = ''; st.selesai = []; st.cek = []; isiForm(); segar(); segarWa(); segarTanda(); ke(0); } }
    });

    /* mesin adegan: satu adegan berjalan dalam satu waktu */
    var henti = false, kini = -1, pentasKini = null, g0 = ++giliran, putaran = 0, sempit = null;
    function hidup(p) { return g0 === giliran && p === putaran && akar.isConnected; }
    function tunggu(ms, p) { return new Promise(function (ok) { var sisa = ms; (function t() { if (!hidup(p) || sisa <= 0) return ok(); setTimeout(function () { if (!henti && !document.hidden) sisa -= 60; t(); }, 60); })(); }); }
    function siapkan(el, i) { var a = adegan(j, i, T, U, ctx); el.innerHTML = '<div class="v-ad b-ad">' + a.h + '</div>'; var L = el.parentNode; $('[data-v-lnama]', L).textContent = a.n; $('[data-v-lno]', L).textContent = U.langkah + ' ' + (i + 1) + ' / ' + N; return a; }
    function akhir(el, a) { a.g.forEach(function (s) { var x = s[1] && $(s[1], el); if (!x) return; if (s[0] === 'a' && s[2] !== 'sibuk') x.classList.add(s[2]); if (s[0] === 'b') x.classList.remove(s[2]); if (s[0] === 't') x.textContent = s[2]; }); }
    async function jalan(el, i, p) {
      while (hidup(p)) {
        var a = siapkan(el, i), ad = $('.v-ad', el), kur = $('.v-kur', el);
        if (kurang) { akhir(el, a); return; }
        await tunggu(500, p); ad.classList.add('v-mula');
        for (var n = 0; n < a.g.length && hidup(p); n++) {
          var s = a.g[n], x = s[1] && $(s[1], ad);
          if (s[0] === 'w') await tunggu(s[2], p);
          else if (s[0] === 'a') x.classList.add(s[2]);
          else if (s[0] === 'b') x.classList.remove(s[2]);
          else if (s[0] === 'k') { var r = x.getBoundingClientRect(), q = ad.getBoundingClientRect(); kur.style.transform = 'translate(' + (r.left - q.left + r.width * .55).toFixed(1) + 'px,' + (r.top - q.top + Math.min(r.height * .6, r.height - 4)).toFixed(1) + 'px)'; await tunggu(620, p); }
          else if (s[0] === 'c') { kur.classList.remove('klik'); void kur.offsetWidth; kur.classList.add('klik'); await tunggu(260, p); }
          else if (s[0] === 't') for (var c = 0; c <= s[2].length && hidup(p); c += s[3] || 2) { x.textContent = s[2].slice(0, c + (s[3] || 2)); await tunggu(45, p); }
        }
        await tunggu(600, p);
      }
    }
    function mainkan(i) {
      var el = sempit ? $('[data-v-l="' + i + '"] .v-kecil [data-v-pentas]') : $('.v-besar [data-v-pentas]');
      if (i === kini && el === pentasKini) return;
      if (pentasKini && pentasKini !== el) akhir(pentasKini, siapkan(pentasKini, kini));
      kini = i; pentasKini = el; jalan(el, i, ++putaran);
    }
    function skrol() {
      if (g0 !== giliran || !akar.isConnected) { removeEventListener('scroll', skrol); removeEventListener('resize', ukur); return; }
      var garis = innerHeight * (sempit ? .55 : .42), a = 0, n = 0; $$('.v-langkah').forEach(function (l, i) { var x = sempit ? $('.v-kecil', l) : l; if (x.getBoundingClientRect().top < garis) a = i; if (l.getBoundingClientRect().top < innerHeight * .42) n = i; });
      $$('[data-v-ke]').forEach(function (b, i) { if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      mainkan(a);
    }
    function ukur() {
      var s = akar.clientWidth < 820; if (s !== sempit) { sempit = s; akar.classList.toggle('v-sempit', s); kini = -1; pentasKini = null; if (s) $$('.v-kecil [data-v-pentas]').forEach(function (p, i) { akhir(p, siapkan(p, i)); }); }
      akar.style.setProperty('--v-atas', (ctx.atas ? ctx.atas() : 0) + 'px'); skrol();
    }
    isiForm(); segar(); segarWa(); segarTanda(); ukur();
    addEventListener('scroll', skrol, { passive: true }); addEventListener('resize', ukur);
    return { ke: ke };
  }
  G.BANGUN = { html: html, pasang: pasang, ic: ic, e: e, tiru: function (j, lg, k) { return tiru(j, ISI[lg][j].ad, k); } };
  if (node) module.exports = G.BANGUN;
})(typeof window !== 'undefined' ? window : globalThis);
