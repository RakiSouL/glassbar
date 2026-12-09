// GlassBar site: the bar demo, the download for this PC's Windows and the release notes from GitHub.
(function () {
  'use strict';
  var REPO = 'RakiSouL/glassbar';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // ------------------------------------------------------------------ icons
  var P = {
    start: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    files: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    web: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>',
    music: '<path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
    chat: '<path d="M5 6h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 17h-8l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 6z"/>',
    code: '<path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4M13 6.5l-2 11"/>',
    photo: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m4.5 17 5-5.5 4 4 2.5-2.5 3.5 4"/><circle cx="15.5" cy="9" r="1.4"/>',
    game: '<path d="M7 9h10a4 4 0 0 1 4 4.5l-.4 2.4a2 2 0 0 1-3.5.9L15.5 15h-7l-1.6 1.8a2 2 0 0 1-3.5-.9L3 13.5A4 4 0 0 1 7 9z"/><path d="M8 11.5v3M6.5 13h3"/>',
    mail: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="m4 7 8 6 8-6"/>',
    calc: '<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 7.5h6M9 12h.01M12 12h.01M15 12h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6"/>',
    net: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
    vol: '<path d="M4.5 9.5h3L12 6v12l-4.5-3.5h-3z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 7a7 7 0 0 1 0 10"/>',
    mute: '<path d="M4.5 9.5h3L12 6v12l-4.5-3.5h-3z"/><path d="m16 10 4 4M20 10l-4 4"/>',
    bell: '<path d="M7 16V11a5 5 0 0 1 10 0v5l1.5 2h-13z"/><path d="M10.5 20.5a1.6 1.6 0 0 0 3 0"/>',
    play: '<path d="M9 7v10l8-5z"/>',
    pause: '<path d="M9 7v10M15 7v10"/>'
  };
  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + P[name] + '</svg>'; }

  var APPS = [
    { id: 'files', name: 'File', color: '#d99a2b', run: true },
    { id: 'web', name: 'Browser', color: '#3577e8', run: true },
    { id: 'music', name: 'Musica', color: '#e0475a' },
    { id: 'chat', name: 'Chat', color: '#5b5fe0', run: true },
    { id: 'code', name: 'Editor', color: '#1f9b6a' },
    { id: 'photo', name: 'Foto', color: '#d25b9e' }
  ];
  var MORE = [
    { id: 'game', name: 'Giochi', color: '#7a54d8' },
    { id: 'mail', name: 'Posta', color: '#2f8fd0' },
    { id: 'calc', name: 'Calcolatrice', color: '#5c6474' },
    { id: 'gear', name: 'Impostazioni', color: '#4d5566' }
  ];

  // ------------------------------------------------------------------ the bar
  var desk = $('#desk');
  if (!desk) return;
  var bar = $('#bar'), dock = $('#dock');
  var playing = true;

  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function pill() { return el('<div class="pill"></div>'); }

  function iconButton(name, label, cls) {
    var b = el('<button type="button" class="ib ' + (cls || '') + '" title="' + label + '" aria-label="' + label + '">' + svg(name) + '</button>');
    return b;
  }
  function appButton(a) {
    var b = el('<button type="button" class="ib' + (a.run ? ' run' : '') + '" title="' + a.name + '" aria-label="' + a.name + '"><span class="app-ic" style="background:' + a.color + '">' + svg(a.id) + '</span></button>');
    b.addEventListener('click', function () { b.classList.add('run'); b.classList.toggle('open'); });
    return b;
  }
  function startPill() {
    var p = pill();
    var b = iconButton('start', 'Start');
    b.addEventListener('click', function (e) { e.stopPropagation(); toggleCard('start-card', b); });
    p.appendChild(b);
    return p;
  }
  function appsPill(withStart) {
    var p = pill();
    if (withStart) {
      var s = iconButton('start', 'Start');
      s.addEventListener('click', function (e) { e.stopPropagation(); toggleCard('start-card', s); });
      p.appendChild(s);
    }
    APPS.forEach(function (a) { p.appendChild(appButton(a)); });
    return p;
  }
  function trayPill() {
    var p = pill();
    p.appendChild(iconButton('net', 'Rete: connesso'));
    var v = iconButton('vol', 'Volume');
    v.id = 'vol-btn';
    v.addEventListener('click', function (e) { e.stopPropagation(); toggleCard('vol-card', v); });
    p.appendChild(v);
    return p;
  }
  function clockPill() {
    var p = pill();
    var c = el('<button type="button" class="clock" aria-label="Data e ora"><b class="t"></b><span class="d"></span></button>');
    p.appendChild(c);
    return p;
  }
  function bellPill() {
    var p = pill();
    p.appendChild(iconButton('bell', 'Notifiche'));
    return p;
  }
  function musicPill() {
    var p = pill();
    var b = iconButton(playing ? 'pause' : 'play', playing ? 'Pausa' : 'Riproduci');
    b.addEventListener('click', function () {
      playing = !playing;
      b.innerHTML = svg(playing ? 'pause' : 'play');
      b.title = playing ? 'Pausa' : 'Riproduci';
    });
    p.appendChild(el('<span class="app-ic" style="background:#e0475a;margin:0 6px 0 4px">' + svg('music') + '</span>'));
    p.appendChild(b);
    return p;
  }

  var LAYOUTS = {
    win11: { start: [musicPill], mid: [function () { return appsPill(true); }], end: [trayPill, clockPill, bellPill] },
    win10: { start: [startPill, function () { return appsPill(false); }], mid: [], end: [musicPill, trayPill, clockPill, bellPill] },
    macos: { start: [startPill], mid: [], end: [trayPill, clockPill, bellPill], dock: true },
    gnome: { start: [startPill], mid: [clockPill], end: [trayPill, bellPill], dock: true }
  };

  function build() {
    var l = LAYOUTS[desk.dataset.layout] || LAYOUTS.win11;
    ['start', 'mid', 'end'].forEach(function (z) {
      var zone = $('.z-' + z, bar);
      zone.innerHTML = '';
      l[z].forEach(function (make, i) {
        var p = make();
        p.style.animationDelay = (i * 60 + (z === 'mid' ? 40 : z === 'end' ? 80 : 0)) + 'ms';
        zone.appendChild(p);
      });
    });
    var dz = $('.z-mid', dock);
    dz.innerHTML = '';
    if (l.dock) {
      var p = pill();
      APPS.concat(MORE.slice(0, 2)).forEach(function (a) { p.appendChild(appButton(a)); });
      dz.appendChild(p);
    }
    tick();
    closeCards();
  }

  // the demo clock shows the visitor's real time
  function tick() {
    var now = new Date();
    var t = now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    var d = now.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
    $$('.clock', desk).forEach(function (c) { $('.t', c).textContent = t; $('.d', c).textContent = d; });
  }
  setInterval(tick, 15000);

  // ------------------------------------------------------------------ cards
  var tiles = $('#tiles');
  APPS.concat(MORE).slice(0, 8).forEach(function (a) {
    var t = el('<button type="button" class="tile" data-name="' + a.name.toLowerCase() + '"><span class="app-ic" style="background:' + a.color + '">' + svg(a.id) + '</span><span>' + a.name + '</span></button>');
    t.addEventListener('click', closeCards);
    tiles.appendChild(t);
  });
  var none = el('<p class="none" hidden>Nessun risultato. Nell\'app vera cerca anche impostazioni e comandi.</p>');
  tiles.appendChild(none);
  $('#start-search').addEventListener('input', function (e) {
    var q = e.target.value.trim().toLowerCase(), shown = 0;
    $$('.tile', tiles).forEach(function (t) {
      var ok = !q || t.dataset.name.indexOf(q) >= 0;
      t.hidden = !ok;
      if (ok) shown++;
    });
    none.hidden = shown > 0;
  });

  $$('.vol-row').forEach(function (row) {
    var r = $('input', row), o = $('output', row);
    r.addEventListener('input', function () {
      o.textContent = r.value;
      if (r.id === 'vol-main') {
        var b = $('#vol-btn');
        if (b) b.innerHTML = svg(+r.value === 0 ? 'mute' : 'vol');
      }
    });
  });

  var openCard = null;
  function closeCards() {
    $$('.card', desk).forEach(function (c) { c.hidden = true; });
    openCard = null;
  }
  function toggleCard(id, anchor) {
    var card = $('#' + id);
    if (openCard === card) { closeCards(); return; }
    closeCards();
    card.hidden = false;
    openCard = card;
    // next to the button that opened it, on the side of the screen away from the bar
    var d = desk.getBoundingClientRect(), a = anchor.getBoundingClientRect(), c = card.getBoundingClientRect();
    var left = a.left + a.width / 2 - d.left - c.width / 2;
    left = Math.max(10, Math.min(left, d.width - c.width - 10));
    card.style.left = left + 'px';
    var barRect = anchor.closest('.bar').getBoundingClientRect();
    var barOnTop = barRect.top - d.top < d.height / 2;
    if (barOnTop) { card.style.top = (barRect.bottom - d.top + 8) + 'px'; card.style.bottom = ''; }
    else { card.style.bottom = (d.bottom - barRect.top + 8) + 'px'; card.style.top = ''; }
    if (id === 'start-card') {
      var s = $('#start-search');
      s.value = '';
      s.dispatchEvent(new Event('input'));
      if (window.matchMedia('(pointer: fine)').matches) s.focus({ preventScroll: true });
    }
  }
  desk.addEventListener('click', function (e) {
    if (openCard && !openCard.contains(e.target)) closeCards();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCards(); desk.classList.remove('full'); }
  });

  // ------------------------------------------------------------------ test window
  var win = $('#win'), grip = $('#win-bar');
  var drag = null;
  grip.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button') || desk.classList.contains('maxed') || desk.classList.contains('full')) return;
    var w = win.getBoundingClientRect();
    drag = { dx: e.clientX - w.left, dy: e.clientY - w.top };
    grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var d = desk.getBoundingClientRect(), w = win.getBoundingClientRect();
    var x = Math.max(-w.width * .6, Math.min(e.clientX - d.left - drag.dx, d.width - w.width * .4));
    var y = Math.max(0, Math.min(e.clientY - d.top - drag.dy, d.height - 34));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
  });
  grip.addEventListener('pointerup', function () { drag = null; });
  grip.addEventListener('dblclick', function (e) { if (!e.target.closest('button')) desk.classList.toggle('maxed'); });
  $$('.win-btns button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      closeCards();
      if (b.dataset.act === 'max') desk.classList.toggle('maxed');
      else desk.classList.add('full');
    });
  });
  $('#full-exit').addEventListener('click', function (e) { e.stopPropagation(); desk.classList.remove('full'); });

  // ------------------------------------------------------------------ controls
  $$('.controls .seg').forEach(function (seg) {
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var key = seg.dataset.key;
      desk.dataset[key] = b.dataset.v;
      if (key === 'layout') {
        // the presets put the bar where the real ones have it
        var edge = (b.dataset.v === 'macos' || b.dataset.v === 'gnome') ? 'top' : 'bottom';
        desk.dataset.edge = edge;
        $$('[data-key="edge"] button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.v === edge ? 'true' : 'false'); });
      }
      if (key !== 'style') build(); else closeCards();
    });
  });
  $$('#swatches button').forEach(function (b) {
    b.style.setProperty('--c', b.dataset.tint);
    b.addEventListener('click', function () {
      $$('#swatches button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      desk.style.setProperty('--tint', b.dataset.tint);
    });
  });
  // "Notte" has its own dark glass: a colour picked later wins
  $('[data-key="style"]').addEventListener('click', function () { desk.style.removeProperty('--tint'); $$('#swatches button').forEach(function (x, i) { x.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); }); });

  build();

  // ------------------------------------------------------------------ screenshots
  var SHOTS = [
    ['img/aspetto.png', 'Impostazioni di GlassBar, pagina Aspetto: stili del vetro e colori', 'Aspetto: lo stile del vetro, il colore, la sfocatura e le animazioni, con l\'anteprima in alto.'],
    ['img/disposizione.png', 'Impostazioni di GlassBar, pagina Disposizione: modelli e posizione di ogni parte', 'Disposizione: parti da un modello, poi sposta ogni parte sulla barra o nel dock. L\'occhio la nasconde.'],
    ['img/notifiche.png', 'La scheda delle notifiche di GlassBar con le azioni rapide', 'Notifiche: raggruppate per app, con le azioni rapide sotto. (Messaggi di esempio.)']
  ];
  var shot = $('#shot'), cap = $('#shot-cap');
  $$('.shots-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.shots-tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      var s = SHOTS[+b.dataset.shot];
      shot.style.opacity = 0;
      setTimeout(function () {
        shot.onload = function () { shot.style.opacity = 1; };
        shot.src = s[0]; shot.alt = s[1]; cap.textContent = s[2];
        if (shot.complete) shot.style.opacity = 1;
      }, 150);
    });
  });

  // ------------------------------------------------------------------ which Windows is this?
  function mark(which) {
    var card = $('#dl-' + which);
    if (!card) return;
    card.classList.add('mine');
    $('.dl-badge', card).hidden = false;
    card.parentNode.insertBefore(card, card.parentNode.firstElementChild);
    var hero = $('#hero-dl');
    hero.href = card.href;
    $('span', hero).textContent = 'Scarica per Windows ' + which;
    $('#os-line').textContent = 'Questo PC ha Windows ' + which + ': il file giusto è il primo. Un solo file, niente installazione.';
  }
  var ua = navigator.userAgent || '';
  if (!/Windows NT/.test(ua)) {
    if (/Mac|iPhone|iPad|Android|Linux/.test(ua))
      $('#os-line').textContent = 'GlassBar funziona su Windows 10 e Windows 11: apri questa pagina dal PC per scaricarla.';
  } else if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    // Windows 11 says platform version 13 or more; Windows 10 says 1 to 10
    navigator.userAgentData.getHighEntropyValues(['platformVersion']).then(function (v) {
      var major = parseInt(String(v.platformVersion || '0').split('.')[0], 10);
      if (major >= 13) mark('11'); else if (major > 0) mark('10');
    }).catch(function () {});
  }

  // ------------------------------------------------------------------ releases from GitHub
  function mb(n) { return Math.round(n / 1048576) + ' MB'; }
  function day(s) { return new Date(s).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function clean(s) { return s.replace(/\*\*|__|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim(); }

  fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=5', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (list) {
      list = list.filter(function (r) { return !r.draft && !r.prerelease; });
      if (!list.length) return;
      var last = list[0], ver = last.tag_name.replace(/^v/i, '');
      $('#rel-ver').textContent = ver;
      $('#rel-date').textContent = ', ' + day(last.published_at);
      $('#hero-meta').textContent = 'Versione ' + ver + ' · Gratis · Windows 10 e Windows 11 · 64 bit';
      (last.assets || []).forEach(function (a) {
        $$('.dl-size[data-asset="' + a.name + '"]').forEach(function (s) { s.textContent = mb(a.size); });
      });

      var box = $('#changes-list');
      box.innerHTML = '';
      list.slice(0, 4).forEach(function (r) {
        var div = document.createElement('div');
        div.className = 'rel';
        var head = document.createElement('div');
        head.className = 'rel-head';
        var b = document.createElement('b'); b.textContent = r.name || r.tag_name;
        var d = document.createElement('span'); d.textContent = day(r.published_at);
        head.appendChild(b); head.appendChild(d);
        div.appendChild(head);
        var ul = document.createElement('ul');
        (r.body || '').split(/\r?\n/).forEach(function (line) {
          var m = line.match(/^\s*[-*]\s+(.*)$/);
          if (!m) return;
          var li = document.createElement('li'); li.textContent = clean(m[1]);
          ul.appendChild(li);
        });
        if (ul.children.length) div.appendChild(ul);
        box.appendChild(div);
      });
    })
    .catch(function () { /* offline or rate limited: the static text stays */ });
})();
