// Apply the saved theme before the page is painted. Dark mode is the default.
try {
  const saved = localStorage.getItem('tpd-theme');
  if (saved === 'light') {
    document.documentElement.dataset.theme = 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#eef0f2');
  }
} catch (e) {}
