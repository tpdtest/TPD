/**
 * THE PRIVACY DESK — SHARED LAYOUT & GLOBAL COMMAND PALETTE
 * ============================================================
 * Renders the Header, Mobile Menu, 4-Column Footer (with all tools
 * auto-populated from tools-data.js), and Global Quick Search (Ctrl+K).
 */
(() => {
  const cfg = window.TPD_CONFIG;
  if (!cfg) return;

  const root = document.documentElement;
  const body = document.body;
  const base = body.dataset.base || '';
  const currentPage = body.dataset.page || '';

  const urlFor = (href) => {
    if (/^(https?:|mailto:|#)/i.test(href)) return href;
    if (currentPage === 'home' && href === 'index.html#about') return '#about';
    return base + href;
  };

  // 1. Render Header
  const headerMount = document.getElementById('site-header');
  if (headerMount) {
    const header = document.createElement('header');
    header.className = 'top';

    const deskLinks = cfg.nav
      .map((item) => {
        const cur = item.id === currentPage ? ' aria-current="page"' : '';
        return `<a href="${urlFor(item.href)}"${cur}>${item.label}</a>`;
      })
      .join('');

    const menuLinks = [
      ...cfg.nav,
      { id: 'privacy', label: 'Privacy policy', href: 'privacy.html' },
      { id: 'contact', label: 'Contact', href: 'mailto:' + cfg.email }
    ]
      .map((item) => {
        const cur = item.id === currentPage ? ' aria-current="page"' : '';
        return `<a href="${urlFor(item.href)}"${cur}>${item.label}</a>`;
      })
      .join('');

    header.innerHTML = `
      <a class="brand" href="${urlFor('index.html')}">
        <img src="${base + cfg.logoPath}" alt="" width="40" height="40">
        <span>${cfg.brandName}</span>
      </a>
      <nav class="desk-nav" aria-label="Main navigation">${deskLinks}</nav>
      <div class="header-actions">
        <button class="icon-btn cmd-trigger" type="button" aria-label="Quick search (Ctrl+K)" title="Quick search (Ctrl+K)">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </button>
        <button class="icon-btn theme-btn" type="button" aria-label="Switch to light theme" title="Switch theme">
          <span class="theme-dot"></span>
        </button>
        <button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu" title="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav class="menu" id="site-menu" hidden aria-label="Site menu">${menuLinks}</nav>
    `;
    headerMount.replaceWith(header);
  }

  // 2. Render Footer (auto-populated from tools-data.js + site-config.js)
  const footerMount = document.getElementById('site-footer');
  if (footerMount) {
    const tools = Array.isArray(window.TPD_TOOLS) ? window.TPD_TOOLS : [];
    const footer = document.createElement('footer');
    footer.className = 'footer';

    const footNavLinks = cfg.footerNav
      .map((item) => `<a href="${urlFor(item.href)}">${item.label}</a>`)
      .join('');

    const footToolLinks = tools
      .map((t) => `<a href="${urlFor(t.href)}">${t.name}</a>`)
      .join('');

    const socialLinks = cfg.socials
      .map(
        (s) =>
          `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}" title="${s.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.path}"/></svg></a>`
      )
      .join('');

    const topHref = currentPage === 'home' ? '#home' : '#main';
    const taglineHtml = cfg.tagline.replace(/\n/g, '<br>');

    footer.innerHTML = `
      <div class="foot-grid foot-grid-4">
        <div class="foot-brand">
          <a class="brand" href="${urlFor('index.html')}">
            <img src="${base + cfg.logoPath}" alt="" width="40" height="40">
            <span>${cfg.brandName}</span>
          </a>
          <p class="tagline">${taglineHtml}</p>
        </div>

        <nav class="foot-col-nav" aria-label="Site navigation">${footNavLinks}</nav>

        <nav class="foot-col-tools" aria-label="Privacy tools navigation">
          <p class="foot-heading">Privacy Tools (${tools.length})</p>
          <div class="foot-tools-list">${footToolLinks}</div>
        </nav>

        <div class="foot-contact">
          <p class="foot-heading">Contact</p>
          <a class="foot-email" href="mailto:${cfg.email}">
            <svg class="mail-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
            <span>${cfg.email}</span>
          </a>
          <div class="social-links" aria-label="Social media">${socialLinks}</div>
        </div>
      </div>
      <div class="copy">
        <span>© <span class="year">${new Date().getFullYear()}</span> ${cfg.brandName}</span>
        <a href="${topHref}">Back to top ↑</a>
      </div>
    `;
    footerMount.replaceWith(footer);
  }

  // 3. Global Quick Search / Command Palette (Ctrl+K)
  function buildSearchIndex() {
    const entries = [];
    if (Array.isArray(window.TPD_TOOLS)) {
      window.TPD_TOOLS.forEach((t) => {
        entries.push({
          type: 'Tool',
          title: t.name,
          subtitle: t.category + ' · ' + t.desc,
          href: urlFor(t.href),
          search: `${t.name} ${t.category} ${t.desc} ${t.keywords || ''}`.toLowerCase()
        });
      });
    }
    if (window.TPD_RESOURCES && Array.isArray(window.TPD_RESOURCES.categories)) {
      window.TPD_RESOURCES.categories.forEach((cat) => {
        cat.items.forEach((item) => {
          entries.push({
            type: 'Resource',
            title: item.name,
            subtitle: `Instead of ${item.replaces} · ${cat.name}`,
            href: urlFor('resources.html#cat-' + cat.id),
            search: `${item.name} ${item.replaces} ${cat.name} ${item.desc} ${item.tag || ''}`.toLowerCase()
          });
        });
      });
    }
    if (Array.isArray(window.TPD_POSTS)) {
      window.TPD_POSTS.forEach((p) => {
        entries.push({
          type: 'Blog',
          title: p.title,
          subtitle: `${p.category || 'Journal'} · ${p.excerpt || ''}`,
          href: urlFor('blog.html#' + p.id),
          search: `${p.title} ${p.category || ''} ${p.excerpt || ''} ${(p.tags || []).join(' ')}`.toLowerCase()
        });
      });
    }
    return entries;
  }

  const modal = document.createElement('div');
  modal.className = 'cmd-backdrop';
  modal.id = 'cmd-palette';
  modal.hidden = true;
  modal.innerHTML = `
    <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Quick Search">
      <div class="cmd-head">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        <input id="cmd-input" type="search" placeholder="Search privacy tools, alternatives, or articles…" autocomplete="off">
        <kbd class="cmd-kbd">ESC</kbd>
      </div>
      <div class="cmd-results" id="cmd-results"></div>
      <div class="cmd-foot small muted">100% local search · Press <kbd>Ctrl</kbd>+<kbd>K</kbd> anytime</div>
    </div>
  `;
  body.appendChild(modal);

  let indexCache = null;
  const cmdInput = modal.querySelector('#cmd-input');
  const cmdResults = modal.querySelector('#cmd-results');

  function renderCmdResults(q) {
    if (!indexCache) indexCache = buildSearchIndex();
    const term = (q || '').trim().toLowerCase();
    const matches = term
      ? indexCache.filter((e) => e.search.includes(term)).slice(0, 12)
      : indexCache.slice(0, 8);

    cmdResults.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'cmd-empty muted small';
      empty.textContent = 'No matching tools, resources, or articles found.';
      cmdResults.append(empty);
      return;
    }

    matches.forEach((item) => {
      const a = document.createElement('a');
      a.className = 'cmd-item';
      a.href = item.href;
      const badge = document.createElement('span');
      badge.className = 'cmd-type cmd-type-' + item.type.toLowerCase();
      badge.textContent = item.type;
      const info = document.createElement('div');
      info.className = 'cmd-item-text';
      const title = document.createElement('strong');
      title.textContent = item.title;
      const sub = document.createElement('span');
      sub.className = 'muted small';
      sub.textContent = item.subtitle;
      info.append(title, sub);
      a.append(badge, info);
      a.addEventListener('click', () => {
        modal.hidden = true;
      });
      cmdResults.append(a);
    });
  }

  function openCmd() {
    modal.hidden = false;
    cmdInput.value = '';
    renderCmdResults('');
    setTimeout(() => cmdInput.focus(), 10);
  }

  function closeCmd() {
    modal.hidden = true;
  }

  document.querySelectorAll('.cmd-trigger').forEach((btn) => btn.addEventListener('click', openCmd));
  cmdInput.addEventListener('input', () => renderCmdResults(cmdInput.value));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCmd();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.hidden) openCmd();
      else closeCmd();
    } else if (e.key === 'Escape' && !modal.hidden) {
      closeCmd();
    }
  });


  // 4. Global Copy / Action Toast Notification
  window.tpdToast = (msg) => {
    let el = document.getElementById('tpd-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'tpd-toast';
      el.className = 'tpd-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.append(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  // 5. Auto-render "More Privacy Tools" quick-switcher on every tool page
  const mainEl = document.getElementById('main');
  if (mainEl && base === '../' && Array.isArray(window.TPD_TOOLS) && window.TPD_TOOLS.length > 1) {
    const slugMatch = window.location.pathname.match(/([a-z0-9-]+)\.html$/i);
    const currentSlug = slugMatch ? slugMatch[1] : '';
    const others = window.TPD_TOOLS.filter((t) => t.id !== currentSlug);
    const switcher = document.createElement('section');
    switcher.className = 'more-tools-bar';
    switcher.setAttribute('aria-label', 'More privacy tools');
    switcher.innerHTML = `
      <div class="more-tools-head">
        <h3>More Privacy Tools</h3>
        <a href="../tools.html">View all ${window.TPD_TOOLS.length} tools &rarr;</a>
      </div>
      <div class="more-tools-pills">
        ${others.map((t) => `<a class="more-tool-pill" href="${t.id}.html">${t.name}</a>`).join('')}
      </div>`;
    mainEl.append(switcher);
  }

})();
