// GlassBar site: live glass demos, the download for this PC's Windows, release notes from GitHub.
(function () {
  'use strict';
  var REPO = 'RakiSouL/glassbar';
  var I = window.GBI, tr = I.t, LOC = I.locale;
  var EASE = 'cubic-bezier(.22,.9,.25,1)';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  // the demos are the point of the page: they always run. "Reduce motion" only stops the\r
  // drifting backgrounds and the scroll-in effect\r
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, reduced = false;
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }

  // run a callback only while an element is on screen
  function whileVisible(node, on, off) {
    if (!('IntersectionObserver' in window)) { on(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) on(); else if (off) off(); });
    }, { threshold: .25 }).observe(node);
  }

  // ------------------------------------------------------------------ icons
  var P = {
    start: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    files: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    web: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>',
    music: '<path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
    chat: '<path d="M5 6h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 17h-8l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 6z"/>',
    code: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13 6.5l-2 11"/>',
    photo: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m4.5 17 5-5.5 4 4 2.5-2.5 3.5 4"/><circle cx="15.5" cy="9" r="1.4"/>',
    game: '<path d="M7 9h10a4 4 0 0 1 4 4.5l-.4 2.4a2 2 0 0 1-3.5.9L15.5 15h-7l-1.6 1.8a2 2 0 0 1-3.5-.9L3 13.5A4 4 0 0 1 7 9z"/><path d="M8 11.5v3M6.5 13h3"/>',
    mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6"/>',
    calc: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 7.5h6M9 12h.01M12 12h.01M15 12h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01"/>',
    net: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
    vol: '<path d="M4.5 9.5h3L12 6v12l-4.5-3.5h-3z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 7a7 7 0 0 1 0 10"/>',
    bell: '<path d="M7 16V11a5 5 0 0 1 10 0v5l1.5 2h-13z"/><path d="M10.5 20.5a1.6 1.6 0 0 0 3 0"/>',
    play: '<path d="M9 7v10l8-5z"/>',
    pause: '<path d="M9 7v10M15 7v10"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }
  var APPS = [
    { id: 'files', name: tr('a_files'), c: 'linear-gradient(140deg,#ffc94d,#ff8a1f)', run: 1 },
    { id: 'web', name: tr('a_web'), c: 'linear-gradient(140deg,#4dc3ff,#2b5cff)', run: 1 },
    { id: 'music', name: tr('a_music'), c: 'linear-gradient(140deg,#ff6b8b,#e0245e)' },
    { id: 'chat', name: tr('a_chat'), c: 'linear-gradient(140deg,#a07bff,#5b3dff)', run: 1 },
    { id: 'code', name: tr('a_code'), c: 'linear-gradient(140deg,#3dffb0,#0f9b74)' },
    { id: 'photo', name: tr('a_photo'), c: 'linear-gradient(140deg,#ff9ee0,#d63db8)' },
    { id: 'game', name: tr('a_game'), c: 'linear-gradient(140deg,#7bffea,#2a8cff)' },
    { id: 'mail', name: tr('a_mail'), c: 'linear-gradient(140deg,#5fd0ff,#1e7bd6)' },
    { id: 'gear', name: tr('a_gear'), c: 'linear-gradient(140deg,#9aa6c0,#4d5873)' }
  ];
  function appIcon(a) { return '<span class="app-ic" style="background:' + a.c + '">' + svg(a.id) + '</span>'; }

  // ------------------------------------------------------------------ a live GlassBar
  var LAYOUTS = {
    win11: { name: 'Windows 11', start: ['music'], mid: ['start', 'apps'], end: ['tray', 'clock', 'bell'] },
    win10: { name: 'Windows 10', start: ['start', 'apps'], mid: [], end: ['music', 'tray', 'clock', 'bell'] },
    macos: { name: 'macOS', top: true, start: ['start'], mid: [], end: ['tray', 'clock', 'bell'], dock: ['apps'] },
    gnome: { name: 'GNOME', top: true, start: ['start'], mid: ['clock'], end: ['tray', 'bell'], dock: ['apps'] },
    mine: { name: tr('mine'), top: true, start: ['music'], mid: ['clock'], end: ['tray', 'bell'], dock: ['start', 'apps'] }
  };

  function Bar(desk, opts) {
    opts = opts || {};
    var bar = $('[data-bar]', desk);
    bar.innerHTML = '<div class="zone z-start"></div><div class="zone z-mid"></div><div class="zone z-end"></div>';
    var dock = el('<div class="gb dock" hidden><div class="zone z-mid"></div></div>');
    desk.appendChild(dock);
    var pills = {};
    function pill(key, html) { var p = el('<div class="pill" data-k="' + key + '">' + html + '</div>'); pills[key] = p; return p; }

    pill('start', '<button type="button" class="ib" aria-label="Start">' + svg('start') + '</button>');
    var apps = pill('apps', '');
    APPS.slice(0, opts.apps || 6).forEach(function (a) {
      var b = el('<button type="button" class="ib' + (a.run ? ' run' : '') + '" aria-label="' + a.name + '">' + appIcon(a) + '</button>');
      b.addEventListener('click', function (e) {
        b.classList.add('run'); b.classList.toggle('open');
        if (!reduced) b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 650, easing: 'ease-out' });
        e.stopPropagation();
      });
      apps.appendChild(b);
    });
    pill('music', '<span class="app-ic" style="background:' + APPS[2].c + ';margin:0 4px">' + svg('music') + '</span><button type="button" class="ib" aria-label="' + tr('pause') + '">' + svg('pause') + '</button>');
    var mb = $('button', pills.music), playing = true;
    mb.addEventListener('click', function (e) { e.stopPropagation(); playing = !playing; mb.innerHTML = svg(playing ? 'pause' : 'play'); });
    pill('tray', '<button type="button" class="ib" aria-label="' + tr('network') + '">' + svg('net') + '</button><button type="button" class="ib" data-vol aria-label="Volume">' + svg('vol') + '</button>');
    pill('clock', '<button type="button" class="clock" aria-label="' + tr('datetime') + '"><b class="t"></b><span class="d"></span></button>');
    pill('bell', '<button type="button" class="ib" aria-label="' + tr('notifications') + '">' + svg('bell') + '</button>');
    tick();

    var current = null;
    function set(name, animate) {
      var L = LAYOUTS[name];
      current = name;
      var first = {};
      if (animate && !reduced) Object.keys(pills).forEach(function (k) { if (pills[k].isConnected) first[k] = pills[k].getBoundingClientRect(); });
      Object.keys(pills).forEach(function (k) { pills[k].remove(); });
      bar.classList.toggle('top', !!L.top);
      ['start', 'mid', 'end'].forEach(function (z) { L[z].forEach(function (k) { $('.z-' + z, bar).appendChild(pills[k]); }); });
      dock.hidden = !L.dock;
      (L.dock || []).forEach(function (k) { $('.zone', dock).appendChild(pills[k]); });
      var i = 0;
      Object.keys(pills).forEach(function (k) {
        var p = pills[k];
        if (!p.isConnected) return;
        p.classList.remove('enter');
        if (reduced) return;
        var f = first[k];
        if (!animate || !f) {
          p.style.animationDelay = (i++ * 70) + 'ms';
          void p.offsetWidth; p.classList.add('enter');
          return;
        }
        // FLIP: from where it was to where it is now, through the glass
        var l = p.getBoundingClientRect();
        p.animate([
          { transform: 'translate(' + (f.left - l.left) + 'px,' + (f.top - l.top) + 'px) scale(' + (f.width / l.width) + ',' + (f.height / l.height) + ')', transformOrigin: '0 0' },
          { transform: 'none', transformOrigin: '0 0' }
        ], { duration: 750, easing: EASE });
      });
      if (opts.onLayout) opts.onLayout(L);
    }
    return { set: set, pills: pills, get layout() { return current; } };
  }

  // every clock shows the visitor's real time
  function tick() {
    var now = new Date();
    var t = now.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' });
    var d = now.toLocaleDateString(LOC, { day: '2-digit', month: '2-digit', year: 'numeric' });
    $$('.clock').forEach(function (c) { $('.t', c).textContent = t; $('.d', c).textContent = d; });
    var tc = $('#topclock'); if (tc) tc.textContent = t;
  }
  setInterval(tick, 10000);

  // ------------------------------------------------------------------ shared: Start and volume content
  function buildStart(box, search) {
    var tiles = [];
    APPS.forEach(function (a) {
      var t = el('<button type="button" class="tile">' + appIcon(a) + '<span>' + a.name + '</span></button>');
      t.dataset.name = a.name.toLowerCase();
      box.appendChild(t); tiles.push(t);
    });
    function filter() {
      var q = search.value.trim().toLowerCase();
      tiles.forEach(function (t) { t.classList.toggle('dim', !!q && t.dataset.name.indexOf(q) < 0); });
    }
    search.addEventListener('input', filter);
    return filter;
  }
  function buildVolume(box) {
    var rows = [
      { name: tr('v_master'), icon: { id: 'vol', c: 'linear-gradient(140deg,#ffffff55,#ffffff22)' }, v: 70, master: true },
      { name: tr('a_music'), icon: APPS[2], v: 85 },
      { name: tr('v_game'), icon: APPS[6], v: 60 },
      { name: tr('a_chat'), icon: APPS[3], v: 45 }
    ];
    rows.forEach(function (r) {
      var row = el('<div class="vrow">' + appIcon(r.icon) + '<div class="vtrack"><div class="vbar"><i class="lvl"></i><i class="val"></i></div><span class="vknob"></span><input type="range" min="0" max="100" aria-label="' + tr('volume') + ' ' + r.name + '"></div><output></output></div>');
      var inp = $('input', row), val = $('.val', row), knob = $('.vknob', row), out = $('output', row);
      r.lvl = $('.lvl', row);
      inp.value = r.v;
      function show() { r.v = +inp.value; val.style.width = r.v + '%'; knob.style.left = r.v + '%'; out.textContent = r.v; }
      inp.addEventListener('input', show); show();
      box.appendChild(row);
    });
    // the level "lights up" while things play, like in the app
    return function () {
      var top = 0;
      rows.forEach(function (r) {
        if (r.master) return;
        var l = r.v * (0.35 + Math.random() * 0.65);
        top = Math.max(top, l);
        r.lvl.style.width = l + '%';
      });
      rows[0].lvl.style.width = Math.min(rows[0].v, top * rows[0].v / 100 * 1.3) + '%';
    };
  }

  // ------------------------------------------------------------------ HERO
  var desk = $('#desk');
  var hero = Bar(desk);
  hero.set('win11', false);

  // Start / volume pop out of the hero bar
  var pop = el('<div class="glass popup" hidden></div>');
  desk.appendChild(pop);
  var popKind = null, popTick = null;
  function closePop() { pop.hidden = true; popKind = null; clearInterval(popTick); }
  function openPop(kind, anchor) {
    if (popKind === kind) { closePop(); return; }
    closePop();
    pop.innerHTML = '';
    if (kind === 'start') {
      var s = el('<div class="search">' + '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></svg><input type="text" placeholder="' + tr('search_app') + '" aria-label="' + tr('search') + '"></div>');
      var tiles = el('<div class="tiles"></div>');
      pop.appendChild(s); pop.appendChild(tiles);
      buildStart(tiles, $('input', s));
      $$('.tile', tiles).forEach(function (t) { t.addEventListener('click', closePop); });
    } else {
      pop.appendChild(el('<div class="card-head">' + tr('volume') + '</div>'));
      popTick = setInterval(buildVolume(pop), 130);
    }
    pop.hidden = false;
    popKind = kind;
    var d = desk.getBoundingClientRect(), a = anchor.getBoundingClientRect(), c = pop.getBoundingClientRect();
    pop.style.left = Math.max(10, Math.min(a.left + a.width / 2 - d.left - c.width / 2, d.width - c.width - 10)) + 'px';
    var b = anchor.closest('.gb').getBoundingClientRect();
    if (b.top - d.top < d.height / 2) { pop.style.top = (b.bottom - d.top + 10) + 'px'; pop.style.bottom = ''; }
    else { pop.style.bottom = (d.bottom - b.top + 10) + 'px'; pop.style.top = ''; }
    pop.animate([{ opacity: 0, transform: 'translateY(16px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE });
    if (kind === 'start' && window.matchMedia('(pointer: fine)').matches) $('input', pop).focus({ preventScroll: true });
  }
  $('button', hero.pills.start).addEventListener('click', function (e) { e.stopPropagation(); stopAuto(); openPop('start', this); });
  $('[data-vol]', hero.pills.tray).addEventListener('click', function (e) { e.stopPropagation(); stopAuto(); openPop('vol', this); });
  desk.addEventListener('click', function (e) { if (popKind && !pop.contains(e.target)) closePop(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePop(); desk.classList.remove('full'); } });

  // the window to drag under the glass
  var win = $('#win'), grip = $('#win-bar'), drag = null;
  grip.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button') || desk.classList.contains('maxed')) return;
    stopAuto();
    var w = win.getBoundingClientRect();
    drag = { dx: e.clientX - w.left, dy: e.clientY - w.top };
    grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var d = desk.getBoundingClientRect(), w = win.getBoundingClientRect();
    win.style.left = Math.max(-w.width * .6, Math.min(e.clientX - d.left - drag.dx, d.width - w.width * .4)) + 'px';
    win.style.top = Math.max(0, Math.min(e.clientY - d.top - drag.dy, d.height - 38)) + 'px';
  });
  grip.addEventListener('pointerup', function () { drag = null; });
  $$('.win-btns button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation(); stopAuto(); closePop();
      if (b.dataset.act === 'max') desk.classList.toggle('maxed'); else desk.classList.add('full');
    });
  });
  $('#full-exit').addEventListener('click', function (e) { e.stopPropagation(); desk.classList.remove('full'); });

  function press(key, v) {
    $$('#tweak [data-key="' + key + '"] button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === v ? 'true' : 'false'); });
  }
  function apply(key, v) {
    if (key === 'layout') { closePop(); hero.set(v, true); press('layout', v); }
    else if (key === 'style') { desk.dataset.style = v; press('style', v); }
    else if (key === 'wall') { desk.dataset.wall = v; $$('#tweak .walls button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.wall === v ? 'true' : 'false'); }); }
  }
  $$('#tweak .seg').forEach(function (seg) {
    seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; stopAuto(); apply(seg.dataset.key, b.dataset.v); });
  });
  $$('#tweak .walls button').forEach(function (b) { b.addEventListener('click', function () { stopAuto(); apply('wall', b.dataset.wall); }); });

  // until the visitor touches it, the hero shows itself off
  var SHOW = [['layout', 'macos'], ['style', 'cristallo'], ['wall', 'tramonto'], ['layout', 'gnome'], ['style', 'liquido'], ['wall', 'oceano'],
              ['layout', 'win10'], ['style', 'smerigliato'], ['wall', 'lime'], ['layout', 'win11'], ['style', 'notte'], ['wall', 'aurora'], ['style', 'predefinito']];
  var step = 0, auto = null, autoOn = true;
  function stopAuto() { autoOn = false; clearInterval(auto); auto = null; var h = $('#auto-hint'); if (h) h.style.opacity = 0; }
  if (!reduced) whileVisible(desk, function () {
    if (!autoOn || auto) return;
    auto = setInterval(function () { var s = SHOW[step++ % SHOW.length]; apply(s[0], s[1]); }, 2600);
  }, function () { clearInterval(auto); auto = null; });
  desk.addEventListener('pointerdown', stopAuto);

  // ------------------------------------------------------------------ STYLES
  var STYLES = [['predefinito', 'aurora'], ['cristallo', 'tramonto'], ['smerigliato', 'oceano'], ['notte', 'lime'],
                ['aurora', 'oceano'], ['rose', 'aurora'], ['liquido', 'tramonto'], ['invisibile', 'lime']]
    .map(function (s) { return [s[0], tr('st_' + s[0]), s[1]]; });
  var grid = $('#styles');
  STYLES.forEach(function (s) {
    var t = el('<button type="button" class="stile" aria-label="' + I.f('try_style', s[1]) + '"><span class="stile-name">' + s[1] + '</span>' +
      '<div class="desk" data-style="' + s[0] + '" data-wall="' + s[2] + '"><div class="wall"><i></i><i></i><i></i><i></i></div><div class="gb"><div class="pill"></div></div></div></button>');
    var p = $('.pill', t);
    p.innerHTML = '<span class="ib">' + svg('start') + '</span>' + APPS.slice(0, 5).map(function (a) { return '<span class="ib' + (a.run ? ' run' : '') + '">' + appIcon(a) + '</span>'; }).join('');
    // a click puts the style on the big bar at the top
    t.addEventListener('click', function () { stopAuto(); desk.dataset.style = s[0]; press('style', s[0]); desk.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
    grid.appendChild(t);
  });

  // ------------------------------------------------------------------ LAYOUT MORPH
  var morph = $('#morph'), tag = $('#morph-tag');
  var mbar = Bar(morph, { onLayout: function (L) { tag.textContent = L.name; tag.animate([{ opacity: 0, transform: 'translate(-50%,-8px)' }, { opacity: 1, transform: 'translate(-50%,0)' }], { duration: 400, easing: EASE }); } });
  mbar.set('win11', false);
  var ORDER = ['macos', 'win10', 'gnome', 'mine', 'win11'], mi = 0, mt = null;
  if (!reduced) whileVisible(morph, function () {
    if (mt) return;
    mt = setInterval(function () { mbar.set(ORDER[mi++ % ORDER.length], true); }, 2400);
  }, function () { clearInterval(mt); mt = null; });

  // ------------------------------------------------------------------ CARDS: Start, volume, notifications
  var search = $('#start-search');
  var filter = buildStart($('#tiles'), search);
  var typing = true, WORDS = [5, 2, 6, 7].map(function (i) { return APPS[i].name.slice(0, 2).toLowerCase(); }), wi = 0, tt = null;
  function typeWord() {
    if (!typing) return;
    var w = WORDS[wi++ % WORDS.length], i = 0;
    var add = setInterval(function () {
      if (!typing) { clearInterval(add); return; }
      search.value = w.slice(0, ++i); filter();
      if (i >= w.length) {
        clearInterval(add);
        tt = setTimeout(function () { if (!typing) return; search.value = ''; filter(); tt = setTimeout(typeWord, 700); }, 1400);
      }
    }, 260);
  }
  search.addEventListener('focus', function () { typing = false; clearTimeout(tt); search.value = ''; filter(); });
  var cardsStage = $('#schede .stage');
  whileVisible(cardsStage, function () { if (typing && !tt && !reduced) typeWord(); });

  var volTick = buildVolume($('#vol-card')), vt = null;
  whileVisible(cardsStage, function () { if (!vt) vt = setInterval(volTick, 130); }, function () { clearInterval(vt); vt = null; });

  var NOTES = [
    { a: APPS[3], t: APPS[3].name, b: tr('no_chat') },
    { a: APPS[7], t: APPS[7].name, b: tr('no_mail') },
    { a: APPS[6], t: APPS[6].name, b: tr('no_game') },
    { a: APPS[0], t: APPS[0].name, b: tr('no_files') },
    { a: APPS[2], t: APPS[2].name, b: tr('no_music') }
  ];
  var notes = $('#notes'), ni = 0, nt = null;
  function addNote() {
    var n = NOTES[ni++ % NOTES.length];
    var e = el('<div class="note">' + appIcon(n.a) + '<div><b>' + n.t + '</b><span>' + n.b + '</span></div></div>');
    notes.insertBefore(e, notes.firstChild);
    while (notes.children.length > 4) notes.lastChild.remove();
  }
  whileVisible(cardsStage, function () { if (!nt) { addNote(); nt = setInterval(addNote, 2600); } }, function () { clearInterval(nt); nt = null; });
  $('#clear-notes').addEventListener('click', function () {
    clearInterval(nt); nt = null;
    $$('.note', notes).forEach(function (n, i) { n.style.animationDelay = (i * 60) + 'ms'; n.classList.add('out'); });
    setTimeout(function () { notes.innerHTML = ''; nt = setInterval(addNote, 2600); }, 2400);
  });

  // ------------------------------------------------------------------ WIDGETS
  var wbar = $('#wbar'), prog = $('#mprog'), mplay = $('#mplay'), mOn = true, pos = 0.18;
  mplay.innerHTML = svg('pause');
  mplay.addEventListener('click', function () { mOn = !mOn; mplay.innerHTML = svg(mOn ? 'pause' : 'play'); wbar.classList.toggle('paused', !mOn); });
  $$('.pill', wbar).forEach(function (p, i) { p.style.animationDelay = (i * 90) + 'ms'; p.classList.add('enter'); });
  var spark = $('#spark'), ctx = spark.getContext('2d'), cpu = [], cpuEl = $('#cpu');
  for (var k = 0; k < 40; k++) cpu.push(20 + Math.random() * 15);
  var timer = 300, ring = $('#tring'), tleft = $('#tleft');
  function widgets() {
    if (mOn) { pos = (pos + 0.004) % 1; prog.style.width = (pos * 100) + '%'; }
    var last = cpu[cpu.length - 1];
    cpu.push(Math.max(4, Math.min(96, last + (Math.random() - 0.48) * 14)));
    cpu.shift();
    cpuEl.textContent = Math.round(cpu[cpu.length - 1]) + '%';
    ctx.clearRect(0, 0, 120, 30);
    var grad = ctx.createLinearGradient(0, 0, 120, 0);
    grad.addColorStop(0, '#7bffea'); grad.addColorStop(1, '#ff7be0');
    ctx.beginPath();
    cpu.forEach(function (v, i) { var x = i * 120 / 39, y = 28 - v * 0.26; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.lineTo(120, 30); ctx.lineTo(0, 30); ctx.closePath();
    ctx.globalAlpha = .18; ctx.fillStyle = grad; ctx.fill(); ctx.globalAlpha = 1;
  }
  var wt = null, tsec = null;
  whileVisible(wbar, function () {
    if (wt) return;
    wt = setInterval(widgets, 250);
    tsec = setInterval(function () {
      timer = timer > 0 ? timer - 1 : 300;
      tleft.textContent = Math.floor(timer / 60) + ':' + ('0' + timer % 60).slice(-2);
      ring.style.setProperty('--p', (timer / 3) + '%');
    }, 1000);
  }, function () { clearInterval(wt); clearInterval(tsec); wt = tsec = null; });

  // ------------------------------------------------------------------ FULL SCREEN GAME
  var game = $('#game'), gbar = Bar(game), cv = $('#gamecv'), g = cv.getContext('2d'), gt = 0, gRun = false;
  gbar.set('win11', false);
  function drawGame() {
    if (!gRun) return;
    var w = cv.width = cv.clientWidth * (window.devicePixelRatio || 1), h = cv.height = cv.clientHeight * (window.devicePixelRatio || 1);
    gt += 0.016;
    var sky = g.createLinearGradient(0, 0, 0, h * 0.6);
    sky.addColorStop(0, '#12002e'); sky.addColorStop(1, '#ff3fa4');
    g.fillStyle = sky; g.fillRect(0, 0, w, h * 0.6);
    g.save(); g.beginPath(); g.arc(w / 2, h * 0.5, h * 0.18, Math.PI, 0); g.clip();
    var sun = g.createLinearGradient(0, h * 0.32, 0, h * 0.5); sun.addColorStop(0, '#ffe45c'); sun.addColorStop(1, '#ff7a3d');
    g.fillStyle = sun; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ff3fa4'; for (var s = 0; s < 6; s++) g.fillRect(0, h * (0.4 + s * 0.017), w, h * (0.003 + s * 0.0015));
    g.restore();
    g.fillStyle = '#16002f'; g.fillRect(0, h * 0.6, w, h * 0.4);
    g.strokeStyle = '#3df0ff'; g.lineWidth = 2 * (window.devicePixelRatio || 1); g.shadowColor = '#3df0ff'; g.shadowBlur = 12;
    for (var i = 0; i < 12; i++) {
      var z = ((i + gt * 2) % 12) / 12, y = h * 0.6 + Math.pow(z, 2.2) * h * 0.4;
      g.globalAlpha = z; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
    }
    g.globalAlpha = 1;
    for (var j = -10; j <= 10; j++) { g.beginPath(); g.moveTo(w / 2 + j * w * 0.02, h * 0.6); g.lineTo(w / 2 + j * w * 0.16, h); g.stroke(); }
    g.shadowBlur = 0;
    requestAnimationFrame(drawGame);
  }
  whileVisible(game, function () { if (!gRun) { gRun = true; requestAnimationFrame(drawGame); } }, function () { gRun = false; });
  var gameBtn = $('#gamebtn');
  gameBtn.addEventListener('click', function (e) { e.stopPropagation(); game.classList.add('full'); });
  game.addEventListener('click', function (e) { if (game.classList.contains('full')) game.classList.remove('full'); });

  // ------------------------------------------------------------------ reveal on scroll
  if ('IntersectionObserver' in window && !calm) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    $$('.sec > *').forEach(function (n) { n.classList.add('reveal'); io.observe(n); });
  }

  // ------------------------------------------------------------------ which Windows is this?
  function mark(which) {
    var card = $('#dl-' + which);
    card.classList.add('mine');
    $('.badge', card).hidden = false;
    card.parentNode.insertBefore(card, card.parentNode.firstElementChild);
    var h = $('#hero-dl'); h.href = card.href;
    $('span', h).textContent = I.f('dl_for', which);
    $('#os-line').textContent = I.f('os_this', which);
  }
  var ua = navigator.userAgent || '';
  if (!/Windows NT/.test(ua)) {
    if (/Mac|iPhone|iPad|Android|Linux/.test(ua)) $('#os-line').textContent = tr('os_other');
  } else if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['platformVersion']).then(function (v) {
      var major = parseInt(String(v.platformVersion || '0').split('.')[0], 10);
      if (major >= 13) mark('11'); else if (major > 0) mark('10');
    }).catch(function () {});
  }

  // ------------------------------------------------------------------ releases from GitHub
  function day(s) { return new Date(s).toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric' }); }
  fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=3', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      list = list.filter(function (r) { return !r.draft && !r.prerelease; });
      if (!list.length) return;
      var ver = list[0].tag_name.replace(/^v/i, '');
      $('#rel-ver').textContent = ver;
      $('#hero-meta').textContent = I.f('version', ver) + ' · Windows 10 · Windows 11';
      (list[0].assets || []).forEach(function (a) {
        $$('.meta[data-asset="' + a.name + '"]').forEach(function (m) { m.textContent = a.name + ' · ' + Math.round(a.size / 1048576) + ' MB'; });
      });
      var news = $('#news');
      list.slice(0, 2).forEach(function (r) {
        var box = document.createElement('div'); box.className = 'glass';
        var b = document.createElement('b'); b.textContent = (r.name || r.tag_name) + ' · ' + day(r.published_at);
        box.appendChild(b);
        var ul = document.createElement('ul');
        (r.body || '').split(/\r?\n/).forEach(function (line) {
          var m = line.match(/^\s*[-*]\s+(.*)$/);
          if (!m) return;
          var li = document.createElement('li'); li.textContent = m[1].replace(/\*\*|`/g, '').trim(); ul.appendChild(li);
        });
        if (ul.children.length) box.appendChild(ul);
        news.appendChild(box);
      });
    })
    .catch(function () {});
})();
