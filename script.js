/* Theme persistence and Frankfurt time. Content and navigation work without JavaScript. */
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  let theme = root.dataset.theme === 'light' ? 'light' : 'dark';

  function applyTheme() {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    toggle?.setAttribute('aria-pressed', String(dark));
    toggle?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    if (toggle) toggle.textContent = dark ? 'Light' : 'Dark';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0c0c0c' : '#f3f3f0');
  }

  applyTheme();
  toggle?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    try { localStorage.setItem('theme', theme); } catch { /* Continue without persistence. */ }
  });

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
