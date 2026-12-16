/* =========================================================
   Komponen "Step by step buat video".
   LANGKAH.html(bahasa, ctx)  -> HTML (dipakai juga oleh node saat menjana halaman statis)
   LANGKAH.pasang(el, ctx)    -> menghidupkan formulir, animasi layar, tanda selesai
   ctx = { mode:'web'|'app', bhs, aset:'/langkah/', logo:'/img/ai/', gaya:[{id,n,d,poster,klip,teks()}], galeri:url|null, lebih:url }
   Semua kelas berawalan v-, semua data-* berawalan data-v-.
   ========================================================= */
(function (G) {
  var node = typeof module !== 'undefined';
  var ISI = node ? require('./isi.js').LANGKAH_ISI : G.LANGKAH_ISI;
  var TTS = node ? require('./isi.js').LANGKAH_TTS : G.LANGKAH_TTS;
  var IKON = node ? require('./ikon.js').LANGKAH_IKON : G.LANGKAH_IKON;
  var AI_URL = { gemini: 'https://gemini.google.com/app', claude: 'https://claude.ai/new', chatgpt: 'https://chatgpt.com/' };
  var IK_LANGKAH = ['palette', 'pencil-line', 'audio-lines', 'download', 'upload', 'copy', 'clapperboard'];
  var KUNCI = 'langkah_video_v1', N = 7;

  function e(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n, c) { return '<svg class="v-ik' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IKON[n] || '') + '</svg>'; }
  function md(t) { return e(t).replace(/`(.+?)`/g, '<kbd>$1</kbd>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function isi(t, v) { return t.replace(/\{(\w+)\}/g, function (_, k) { return v[k]; }); }
  function gel(n, c) { var h = ''; for (var i = 0; i < n; i++) h += '<i style="--h:' + (22 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)) * 78)) + '%;--i:' + i + '"></i>'; return '<span class="v-gel ' + (c || '') + '">' + h + '</span>'; }

  /* ---------- bagian HTML ---------- */
  function kotakSalin(T, id, label, teks, ikon) {
    return '<div class="v-kotak"><div class="v-kotak-a"><b>' + ic(ikon || 'file-text') + e(label) + '</b><button type="button" class="v-sal" data-v-salin="' + id + '">' + ic('copy') + '<span>' + e(T.salin) + '</span></button></div><pre class="v-pre" id="' + id + '" tabindex="0">' + e(teks) + '</pre></div>';
  }
  function tombolAi(T) {
    return '<div class="v-ais">' + ['gemini', 'claude', 'chatgpt'].map(function (a) { return '<a href="' + AI_URL[a] + '" target="_blank" rel="noopener">' + e(T.bukaDi + ' ' + T.ai[a][0]) + ic('arrow-up-right') + '</a>'; }).join('') + '</div>';
  }
  function blok(T, i, ctx) {
    if (i === 0) {
      if (ctx.mode === 'app') return '<div class="v-form"><label class="v-f"><span>' + e(T.gayaL) + '</span><select data-v-gaya></select></label><div class="v-gaya-lihat" data-v-gayalihat></div><button type="button" class="v-btn v-btn-b" data-nav="galeri">' + ic('play') + e(T.gayaBuka) + '</button></div>';
      return '<div class="v-gaya" role="radiogroup" aria-label="' + e(T.gayaL) + '">' + ctx.gaya.map(function (g) { return '<button type="button" role="radio" aria-checked="false" class="v-gk" data-v-gk="' + g.id + '"><img src="' + g.poster + '" alt="" width="540" height="960" loading="lazy"><span><em>' + e(T.gayaGratis) + '</em><b>' + e(T.gayaN[g.id][0]) + '</b><small>' + e(T.gayaN[g.id][1]) + '</small></span><i class="v-cek">' + ic('check') + '</i></button>'; }).join('') + '</div><a class="v-btn v-btn-b" href="' + ctx.lebih + '" target="_blank" rel="noopener" data-ev="langkah_lihat_gaya">' + e(T.gayaLebih) + ic('arrow-up-right') + '</a>';
    }
    if (i === 1) {
      // di artikel (web) sengaja tanpa tautan ke Storytelling; tombolnya hanya ada di dalam app
      var app = ctx.mode === 'app',
        nas = '<label class="v-f v-nas"><span>' + e(T.naskahL) + '</span><textarea data-v-in="naskah" rows="6" placeholder="' + e(T.naskahPh) + '"></textarea><small data-v-naskahinfo></small></label>',
        lain = '<details class="v-lain"' + (app ? '' : ' open') + '><summary>' + e(app ? T.manual : T.manualW) + ic('chevron-down') + '</summary><div class="v-form"><label class="v-f v-lebar"><span>' + e(T.fTopik) + '</span><input type="text" data-v-in="topik" maxlength="200" placeholder="' + e(T.fTopikPh) + '"></label><label class="v-f"><span>' + e(T.fPenonton) + '</span><input type="text" data-v-in="penonton" maxlength="120" placeholder="' + e(T.fPenontonPh) + '"></label><label class="v-f"><span>' + e(T.fDurasi) + '</span><select data-v-in="durasi">' + [30, 45, 60, 90].map(function (d) { return '<option value="' + d + '"' + (d === 60 ? ' selected' : '') + '>' + d + ' ' + e(T.detik) + '</option>'; }).join('') + '</select></label></div>' +
      kotakSalin(T, 'v-p1', T.ceritaL, T.cerita({ topik: T.contohTopik, penonton: T.contohPenonton, durasi: 60, kata: 140 }), 'pencil-line') + tombolAi(T) + '</details>';
      return app ? '<div class="v-stb"><button type="button" class="v-btn v-btn-a" data-nav="cerita">' + ic('pencil-line') + e(T.stB) + ic('arrow-right') + '</button><p>' + e(T.stN) + '</p></div>' + nas + lain : '<div class="v-stb"><p>' + e(T.stW) + '</p></div>' + lain + nas;
    }
    if (i === 2) return '<div class="v-baris"><a class="v-btn v-btn-a" href="' + TTS + '" target="_blank" rel="noopener" data-ev="langkah_buka_tts">' + ic('audio-lines') + e(T.ttsB) + ic('arrow-up-right') + '</a><button type="button" class="v-btn v-btn-b" data-v-salinnaskah>' + ic('copy') + '<span>' + e(T.salinNaskah) + '</span></button></div>' +
      kotakSalin(T, 'v-gs', T.gayaSuaraL, T.gayaSuara, 'wand-sparkles') + '<div class="v-suara"><b>' + e(T.suaraL) + '</b><ul>' + T.suara.map(function (s) { return '<li>' + ic('mic') + '<span>' + s[0] + '</span><small>' + e(s[1]) + '</small></li>'; }).join('') + '</ul></div>';
    if (i === 4) return '<div class="v-pilih" role="radiogroup" aria-label="' + e(T.aiL) + '">' + ['gemini', 'claude', 'chatgpt'].map(function (a) { return '<button type="button" role="radio" aria-checked="' + (a === 'gemini') + '" data-v-ai="' + a + '"><img src="' + ctx.logo + a + '.svg" alt="" width="24" height="24"><b>' + T.ai[a][0] + '</b><small>' + e(T.ai[a][1]) + '</small></button>'; }).join('') + '</div>';
    if (i === 5) return '<div class="v-kotak v-akhir"><div class="v-kotak-a"><b>' + ic('sparkles') + e(T.akhirL) + '</b></div><p class="v-status" data-v-status role="status"></p><button type="button" class="v-btn v-btn-a" data-v-salin="v-p3" data-ev="langkah_salin_semua">' + ic('copy') + '<span>' + e(T.salinSemua) + '</span></button><details><summary>' + e(T.lihat) + ic('chevron-down') + '</summary><pre class="v-pre v-tinggi" id="v-p3" tabindex="0"></pre></details></div><div data-v-bukaai></div>';
    if (i === 6) return '<div class="v-rev"><b>' + e(T.revisiL) + '</b>' + T.revisi.map(function (r) { return '<button type="button" data-v-teks="' + e(r) + '"><span>' + e(r) + '</span>' + ic('copy') + '</button>'; }).join('') + '</div>';
    return '';
  }
  function daftar(sub) { return sub.map(function (s, n) { return '<li><span class="v-no2">' + (n + 1) + '</span><span class="v-si">' + ic(s[0]) + '</span><span>' + md(s[1]) + '</span></li>'; }).join(''); }
  function subLangkah(T, i, ctx, ai) { var s = T.langkahS[i]; return i < 2 ? s[ctx.mode] : i === 4 ? s[ai] : s; }
  function layar(T, kelas) {
    return '<div class="v-layar ' + kelas + '"><div class="v-layar-a"><i class="v-hidup"></i><span data-v-lnama></span><span class="v-lb" data-v-lno></span><button type="button" data-v-jeda aria-label="' + e(T.jeda) + '">' + ic('pause') + '</button></div><div class="v-pentas" aria-hidden="true" data-v-pentas></div><p class="v-ilus">' + e(T.ilustrasi) + '</p></div>';
  }
  function html(lg, ctx) {
    var T = ISI[lg], h = '<div class="v-siap"><h3>' + e(T.siapH) + '</h3><ul>' + T.siap.map(function (s) { return '<li><span class="v-si">' + ic(s[0]) + '</span><span><b>' + e(s[1]) + '</b><small>' + e(s[2]) + '</small></span></li>'; }).join('') + '</ul></div>';
    h += '<nav class="v-tangga" aria-label="' + e(T.nav) + '"><ol>' + T.pendek.map(function (p, i) { return '<li><button type="button" data-v-ke="' + i + '"><span class="v-bul">' + ic(IK_LANGKAH[i]) + '</span><span class="v-tx">' + (i + 1) + '. ' + e(p) + '</span></button></li>'; }).join('') + '</ol><div class="v-rel"><i data-v-rel></i></div></nav>';
    h += '<div class="v-proses"><div class="v-senarai">';
    for (var i = 0; i < N; i++) {
      var aw = T.awas[i]; if (typeof aw === 'object') aw = aw.gemini;
      h += '<section class="v-langkah" id="langkah-' + (i + 1) + '" data-v-l="' + i + '"><div class="v-kep"><span class="v-nomor">' + (i + 1) + '</span><span class="v-kep-ik">' + ic(IK_LANGKAH[i]) + '</span></div><h3>' + e(T.langkahH[i]) + '</h3><p class="v-ket">' + e(T.langkahP[i]) + '</p>';
      if (i === 4) h += blok(T, i, ctx);
      h += layar(T, 'v-kecil') + '<ol class="v-sub" data-v-sub>' + daftar(subLangkah(T, i, ctx, 'gemini')) + '</ol>';
      if (i === 4) h += '<div data-v-waktu hidden>' + kotakSalin(T, 'v-p2', T.waktuL, T.waktuP, 'clock') + '<label class="v-f v-nas"><span>' + e(T.waktuT) + '</span><textarea data-v-in="waktu" rows="4" placeholder="' + e(T.waktuPh) + '"></textarea></label></div><div data-v-bukaai></div>';
      else h += blok(T, i, ctx);
      h += '<p class="v-awas">' + ic('lightbulb') + '<span><b>' + e(T.mentok) + '</b><span data-v-awas>' + md(aw) + '</span></span></p><button type="button" class="v-tanda" aria-pressed="false" data-v-tanda="' + i + '"><i>' + ic('check') + '</i><span>' + e(T.tandai) + '</span></button></section>';
    }
    h += '<div class="v-tamat"><span data-v-progres>' + e(isi(T.progres, { a: 0, b: N })) + '</span><button type="button" data-v-ulang>' + ic('rotate-ccw') + e(T.ulang) + '</button></div></div><div class="v-lekat">' + layar(T, 'v-besar') + '</div></div>';
    return h;
  }

  /* ---------- adegan layar: HTML awal + skrip gerak ----------
     Skrip = [aksi, sasaran, nilai]. aksi: k kursor ke · c klik · t ketik · a tambah kelas · b buang kelas · w tunggu(ms) */
  function adegan(i, T, ctx, st) {
    var A = T.adegan, D = ctx.aset + 'media/', S;
    var atas = function (n) { return '<div class="v-jdl"><i></i><i></i><i></i><span>' + n + '</span></div>'; };
    var kur = '<span class="v-kur"><svg viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#191512" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>';
    if (i === 0) { S = ['reaksi-kartun', 'film-3d-toon', 'hari-kerja-isometrik', 'peta-vintaj'];
      return { n: A.galeri, h: atas(A.galeri) + '<div class="v-a1">' + S.map(function (g, n) { return '<div class="v-kd k' + n + '"><video muted loop playsinline preload="none" poster="' + D + g + '.jpg" data-klip="' + D + g + '.mp4"></video><b>' + ic('check') + '</b></div>'; }).join('') + '</div><div class="v-pil p">' + ic('check') + A.dipilih + '</div>' + kur,
        g: [['k', '.k0'], ['a', '.k0', 'sorot'], ['w', '', 900], ['b', '.k0', 'sorot'], ['k', '.k3'], ['a', '.k3', 'sorot'], ['w', '', 900], ['b', '.k3', 'sorot'], ['k', '.k1'], ['a', '.k1', 'sorot'], ['w', '', 700], ['c', '.k1'], ['a', '.k1', 'on'], ['a', '.p', 'on'], ['w', '', 1800]] }; }
    if (i === 1) return { n: 'Storytelling', h: atas('Prompt Video · Storytelling') + '<div class="v-a3 v-a2"><div class="v-a3n"><label>' + A.topik + '<b class="tp v-ph"></b></label><span class="v-run hk">' + ic('sparkles') + A.hookB + '</span>' + A.hooks.map(function (h, n) { return '<p class="v-hk h' + n + '">' + h + '</p>'; }).join('') + '</div><div class="v-a3k"><small>' + T.naskahL + '</small>' + A.baris.map(function (b, n) { return '<p class="v-br r' + n + '">' + b + '</p>'; }).join('') + '<span class="v-mini s">' + ic('copy') + T.salin + '</span></div></div>' + kur,
      g: [['k', '.tp'], ['c', '.tp'], ['a', '.tp', 'on'], ['t', '.tp', A.topikIsi], ['k', '.hk'], ['c', '.hk'], ['a', '.hk', 'sibuk'], ['w', '', 800], ['b', '.hk', 'sibuk'], ['a', '.h0', 'ada'], ['w', '', 300], ['a', '.h1', 'ada'], ['w', '', 300], ['a', '.h2', 'ada'], ['w', '', 700], ['k', '.h1'], ['w', '', 350], ['k', '.h0'], ['c', '.h0'], ['a', '.h0', 'on'], ['w', '', 500], ['a', '.r0', 'on'], ['w', '', 650], ['a', '.r1', 'on'], ['w', '', 650], ['a', '.r2', 'on'], ['w', '', 600], ['a', '.s', 'on'], ['w', '', 420], ['k', '.s'], ['c', '.s'], ['a', '.s', 'ok'], ['w', '', 1800]] };
    if (i === 2) return { n: 'Google AI Studio', h: atas('Google AI Studio · Generate speech') + '<div class="v-a3"><div class="v-a3k"><small>' + A.teks + '</small><p class="nas"></p><div class="v-putar out">' + ic('play') + gel(26) + '</div></div><div class="v-a3n"><label>' + A.model + '<b class="m">Gemini 3.8 Flash TTS</b></label><label>' + A.mode + '<b class="md">Single-speaker audio</b></label><label>' + A.suara + '<b class="vo">Kore</b></label><label>' + A.gaya + '<b class="gy v-ph"></b></label><span class="v-run">' + ic('play') + A.run + '</span></div></div><div class="v-pil p">' + ic('audio-lines') + A.jadi + '</div>' + kur,
      g: [['k', '.m'], ['c', '.m'], ['a', '.m', 'on'], ['k', '.md'], ['c', '.md'], ['a', '.md', 'on'], ['k', '.nas'], ['c', '.nas'], ['t', '.nas', A.baris.join(' '), 4], ['k', '.vo'], ['c', '.vo'], ['t', '.vo', 'Achird'], ['a', '.vo', 'on'], ['k', '.gy'], ['c', '.gy'], ['t', '.gy', A.gayaIsi], ['a', '.gy', 'on'], ['k', '.v-run'], ['c', '.v-run'], ['a', '.v-run', 'sibuk'], ['w', '', 1300], ['b', '.v-run', 'sibuk'], ['a', '.out', 'on'], ['a', '.p', 'on'], ['w', '', 1900]] };
    var berkas = lgFile(T);
    if (i === 3) return { n: 'Google AI Studio', h: atas('Google AI Studio') + '<div class="v-a4"><div class="v-putar on out"><b class="ply">' + ic('play') + '</b>' + gel(34, 'g') + '<b class="tt">⋮</b></div><div class="v-menu mn"><span>' + ic('gauge') + '1x</span><span class="un">' + ic('download') + A.unduh + '</span></div><div class="v-folder fo">' + ic('folder-down') + '<b>' + A.folder + '</b><span class="v-file fi">' + ic('audio-lines') + berkas + '</span></div></div>' + kur,
      g: [['k', '.ply'], ['c', '.ply'], ['a', '.g', 'jalan'], ['w', '', 2600], ['k', '.tt'], ['c', '.tt'], ['a', '.mn', 'on'], ['w', '', 400], ['k', '.un'], ['c', '.un'], ['b', '.mn', 'on'], ['a', '.fo', 'on'], ['w', '', 350], ['a', '.fi', 'on'], ['w', '', 2000]] };
    if (i === 4) {
      var nm = T.ai[st.ai][0], lg = '<img src="' + ctx.logo + st.ai + '.svg" alt="" width="16" height="16">';
      if (st.ai === 'gemini') return { n: 'Gemini', h: atas(lg + 'Gemini') + '<div class="v-a5"><div class="v-tulis tinggi"><span class="v-file fi">' + ic('audio-lines') + berkas + '</span><span class="q" data-ph="' + e(A.tanya) + '"></span><div class="v-alat"><b class="plus">+</b><b class="cv">' + ic('wand-sparkles') + 'Canvas</b></div></div><div class="v-menu mn"><span class="up">' + ic('paperclip') + A.unggahFile + '</span><span>' + ic('folder-down') + 'Drive</span></div></div><div class="v-pil p">' + ic('check') + A.tempel + '</div>' + kur,
        g: [['k', '.cv'], ['c', '.cv'], ['a', '.cv', 'on'], ['w', '', 400], ['k', '.plus'], ['c', '.plus'], ['a', '.mn', 'on'], ['w', '', 400], ['k', '.up'], ['c', '.up'], ['b', '.mn', 'on'], ['a', '.fi', 'on'], ['w', '', 600], ['a', '.p', 'on'], ['w', '', 2100]] };
      var ct = ['0.0-2.8', '2.8-5.1', '5.1-8.0'];
      return { n: 'Gemini → ' + nm, h: atas('Gemini → ' + lg + nm) + '<div class="v-a5b"><div class="v-bub u b0"><span class="v-file on">' + ic('audio-lines') + berkas + '</span></div><div class="v-cat ct"><small>' + ic('clock') + A.catat + '</small>' + ct.map(function (c, n) { return '<p class="c' + n + '"><b>' + c + '</b>' + A.baris[n] + '</p>'; }).join('') + '<span class="v-mini s">' + ic('copy') + T.salin + '</span></div></div><div class="v-pil p">' + lg + T.bukaDi + ' ' + nm + '</div>' + kur,
        g: [['w', '', 300], ['a', '.b0', 'on'], ['w', '', 700], ['a', '.ct', 'on'], ['a', '.c0', 'on'], ['w', '', 500], ['a', '.c1', 'on'], ['w', '', 500], ['a', '.c2', 'on'], ['w', '', 400], ['a', '.s', 'on'], ['w', '', 420], ['k', '.s'], ['c', '.s'], ['a', '.s', 'ok'], ['w', '', 500], ['a', '.p', 'on'], ['k', '.p'], ['c', '.p'], ['w', '', 1900]] };
    }
    if (i === 5) return { n: T.ai[st.ai][0], h: atas('<img src="' + ctx.logo + st.ai + '.svg" alt="" width="16" height="16">' + T.ai[st.ai][0]) + '<div class="v-a6"><div class="v-susun"><span class="x0">' + ic('palette') + A.gayaB + '</span><span class="x1">' + ic('file-text') + A.naskahB + '</span><span class="x2">' + ic('audio-lines') + A.suaraB + '</span></div><div class="v-kod kd"><small>' + A.tulis + '</small>' + [82, 60, 91, 45, 74, 66].map(function (w, n) { return '<i class="l' + n + '" style="--w:' + w + '%"></i>'; }).join('') + '</div></div><div class="v-tulis"><span class="q" data-ph="Ctrl + V"></span><b class="kirim">' + ic('send') + '</b></div><div class="v-pil p">' + ic('check') + A.selesai + '</div>' + kur,
      g: [['k', '.q'], ['c', '.q'], ['a', '.x0', 'on'], ['w', '', 380], ['a', '.x1', 'on'], ['w', '', 380], ['a', '.x2', 'on'], ['w', '', 600], ['k', '.kirim'], ['c', '.kirim'], ['a', '.v-susun', 'naik'], ['a', '.kd', 'on']].concat([0, 1, 2, 3, 4, 5].reduce(function (a, n) { return a.concat([['a', '.l' + n, 'on'], ['w', '', 300]]); }, []), [['a', '.p', 'on'], ['w', '', 2000]]) };
    return { n: A.selesai, h: atas('index.html') + '<div class="v-a7"><div class="v-hp"><video muted loop playsinline preload="none" poster="' + D + 'reaksi-kartun.jpg" data-klip="' + D + 'reaksi-kartun.mp4"></video><span class="v-rek rk"><i></i>REC</span></div><div class="v-a7k"><span class="v-tb us">' + ic('upload') + A.unggah + '</span><span class="v-file fi">' + ic('audio-lines') + berkas + '</span>' + gel(20, 'g') + '<span class="v-tb rv">' + ic('video') + A.rekam + '</span><span class="v-file f2">' + ic('film') + 'video.mp4<em>' + A.simpan + '</em></span></div></div>' + kur,
      g: [['k', '.us'], ['c', '.us'], ['a', '.fi', 'on'], ['w', '', 500], ['a', '.g', 'on'], ['a', '.g', 'jalan'], ['w', '', 1300], ['k', '.rv'], ['c', '.rv'], ['a', '.rv', 'on'], ['a', '.rk', 'on'], ['w', '', 2600], ['b', '.rk', 'on'], ['b', '.rv', 'on'], ['a', '.f2', 'on'], ['w', '', 2300]] };
  }
  function lgFile(T) { return T === ISI.en ? 'video-voice.wav' : 'suara-video.wav'; }

  /* ---------- menghidupkan ---------- */
  var giliran = 0;
  function pasang(akar, ctx) {
    var T = ISI[ctx.bhs], $ = function (s, r) { return (r || akar).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || akar).querySelectorAll(s)); };
    var kurang = G.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var st = { topik: '', penonton: '', durasi: '60', naskah: '', pembuka: '', waktu: '', ai: 'gemini', gaya: '', selesai: [] };
    try { var lama = JSON.parse(localStorage.getItem(KUNCI)); if (lama && typeof lama === 'object') for (var k in st) if (typeof lama[k] === typeof st[k] && Array.isArray(lama[k]) === Array.isArray(st[k])) st[k] = lama[k]; } catch (x) { }
    if (!T.ai[st.ai]) st.ai = 'gemini';
    function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(st)); } catch (x) { } }
    function gayaKini() { return ctx.gaya.filter(function (g) { return g.id === st.gaya; })[0] || ctx.gaya[0]; }
    function kataDari(d) { return Math.round(d * 2.3 / 10) * 10; }

    function pembuka() { var p = st.pembuka.split('|'); return p[1] && st.naskah.trim().indexOf(p[0]) === 0 ? p[1] : ''; } // hanya bila naskah masih diawali hook itu
    function tulisP3() { var g = gayaKini(); return (g ? g.teks().trim() : '') + '\n\n' + new Array(41).join('=') + '\n\n' + T.penutup({ naskah: st.naskah.trim(), waktu: st.waktu.trim(), pembuka: pembuka(), ai: st.ai }); }
    function segar() {
      $('#v-p1').textContent = T.cerita({ topik: st.topik.trim() || T.contohTopik, penonton: st.penonton.trim() || T.contohPenonton, durasi: st.durasi, kata: kataDari(+st.durasi) });
      var n = st.naskah.trim() ? st.naskah.trim().split(/\s+/).length : 0;
      $('[data-v-naskahinfo]').textContent = n ? isi(T.naskahI, { k: n, d: Math.max(1, Math.round(n / 2.3)) }) : '';
      var s = $('[data-v-status]'); s.textContent = n ? T.siapSalin : T.kurang; s.classList.toggle('ok', !!n);
      $('#v-p3').textContent = tulisP3(); simpan();
    }
    function segarGaya() {
      var g = gayaKini(); if (!g) return; st.gaya = g.id;
      $$('[data-v-gk]').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.vGk === g.id); });
      var sel = $('[data-v-gaya]'); if (sel) { sel.value = g.id; $('[data-v-gayalihat]').innerHTML = '<img src="' + g.poster + '" alt="" width="54" height="96"><span><b>' + e(g.n) + '</b><small>' + e(g.d || '') + '</small></span>'; }
      segar();
    }
    function segarAi() {
      $$('[data-v-ai]').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.vAi === st.ai); });
      var l = $('[data-v-l="4"]'); $('[data-v-sub]', l).innerHTML = daftar(T.langkahS[4][st.ai]); $('[data-v-awas]', l).textContent = T.awas[4][st.ai]; $('[data-v-waktu]', l).hidden = st.ai === 'gemini';
      $$('[data-v-bukaai]').forEach(function (d) { var tg = [st.ai]; if (st.ai !== 'gemini' && d.closest('[data-v-l="4"]')) tg = ['gemini', st.ai]; d.className = 'v-baris'; d.innerHTML = tg.map(function (a) { return '<a class="v-btn v-btn-b" href="' + AI_URL[a] + '" target="_blank" rel="noopener"><img src="' + ctx.logo + a + '.svg" alt="" width="20" height="20">' + e(T.bukaDi + ' ' + T.ai[a][0]) + ic('arrow-up-right') + '</a>'; }).join(''); });
      segar();
    }
    function segarTanda() {
      var n = 0; $$('[data-v-tanda]').forEach(function (b) { var i = +b.dataset.vTanda, on = st.selesai.indexOf(i) >= 0; n += on; b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? T.sudah : T.tandai; $('[data-v-ke="' + i + '"]').classList.toggle('siap', on); });
      $('[data-v-progres]').textContent = isi(T.progres, { a: n, b: N }); $('[data-v-rel]').style.transform = 'scaleX(' + n / N + ')'; simpan();
    }

    /* isi awal formulir */
    var sel = $('[data-v-gaya]'); if (sel) sel.innerHTML = ctx.gaya.map(function (g) { return '<option value="' + e(g.id) + '">' + e(g.n) + '</option>'; }).join('');
    $$('[data-v-in]').forEach(function (x) { x.value = st[x.dataset.vIn]; });
    akar.addEventListener('input', function (ev) { var k = ev.target.dataset && ev.target.dataset.vIn; if (k) { st[k] = ev.target.value; segar(); } else if (ev.target.matches('[data-v-gaya]')) { st.gaya = ev.target.value; segarGaya(); } });

    /* salin */
    function salin(teks, b) {
      var beres = function (ok) { var s = $('span', b) || b, asal = b.dataset.asal || (b.dataset.asal = s.textContent); s.textContent = ok ? T.tersalin : T.gagal; b.classList.toggle('ok', ok); clearTimeout(b._t); b._t = setTimeout(function () { s.textContent = asal; b.classList.remove('ok'); }, ok ? 1800 : 4500); if (ok && ctx.saatSalin) ctx.saatSalin(teks, b); };
      var cad = function () { var t = document.createElement('textarea'); t.value = teks; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (x) { } t.remove(); beres(ok); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(teks).then(function () { beres(true); }, cad); else cad();
    }
    function ke(i) { var l = $('[data-v-l="' + i + '"]'); l.scrollIntoView({ behavior: kurang ? 'auto' : 'smooth', block: 'start' }); }
    akar.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !akar.contains(b)) return; var d = b.dataset;
      if (d.vSalin) salin($('#' + d.vSalin).textContent, b);
      else if ('vSalinnaskah' in d) { if (st.naskah.trim()) salin(st.naskah.trim(), b); else { var s = $('span', b), a = T.salinNaskah; s.textContent = T.naskahK; clearTimeout(b._t); b._t = setTimeout(function () { s.textContent = a; }, 2600); } }
      else if (d.vTeks) { var sp = b.dataset.vTeks; salin(sp, b); }
      else if (d.vGk) { st.gaya = d.vGk; segarGaya(); }
      else if (d.vAi) { st.ai = d.vAi; segarAi(); mainkan(4, true); }
      else if (d.vKe) ke(+d.vKe);
      else if (d.vTanda) { var i = +d.vTanda, p = st.selesai.indexOf(i); if (p >= 0) st.selesai.splice(p, 1); else st.selesai.push(i); segarTanda(); if (p < 0 && i < N - 1) ke(i + 1); }
      else if ('vJeda' in d) { henti = !henti; $$('[data-v-jeda]').forEach(function (x) { x.innerHTML = ic(henti ? 'play' : 'pause'); x.setAttribute('aria-label', henti ? T.main : T.jeda); }); akar.classList.toggle('v-henti', henti); $$('video', akar).forEach(function (v) { if (henti) v.pause(); else if (v.src) v.play().catch(function () { }); }); }
      else if ('vUlang' in d) { if (confirm(T.yakin)) { st.naskah = st.pembuka = st.waktu = st.topik = st.penonton = ''; st.selesai = []; $$('[data-v-in]').forEach(function (x) { x.value = st[x.dataset.vIn]; }); segar(); segarTanda(); ke(0); } }
    });

    /* mesin adegan: satu adegan berjalan dalam satu waktu */
    var henti = false, kini = -1, pentasKini = null, g0 = ++giliran, putaran = 0, sempit = null;
    function hidup(p) { return g0 === giliran && p === putaran && akar.isConnected; }
    function tunggu(ms, p) { return new Promise(function (ok) { var sisa = ms; (function t() { if (!hidup(p) || sisa <= 0) return ok(); setTimeout(function () { if (!henti && !document.hidden) sisa -= 60; t(); }, 60); })(); }); }
    function siapkan(el, i) { var a = adegan(i, T, ctx, st); el.innerHTML = '<div class="v-ad v-ad' + i + '">' + a.h + '</div>'; var L = el.parentNode; $('[data-v-lnama]', L).innerHTML = e(a.n); $('[data-v-lno]', L).textContent = T.langkah + ' ' + (i + 1) + ' ' + T.dari + ' ' + N; return a; }
    function akhir(el, a) { a.g.forEach(function (s) { var x = s[1] && $(s[1], el); if (!x) return; if (s[0] === 'a' && s[2] !== 'sibuk') x.classList.add(s[2]); if (s[0] === 'b') x.classList.remove(s[2]); if (s[0] === 't') x.textContent = s[2]; }); }
    async function jalan(el, i, p) {
      while (hidup(p)) {
        var a = siapkan(el, i), ad = $('.v-ad', el), kur = $('.v-kur', el);
        if (kurang) { akhir(el, a); return; }
        $$('video', ad).forEach(function (v) { v.src = v.dataset.klip; v.play().catch(function () { }); });
        await tunggu(500, p); ad.classList.add('v-mula');
        for (var n = 0; n < a.g.length && hidup(p); n++) {
          var s = a.g[n], x = s[1] && $(s[1], ad);
          if (s[0] === 'w') await tunggu(s[2], p);
          else if (s[0] === 'a') x.classList.add(s[2]);
          else if (s[0] === 'b') x.classList.remove(s[2]);
          else if (s[0] === 'k') { var r = x.getBoundingClientRect(), q = ad.getBoundingClientRect(); kur.style.transform = 'translate(' + (r.left - q.left + r.width * .55).toFixed(1) + 'px,' + (r.top - q.top + Math.min(r.height * .6, r.height - 4)).toFixed(1) + 'px)'; await tunggu(620, p); }
          else if (s[0] === 'c') { kur.classList.remove('klik'); void kur.offsetWidth; kur.classList.add('klik'); await tunggu(260, p); }
          else if (s[0] === 't') { if (!s[2]) x.textContent = ''; else for (var c = 0; c <= s[2].length && hidup(p); c += s[3] || 2) { x.textContent = s[2].slice(0, c + (s[3] || 2)); await tunggu(45, p); } }
        }
        await tunggu(600, p);
      }
    }
    function mainkan(i, paksa) {
      var el = sempit ? $('[data-v-l="' + i + '"] .v-kecil [data-v-pentas]') : $('.v-besar [data-v-pentas]');
      if (!paksa && i === kini && el === pentasKini) return;
      if (pentasKini && pentasKini !== el) akhir(pentasKini, siapkan(pentasKini, kini));
      kini = i; pentasKini = el; jalan(el, i, ++putaran);
    }
    function skrol() {
      if (g0 !== giliran || !akar.isConnected) { removeEventListener('scroll', skrol); removeEventListener('resize', ukur); return; }
      var garis = innerHeight * (sempit ? .55 : .42), a = 0, n = 0; $$('.v-langkah').forEach(function (l, i) { var x = sempit ? $('.v-kecil', l) : l; if (x.getBoundingClientRect().top < garis) a = i; if (l.getBoundingClientRect().top < innerHeight * .42) n = i; });
      $$('.v-langkah').forEach(function (l, i) { l.classList.toggle('on', i === a); });
      $$('[data-v-ke]').forEach(function (b, i) { if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      mainkan(a);
    }
    function ukur() {
      var s = akar.clientWidth < 820; if (s !== sempit) { sempit = s; akar.classList.toggle('v-sempit', s); kini = -1; pentasKini = null; if (s) $$('.v-kecil [data-v-pentas]').forEach(function (p, i) { akhir(p, siapkan(p, i)); }); }
      akar.style.setProperty('--v-atas', (ctx.atas ? ctx.atas() : 0) + 'px'); skrol();
    }
    segarGaya(); segarAi(); segarTanda(); ukur();
    addEventListener('scroll', skrol, { passive: true }); addEventListener('resize', ukur);
  }
  G.LANGKAH = { html: html, pasang: pasang, ic: ic, gel: gel, e: e, md: md };
  if (node) module.exports = G.LANGKAH;
})(typeof window !== 'undefined' ? window : globalThis);
