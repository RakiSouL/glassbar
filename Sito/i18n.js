// GlassBar site: English first, then Italiano, Español, Deutsch, Français.
// The page is written in English; this swaps the texts marked data-i18n* for the visitor's language
// (their choice from the globe menu, else the browser's language, else English).
(function () {
  'use strict';
  var LANGS = [['en', 'English'], ['it', 'Italiano'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français']];
  var KEYS = '<kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>Shift</kbd> <kbd>G</kbd>';
  var D = {
    en: {
      title: 'GlassBar: the glass taskbar for Windows 10 and Windows 11',
      desc: 'GlassBar replaces the Windows taskbar with a glass bar: styles, layouts like macOS or GNOME, Start, per-app volume, notifications and widgets. Free, updates itself.',
      sections: 'Sections', language: 'Language',
      n_styles: 'Styles', n_layouts: 'Layouts', n_cards: 'Cards', n_games: 'Games', n_dl: 'Download', dl_short: 'Download',
      lead: 'Replaces the Windows 10 and 11 taskbar with a transparent, customizable bar. Free.',
      hero_dl: 'Download GlassBar', dl_for: 'Download for Windows {0}',
      win_title: 'Test window', maximize: 'Maximize', fullscreen: 'Full screen', full_note: 'In full screen the bar hides', exit: 'Exit',
      style: 'Style', layout: 'Layout', background: 'Background',
      st_predefinito: 'Default', st_cristallo: 'Crystal', st_smerigliato: 'Frosted', st_liquido: 'Liquid', st_notte: 'Night', st_aurora: 'Aurora', st_rose: 'Rosé', st_invisibile: 'Invisible',
      w_aurora: 'Aurora', w_tramonto: 'Sunset', w_oceano: 'Ocean', w_lime: 'Lime',
      hint: 'Click Start or the volume on the bar to open them.',
      h_styles: 'Styles', try_style: 'Try the {0} style',
      h_layout: 'Layout', sub_layout: 'Like Windows 11, Windows 10, macOS, GNOME or however you like.', mine: 'Yours',
      h_cards: 'Start, volume and notifications', search: 'Search', search_app: 'Search for an app', volume: 'Volume', notifications: 'Notifications', clear_all: 'Clear all',
      h_widgets: 'Widgets', music: 'Music', pause: 'Pause', network: 'Network', datetime: 'Date and time',
      sub_full: 'In games, on YouTube and in movies the bar hides. ' + KEYS + ' pauses it.', click_exit: 'Click to exit',
      h_shots: 'Screenshots', alt_a: 'GlassBar settings, Appearance page', alt_b: 'GlassBar settings, Layout page', alt_c: 'GlassBar notification center',
      os_choose: 'Pick the version for your Windows.', os_this: 'This PC runs Windows {0}.', os_other: 'For Windows 10 and 11: open this page on your PC to download it.',
      your_pc: 'Your PC', latest: 'latest version', version: 'Version {0}', autoupd: 'Updates itself', restore: 'Closing it brings back the Windows taskbar',
      smart_q: 'Windows says “Windows protected your PC”?', smart_a: 'The file has no paid signature: click <b>More info</b>, then <b>Run anyway</b>.',
      releases: 'Releases on GitHub',
      a_files: 'Files', a_web: 'Browser', a_music: 'Music', a_chat: 'Chat', a_code: 'Editor', a_photo: 'Photos', a_game: 'Games', a_mail: 'Mail', a_gear: 'Settings',
      v_master: 'Master', v_game: 'Game',
      no_chat: 'Game tonight at 9?', no_mail: 'Your delivery arrives tomorrow', no_game: 'Download complete', no_files: 'Copy finished: 12 photos', no_music: 'New song in your playlist'
    },
    it: {
      title: 'GlassBar: la taskbar di vetro per Windows 10 e Windows 11',
      desc: 'GlassBar sostituisce la taskbar di Windows con una barra di vetro: stili, disposizioni come macOS o GNOME, Start, volume per app, notifiche e widget. Gratis, si aggiorna da sola.',
      sections: 'Sezioni', language: 'Lingua',
      n_styles: 'Stili', n_layouts: 'Modelli', n_cards: 'Schede', n_games: 'Giochi', n_dl: 'Download', dl_short: 'Scarica',
      lead: 'Sostituisce la taskbar di Windows 10 e 11 con una barra trasparente e personalizzabile. Gratis.',
      hero_dl: 'Scarica GlassBar', dl_for: 'Scarica per Windows {0}',
      win_title: 'Finestra di prova', maximize: 'Ingrandisci', fullscreen: 'Schermo intero', full_note: 'A schermo intero la barra si nasconde', exit: 'Esci',
      style: 'Stile', layout: 'Modello', background: 'Sfondo',
      st_predefinito: 'Predefinito', st_cristallo: 'Cristallo', st_smerigliato: 'Smerigliato', st_liquido: 'Liquido', st_notte: 'Notte', st_aurora: 'Aurora', st_rose: 'Rosé', st_invisibile: 'Invisibile',
      w_aurora: 'Aurora', w_tramonto: 'Tramonto', w_oceano: 'Oceano', w_lime: 'Lime',
      hint: 'Clicca Start o il volume sulla barra per aprirli.',
      h_styles: 'Stili', try_style: 'Prova lo stile {0}',
      h_layout: 'Disposizione', sub_layout: 'Come Windows 11, Windows 10, macOS, GNOME o come preferisci.', mine: 'La tua',
      h_cards: 'Start, volume e notifiche', search: 'Cerca', search_app: 'Cerca un\'app', volume: 'Volume', notifications: 'Notifiche', clear_all: 'Cancella tutto',
      h_widgets: 'Widget', music: 'Musica', pause: 'Pausa', network: 'Rete', datetime: 'Data e ora',
      sub_full: 'Nei giochi, su YouTube e nei film la barra si nasconde. ' + KEYS + ' la mette in pausa.', click_exit: 'Clic per uscire',
      h_shots: 'Screenshot', alt_a: 'Impostazioni di GlassBar, pagina Aspetto', alt_b: 'Impostazioni di GlassBar, pagina Disposizione', alt_c: 'Centro notifiche di GlassBar',
      os_choose: 'Scegli la versione per il tuo Windows.', os_this: 'Questo PC ha Windows {0}.', os_other: 'Per Windows 10 e 11: apri questa pagina dal PC per scaricarla.',
      your_pc: 'Il tuo PC', latest: 'ultima versione', version: 'Versione {0}', autoupd: 'Si aggiorna da sola', restore: 'Chiudendola torna la taskbar di Windows',
      smart_q: 'Windows dice "Windows ha protetto il PC"?', smart_a: 'Il file non ha una firma a pagamento: clicca <b>Ulteriori informazioni</b>, poi <b>Esegui comunque</b>.',
      releases: 'Versioni su GitHub',
      a_files: 'File', a_web: 'Browser', a_music: 'Musica', a_chat: 'Chat', a_code: 'Editor', a_photo: 'Foto', a_game: 'Giochi', a_mail: 'Posta', a_gear: 'Impostazioni',
      v_master: 'Generale', v_game: 'Gioco',
      no_chat: 'Stasera partita alle 21?', no_mail: 'La tua consegna arriva domani', no_game: 'Download completato', no_files: 'Copia terminata: 12 foto', no_music: 'Nuovo brano nella tua playlist'
    },
    es: {
      title: 'GlassBar: la barra de tareas de cristal para Windows 10 y Windows 11',
      desc: 'GlassBar sustituye la barra de tareas de Windows por una barra de cristal: estilos, diseños como macOS o GNOME, Inicio, volumen por aplicación, notificaciones y widgets. Gratis, se actualiza sola.',
      sections: 'Secciones', language: 'Idioma',
      n_styles: 'Estilos', n_layouts: 'Diseños', n_cards: 'Paneles', n_games: 'Juegos', n_dl: 'Descargar', dl_short: 'Descargar',
      lead: 'Sustituye la barra de tareas de Windows 10 y 11 por una barra transparente y personalizable. Gratis.',
      hero_dl: 'Descargar GlassBar', dl_for: 'Descargar para Windows {0}',
      win_title: 'Ventana de prueba', maximize: 'Maximizar', fullscreen: 'Pantalla completa', full_note: 'En pantalla completa la barra se oculta', exit: 'Salir',
      style: 'Estilo', layout: 'Diseño', background: 'Fondo',
      st_predefinito: 'Predeterminado', st_cristallo: 'Cristal', st_smerigliato: 'Esmerilado', st_liquido: 'Líquido', st_notte: 'Noche', st_aurora: 'Aurora', st_rose: 'Rosé', st_invisibile: 'Invisible',
      w_aurora: 'Aurora', w_tramonto: 'Atardecer', w_oceano: 'Océano', w_lime: 'Lima',
      hint: 'Haz clic en Inicio o en el volumen de la barra para abrirlos.',
      h_styles: 'Estilos', try_style: 'Probar el estilo {0}',
      h_layout: 'Disposición', sub_layout: 'Como Windows 11, Windows 10, macOS, GNOME o como prefieras.', mine: 'La tuya',
      h_cards: 'Inicio, volumen y notificaciones', search: 'Buscar', search_app: 'Busca una aplicación', volume: 'Volumen', notifications: 'Notificaciones', clear_all: 'Borrar todo',
      h_widgets: 'Widgets', music: 'Música', pause: 'Pausa', network: 'Red', datetime: 'Fecha y hora',
      sub_full: 'En juegos, en YouTube y en películas la barra se oculta. ' + KEYS + ' la pone en pausa.', click_exit: 'Haz clic para salir',
      h_shots: 'Capturas', alt_a: 'Configuración de GlassBar, página Apariencia', alt_b: 'Configuración de GlassBar, página Disposición', alt_c: 'Centro de notificaciones de GlassBar',
      os_choose: 'Elige la versión para tu Windows.', os_this: 'Este PC tiene Windows {0}.', os_other: 'Para Windows 10 y 11: abre esta página en tu PC para descargarla.',
      your_pc: 'Tu PC', latest: 'última versión', version: 'Versión {0}', autoupd: 'Se actualiza sola', restore: 'Al cerrarla vuelve la barra de tareas de Windows',
      smart_q: '¿Windows dice «Windows protegió su PC»?', smart_a: 'El archivo no tiene una firma de pago: haz clic en <b>Más información</b> y luego en <b>Ejecutar de todas formas</b>.',
      releases: 'Versiones en GitHub',
      a_files: 'Archivos', a_web: 'Navegador', a_music: 'Música', a_chat: 'Chat', a_code: 'Editor', a_photo: 'Fotos', a_game: 'Juegos', a_mail: 'Correo', a_gear: 'Configuración',
      v_master: 'General', v_game: 'Juego',
      no_chat: '¿Partida esta noche a las 21?', no_mail: 'Tu pedido llega mañana', no_game: 'Descarga completada', no_files: 'Copia terminada: 12 fotos', no_music: 'Nueva canción en tu lista'
    },
    de: {
      title: 'GlassBar: die Glas-Taskleiste für Windows 10 und Windows 11',
      desc: 'GlassBar ersetzt die Windows-Taskleiste durch eine Glasleiste: Stile, Anordnungen wie macOS oder GNOME, Start, Lautstärke pro App, Benachrichtigungen und Widgets. Kostenlos, aktualisiert sich selbst.',
      sections: 'Bereiche', language: 'Sprache',
      n_styles: 'Stile', n_layouts: 'Layouts', n_cards: 'Karten', n_games: 'Spiele', n_dl: 'Download', dl_short: 'Download',
      lead: 'Ersetzt die Taskleiste von Windows 10 und 11 durch eine transparente, anpassbare Leiste. Kostenlos.',
      hero_dl: 'GlassBar herunterladen', dl_for: 'Für Windows {0} herunterladen',
      win_title: 'Testfenster', maximize: 'Maximieren', fullscreen: 'Vollbild', full_note: 'Im Vollbild verschwindet die Leiste', exit: 'Beenden',
      style: 'Stil', layout: 'Layout', background: 'Hintergrund',
      st_predefinito: 'Standard', st_cristallo: 'Kristall', st_smerigliato: 'Milchglas', st_liquido: 'Flüssig', st_notte: 'Nacht', st_aurora: 'Aurora', st_rose: 'Rosé', st_invisibile: 'Unsichtbar',
      w_aurora: 'Aurora', w_tramonto: 'Sonnenuntergang', w_oceano: 'Ozean', w_lime: 'Limette',
      hint: 'Klicke auf Start oder die Lautstärke in der Leiste, um sie zu öffnen.',
      h_styles: 'Stile', try_style: 'Stil {0} ausprobieren',
      h_layout: 'Anordnung', sub_layout: 'Wie Windows 11, Windows 10, macOS, GNOME oder ganz nach Wunsch.', mine: 'Deine',
      h_cards: 'Start, Lautstärke und Benachrichtigungen', search: 'Suchen', search_app: 'App suchen', volume: 'Lautstärke', notifications: 'Benachrichtigungen', clear_all: 'Alle löschen',
      h_widgets: 'Widgets', music: 'Musik', pause: 'Pause', network: 'Netzwerk', datetime: 'Datum und Uhrzeit',
      sub_full: 'In Spielen, auf YouTube und bei Filmen verschwindet die Leiste. ' + KEYS + ' pausiert sie.', click_exit: 'Zum Beenden klicken',
      h_shots: 'Screenshots', alt_a: 'GlassBar-Einstellungen, Seite Darstellung', alt_b: 'GlassBar-Einstellungen, Seite Anordnung', alt_c: 'GlassBar-Benachrichtigungscenter',
      os_choose: 'Wähle die Version für dein Windows.', os_this: 'Auf diesem PC läuft Windows {0}.', os_other: 'Für Windows 10 und 11: Öffne diese Seite am PC, um es herunterzuladen.',
      your_pc: 'Dein PC', latest: 'neueste Version', version: 'Version {0}', autoupd: 'Aktualisiert sich selbst', restore: 'Beim Schließen kommt die Windows-Taskleiste zurück',
      smart_q: 'Windows meldet „Der Computer wurde durch Windows geschützt“?', smart_a: 'Die Datei hat keine kostenpflichtige Signatur: Klicke auf <b>Weitere Informationen</b>, dann auf <b>Trotzdem ausführen</b>.',
      releases: 'Versionen auf GitHub',
      a_files: 'Dateien', a_web: 'Browser', a_music: 'Musik', a_chat: 'Chat', a_code: 'Editor', a_photo: 'Fotos', a_game: 'Spiele', a_mail: 'Mail', a_gear: 'Einstellungen',
      v_master: 'Gesamt', v_game: 'Spiel',
      no_chat: 'Heute Abend um 21 Uhr eine Runde?', no_mail: 'Deine Lieferung kommt morgen', no_game: 'Download abgeschlossen', no_files: 'Kopieren fertig: 12 Fotos', no_music: 'Neuer Song in deiner Playlist'
    },
    fr: {
      title: 'GlassBar : la barre des tâches en verre pour Windows 10 et Windows 11',
      desc: 'GlassBar remplace la barre des tâches de Windows par une barre en verre : styles, dispositions comme macOS ou GNOME, Démarrer, volume par application, notifications et widgets. Gratuit, se met à jour tout seul.',
      sections: 'Sections', language: 'Langue',
      n_styles: 'Styles', n_layouts: 'Dispositions', n_cards: 'Panneaux', n_games: 'Jeux', n_dl: 'Télécharger', dl_short: 'Télécharger',
      lead: 'Remplace la barre des tâches de Windows 10 et 11 par une barre transparente et personnalisable. Gratuit.',
      hero_dl: 'Télécharger GlassBar', dl_for: 'Télécharger pour Windows {0}',
      win_title: 'Fenêtre de test', maximize: 'Agrandir', fullscreen: 'Plein écran', full_note: 'En plein écran, la barre se cache', exit: 'Quitter',
      style: 'Style', layout: 'Disposition', background: 'Fond d\'écran',
      st_predefinito: 'Par défaut', st_cristallo: 'Cristal', st_smerigliato: 'Dépoli', st_liquido: 'Liquide', st_notte: 'Nuit', st_aurora: 'Aurora', st_rose: 'Rosé', st_invisibile: 'Invisible',
      w_aurora: 'Aurore', w_tramonto: 'Coucher de soleil', w_oceano: 'Océan', w_lime: 'Citron vert',
      hint: 'Cliquez sur Démarrer ou sur le volume dans la barre pour les ouvrir.',
      h_styles: 'Styles', try_style: 'Essayer le style {0}',
      h_layout: 'Disposition', sub_layout: 'Comme Windows 11, Windows 10, macOS, GNOME ou à votre goût.', mine: 'La vôtre',
      h_cards: 'Démarrer, volume et notifications', search: 'Rechercher', search_app: 'Rechercher une application', volume: 'Volume', notifications: 'Notifications', clear_all: 'Tout effacer',
      h_widgets: 'Widgets', music: 'Musique', pause: 'Pause', network: 'Réseau', datetime: 'Date et heure',
      sub_full: 'Dans les jeux, sur YouTube et dans les films, la barre se cache. ' + KEYS + ' la met en pause.', click_exit: 'Cliquez pour quitter',
      h_shots: 'Captures d\'écran', alt_a: 'Paramètres de GlassBar, page Apparence', alt_b: 'Paramètres de GlassBar, page Disposition', alt_c: 'Centre de notifications de GlassBar',
      os_choose: 'Choisissez la version pour votre Windows.', os_this: 'Ce PC est sous Windows {0}.', os_other: 'Pour Windows 10 et 11 : ouvrez cette page sur votre PC pour le télécharger.',
      your_pc: 'Votre PC', latest: 'dernière version', version: 'Version {0}', autoupd: 'Se met à jour tout seul', restore: 'En la fermant, la barre des tâches de Windows revient',
      smart_q: 'Windows affiche « Windows a protégé votre ordinateur » ?', smart_a: 'Le fichier n\'a pas de signature payante : cliquez sur <b>Informations complémentaires</b>, puis sur <b>Exécuter quand même</b>.',
      releases: 'Versions sur GitHub',
      a_files: 'Fichiers', a_web: 'Navigateur', a_music: 'Musique', a_chat: 'Chat', a_code: 'Éditeur', a_photo: 'Photos', a_game: 'Jeux', a_mail: 'Courrier', a_gear: 'Paramètres',
      v_master: 'Général', v_game: 'Jeu',
      no_chat: 'Une partie ce soir à 21 h ?', no_mail: 'Votre livraison arrive demain', no_game: 'Téléchargement terminé', no_files: 'Copie terminée : 12 photos', no_music: 'Nouveau titre dans votre playlist'
    }
  };

  function pick() {
    try { var s = localStorage.getItem('glassbar-lang'); if (D[s]) return s; } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) { var c = String(list[i]).slice(0, 2).toLowerCase(); if (D[c]) return c; }
    return 'en';
  }
  var lang = pick();
  var dict = D[lang];
  function t(k) { var s = dict[k]; return s == null ? D.en[k] : s; }
  function f(k) { var a = arguments; return t(k).replace(/\{(\d)\}/g, function (m, n) { return a[+n + 1]; }); }
  // dates and times: the visitor's own English (US or UK...) when they read English, else the chosen language
  var nav = navigator.language || 'en';
  var locale = nav.slice(0, 2).toLowerCase() === lang ? nav : { en: 'en-GB', it: 'it-IT', es: 'es-ES', de: 'de-DE', fr: 'fr-FR' }[lang];

  function apply() {
    document.documentElement.lang = lang;
    document.title = t('title');
    var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', t('desc'));
    function each(attr, fn) { Array.prototype.forEach.call(document.querySelectorAll('[' + attr + ']'), function (n) { fn(n, n.getAttribute(attr)); }); }
    each('data-i18n', function (n, k) { n.textContent = t(k); });
    each('data-i18n-html', function (n, k) { n.innerHTML = t(k); });
    each('data-i18n-aria', function (n, k) { n.setAttribute('aria-label', t(k)); });
    each('data-i18n-ph', function (n, k) { n.setAttribute('placeholder', t(k)); });
    each('data-i18n-alt', function (n, k) { n.setAttribute('alt', t(k)); });
    each('data-i18n-hint', function (n, k) { n.setAttribute('data-hint', t(k)); });
    each('data-shot', function (n, k) { n.setAttribute('src', 'img/' + lang + '/' + k + '.png'); });
    document.getElementById('lang-code').textContent = lang.toUpperCase();
  }

  // the globe menu in the top bar
  function menu() {
    var btn = document.getElementById('lang-btn'), box = document.getElementById('langmenu');
    LANGS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.lang = l[0]; b.textContent = l[1];
      if (l[0] === lang) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () {
        try { localStorage.setItem('glassbar-lang', l[0]); } catch (e) {}
        if (l[0] !== lang) location.reload(); else close();
      });
      box.appendChild(b);
    });
    function close() { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      box.hidden = !box.hidden;
      btn.setAttribute('aria-expanded', box.hidden ? 'false' : 'true');
      if (!box.hidden && box.animate) box.animate([{ opacity: 0, transform: 'translateY(-8px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.22,.9,.25,1)' });
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  apply();
  menu();
  window.GBI = { lang: lang, t: t, f: f, locale: locale };
})();
