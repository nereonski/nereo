/* Theme, language and Frankfurt time. Content and navigation work without JavaScript (in English). */
(() => {
  const root = document.documentElement;

  /* ---------- Translations ---------- */
  const LANGS = ['en', 'de', 'es'];
  const STRINGS = {
    en: {
      'skip': 'Skip to content',
      'home.label': 'Nereo home',
      'nav.label': 'Main navigation',
      'nav.focus': 'Focus',
      'nav.work': 'Work',
      'nav.contact': 'Contact',
      'lang.label': 'Language',
      'theme.dark': 'Dark',
      'theme.light': 'Light',
      'theme.toDark': 'Switch to dark theme',
      'theme.toLight': 'Switch to light theme',
      'meta.description': 'Nereo Kosinski. A minimal portfolio from Frankfurt: technology, AI, and testing Windows, macOS, and Linux.',
      'intro.1': 'Interested in technology, AI, and operating systems.',
      'intro.2': 'I test Windows, macOS, and Linux distributions and pay attention to how the same work feels on each.',
      'intro.note': 'By day I work in international air cargo logistics.',
      'focus.tech': 'Technology',
      'focus.tech.d': 'Web development, digital systems, and how software is put together.',
      'focus.ai': 'AI',
      'focus.ai.d': 'Using AI tools to explore ideas, work through code, and check the result.',
      'focus.ai.img': 'Poster: a robot skeleton giving a thumbs-up, captioned “Skynet thanks your support by using AI”.',
      'egg.title': 'Skynet thanks you.',
      'egg.open': 'Show a joke about AI',
      'egg.close': 'Close',
      'focus.os': 'Operating systems',
      'focus.os.d': 'Installing and comparing Windows, macOS, and Linux distributions.',
      'work.site': 'This site',
      'work.site.d': 'Static portfolio in HTML, CSS, and JavaScript.',
      'work.game.d': 'A small Canvas shooter in vanilla JavaScript.',
      'contact.text': 'A question or a note is welcome.',
      'footer.note': '© 2026 Nereo · Work in progress.',
      'game.desc': 'A small browser shooter. Built with Canvas, vanilla JavaScript, and AI assistance.',
      'game.canvas': 'Space Game playfield',
      'game.start': 'Start / Restart ↗',
      'game.pause': 'Pause / Resume',
      'game.or': 'or',
      'game.move': 'Move',
      'game.shoot': 'Shoot',
      'game.pauseKey': 'Pause',
      'game.restart': 'Restart',
      'game.fullscreen': 'Fullscreen',
      'game.fullscreenToggle': 'Toggle fullscreen',
      'game.exit': 'Exit',
      'game.exitGame': 'Exit game',
      'game.status.menu': 'Choose Start, or focus the playfield and press Space. Touch controls appear when playing.',
      'game.status.playing': 'Playing. Move with arrows or WASD, shoot with Space. Touchscreens: joystick to move, button to shoot.',
      'game.status.paused': 'Paused. Choose Pause / Resume, or press P in the playfield.',
      'game.status.gameover': 'Game over. Score: {score}. Best: {best}. Choose Start / Restart to try again.'
    },
    de: {
      'skip': 'Zum Inhalt springen',
      'home.label': 'Nereo Startseite',
      'nav.label': 'Hauptnavigation',
      'nav.focus': 'Schwerpunkte',
      'nav.work': 'Projekte',
      'nav.contact': 'Kontakt',
      'lang.label': 'Sprache',
      'theme.dark': 'Dunkel',
      'theme.light': 'Hell',
      'theme.toDark': 'Zum dunklen Design wechseln',
      'theme.toLight': 'Zum hellen Design wechseln',
      'meta.description': 'Nereo Kosinski. Ein minimales Portfolio aus Frankfurt: Technik, KI und das Testen von Windows, macOS und Linux.',
      'intro.1': 'Interessiert an Technik, KI und Betriebssystemen.',
      'intro.2': 'Ich teste Windows, macOS und Linux-Distributionen und achte darauf, wie sich dieselbe Arbeit auf jedem System anfühlt.',
      'intro.note': 'Beruflich arbeite ich in der internationalen Luftfrachtlogistik.',
      'focus.tech': 'Technik',
      'focus.tech.d': 'Webentwicklung, digitale Systeme und wie Software aufgebaut ist.',
      'focus.ai': 'KI',
      'focus.ai.d': 'KI-Werkzeuge nutzen, um Ideen zu erkunden, Code durchzuarbeiten und das Ergebnis zu prüfen.',
      'focus.ai.img': 'Poster: ein Roboterskelett mit erhobenem Daumen und dem Text „Skynet dankt dir für deine Unterstützung durch die Nutzung von KI“.',
      'egg.title': 'Skynet sagt danke.',
      'egg.open': 'Einen KI-Witz anzeigen',
      'egg.close': 'Schließen',
      'focus.os': 'Betriebssysteme',
      'focus.os.d': 'Windows, macOS und Linux-Distributionen installieren und vergleichen.',
      'work.site': 'Diese Website',
      'work.site.d': 'Statisches Portfolio in HTML, CSS und JavaScript.',
      'work.game.d': 'Ein kleiner Canvas-Shooter in reinem JavaScript.',
      'contact.text': 'Fragen oder Anmerkungen sind willkommen.',
      'footer.note': '© 2026 Nereo · In Arbeit.',
      'game.desc': 'Ein kleiner Browser-Shooter, gebaut mit Canvas, reinem JavaScript und KI-Unterstützung.',
      'game.canvas': 'Space-Game-Spielfeld',
      'game.start': 'Start / Neustart ↗',
      'game.pause': 'Pause / Weiter',
      'game.or': 'oder',
      'game.move': 'Bewegen',
      'game.shoot': 'Schießen',
      'game.pauseKey': 'Pause',
      'game.restart': 'Neustart',
      'game.fullscreen': 'Vollbild',
      'game.fullscreenToggle': 'Vollbild umschalten',
      'game.exit': 'Beenden',
      'game.exitGame': 'Spiel beenden',
      'game.status.menu': 'Wähle Start oder klicke ins Spielfeld und drücke die Leertaste. Die Touch-Steuerung erscheint beim Spielen.',
      'game.status.playing': 'Spiel läuft. Bewegen mit Pfeiltasten oder WASD, schießen mit der Leertaste. Touchscreens: Joystick zum Bewegen, Button zum Schießen.',
      'game.status.paused': 'Pausiert. Wähle Pause / Weiter oder drücke P im Spielfeld.',
      'game.status.gameover': 'Game over. Punkte: {score}. Bestwert: {best}. Wähle Start / Neustart für einen neuen Versuch.'
    },
    es: {
      'skip': 'Saltar al contenido',
      'home.label': 'Inicio de Nereo',
      'nav.label': 'Navegación principal',
      'nav.focus': 'Enfoque',
      'nav.work': 'Proyectos',
      'nav.contact': 'Contacto',
      'lang.label': 'Idioma',
      'theme.dark': 'Oscuro',
      'theme.light': 'Claro',
      'theme.toDark': 'Cambiar al tema oscuro',
      'theme.toLight': 'Cambiar al tema claro',
      'meta.description': 'Nereo Kosinski. Un portafolio minimalista desde Fráncfort: tecnología, IA y pruebas de Windows, macOS y Linux.',
      'intro.1': 'Me interesan la tecnología, la IA y los sistemas operativos.',
      'intro.2': 'Pruebo Windows, macOS y distribuciones de Linux, y me fijo en cómo se siente el mismo trabajo en cada uno.',
      'intro.note': 'De día trabajo en logística internacional de carga aérea.',
      'focus.tech': 'Tecnología',
      'focus.tech.d': 'Desarrollo web, sistemas digitales y cómo se construye el software.',
      'focus.ai': 'IA',
      'focus.ai.d': 'Usar herramientas de IA para explorar ideas, trabajar el código y revisar el resultado.',
      'focus.ai.img': 'Póster: un esqueleto robótico con el pulgar arriba y el texto «Skynet agradece tu apoyo por usar IA».',
      'egg.title': 'Skynet te da las gracias.',
      'egg.open': 'Mostrar un chiste sobre IA',
      'egg.close': 'Cerrar',
      'focus.os': 'Sistemas operativos',
      'focus.os.d': 'Instalar y comparar Windows, macOS y distribuciones de Linux.',
      'work.site': 'Este sitio',
      'work.site.d': 'Portafolio estático en HTML, CSS y JavaScript.',
      'work.game.d': 'Un pequeño juego de disparos en Canvas con JavaScript puro.',
      'contact.text': 'Cualquier pregunta o comentario es bienvenido.',
      'footer.note': '© 2026 Nereo · En construcción.',
      'game.desc': 'Un pequeño juego de disparos para el navegador, hecho con Canvas, JavaScript puro y ayuda de IA.',
      'game.canvas': 'Área de juego de Space Game',
      'game.start': 'Iniciar / Reiniciar ↗',
      'game.pause': 'Pausa / Reanudar',
      'game.or': 'o',
      'game.move': 'Mover',
      'game.shoot': 'Disparar',
      'game.pauseKey': 'Pausa',
      'game.restart': 'Reiniciar',
      'game.fullscreen': 'Pantalla completa',
      'game.fullscreenToggle': 'Alternar pantalla completa',
      'game.exit': 'Salir',
      'game.exitGame': 'Salir del juego',
      'game.status.menu': 'Elige Iniciar, o selecciona el área de juego y pulsa Espacio. Los controles táctiles aparecen al jugar.',
      'game.status.playing': 'Jugando. Muévete con las flechas o WASD y dispara con Espacio. En pantallas táctiles: joystick para moverte, botón para disparar.',
      'game.status.paused': 'En pausa. Elige Pausa / Reanudar o pulsa P en el área de juego.',
      'game.status.gameover': 'Fin del juego. Puntuación: {score}. Récord: {best}. Elige Iniciar / Reiniciar para volver a intentarlo.'
    }
  };

  // A choice made with the switcher wins; otherwise use the first supported browser language.
  function detectLanguage() {
    try {
      const stored = localStorage.getItem('lang');
      if (LANGS.includes(stored)) return stored;
    } catch { /* Fall through to browser languages. */ }
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language || ''];
    for (const tag of preferred) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (LANGS.includes(base)) return base;
    }
    return 'en';
  }

  let lang = detectLanguage();

  const t = (key, vars = {}) =>
    (STRINGS[lang][key] ?? STRINGS.en[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');

  // Shared with game.js for its status messages.
  window.siteI18n = { t, get lang() { return lang; } };

  const langButtons = document.querySelectorAll('.lang-switch button[data-lang]');

  function applyLanguage() {
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    // Attribute translations: data-i18n-attr="aria-label:key; title:key2"
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    const desc = document.querySelector('meta[name="description"][data-i18n-content]');
    if (desc) desc.setAttribute('content', t(desc.dataset.i18nContent));
    langButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    applyTheme();
  }

  langButtons.forEach(btn => btn.addEventListener('click', () => {
    lang = btn.dataset.lang;
    applyLanguage();
    try { localStorage.setItem('lang', lang); } catch { /* Continue without persistence. */ }
  }));

  /* ---------- Theme ---------- */
  const toggle = document.querySelector('.theme-toggle');
  let theme = root.dataset.theme === 'dark' ? 'dark' : 'light';

  function applyTheme() {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    toggle?.setAttribute('aria-pressed', String(dark));
    toggle?.setAttribute('aria-label', t(dark ? 'theme.toLight' : 'theme.toDark'));
    if (toggle) toggle.textContent = t(dark ? 'theme.light' : 'theme.dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0c0c0c' : '#f3f3f0');
  }

  applyLanguage();
  toggle?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try { localStorage.setItem('theme', theme); } catch { /* Continue without persistence. */ }
  });

  /* ---------- AI easter egg ---------- */
  const egg = document.querySelector('#skynet-egg');
  const eggTrigger = document.querySelector('.egg-trigger');
  if (egg && eggTrigger && typeof egg.showModal === 'function') {
    eggTrigger.hidden = false;
    eggTrigger.addEventListener('click', () => egg.showModal());
    // Clicking the dimmed backdrop (outside the poster) closes it; Esc works natively.
    egg.addEventListener('click', event => { if (event.target === egg) egg.close(); });
  }

  /* ---------- Frankfurt clock ---------- */
  const clock = document.querySelector('#local-time');
  if (!clock) return;
  const updateTime = () => {
    const now = new Date();
    clock.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).format(now);
    clock.dateTime = now.toISOString();
  };
  updateTime();
  setInterval(() => { if (!document.hidden) updateTime(); }, 30000);
})();
