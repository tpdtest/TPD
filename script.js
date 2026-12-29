(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Safe localStorage wrapper
  const safeStore = {
    set(k, v) {
      try { localStorage.setItem(k, v); } catch (e) {}
    }
  };

  // Menu toggle (desktop + mobile)
  const toggle = $('.menu-btn');
  const menu = $('.menu');
  if (toggle && menu) {
    const close = () => {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Theme toggle + theme-color meta sync
  const themeBtn = $('.theme-btn');
  const themeMeta = $('meta[name="theme-color"]');
  const syncThemeUI = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#eef0f2' : '#0b0d10');
    }
  };

  if (themeBtn) {
    syncThemeUI();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      safeStore.set('tpd-theme', next);
      syncThemeUI();
    });
  }

  // Copyright year
  $$('.year').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Home page dynamic stats strip
  const statTools = $('#stat-tools');
  if (statTools && Array.isArray(window.TPD_TOOLS)) {
    statTools.textContent = String(window.TPD_TOOLS.length);
  }
  const statRes = $('#stat-resources');
  if (statRes && window.TPD_RESOURCES && Array.isArray(window.TPD_RESOURCES.categories)) {
    const totalRes = window.TPD_RESOURCES.categories.reduce(
      (acc, c) => acc + (Array.isArray(c.items) ? c.items.length : 0),
      0
    );
    statRes.textContent = totalRes + '+';
  }

  // Home page featured privacy tools preview (auto-populated from tools-data.js)
  const featuredWrap = $('#home-featured-tools');
  if (featuredWrap && Array.isArray(window.TPD_TOOLS)) {
    const icons = window.TPD_TOOL_ICONS || {};
    const featured = window.TPD_TOOLS.filter((t) => t && t.featured).slice(0, 6);
    featuredWrap.replaceChildren();
    featured.forEach((t) => {
      const a = document.createElement('a');
      a.className = 'hub-card';
      a.href = t.href || 'tools.html';
      a.innerHTML = `
        <div class="hub-card-top">
          <span class="hub-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[t.icon] || ''}</svg></span>
          <span class="hub-badge">${t.badge || '100% Local'}</span>
        </div>
        <h3>${t.name || 'Privacy Tool'}</h3>
        <p>${t.desc || ''}</p>
        <span class="hub-cta">Open tool →</span>
      `;
      featuredWrap.append(a);
    });
  }

  // Helper to render structured section objects safely
  function appendSectionBlocks(container, sec, wrapInCard) {
    if (!sec) return;
    const target = wrapInCard ? document.createElement('div') : container;
    if (wrapInCard) target.className = 'about-extra-block';

    if (sec.heading) {
      const h = document.createElement(wrapInCard ? 'h3' : 'h2');
      h.textContent = String(sec.heading);
      target.append(h);
    }

    const paras = Array.isArray(sec.paragraphs)
      ? sec.paragraphs
      : sec.text
        ? [sec.text]
        : [];
    paras.forEach((txt) => {
      const p = document.createElement('p');
      p.textContent = String(txt);
      target.append(p);
    });

    if (Array.isArray(sec.list) && sec.list.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'res-guide-list';
      sec.list.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = String(item);
        ul.append(li);
      });
      target.append(ul);
    }

    if (Array.isArray(sec.afterParagraphs)) {
      sec.afterParagraphs.forEach((txt) => {
        const p = document.createElement('p');
        p.textContent = String(txt);
        target.append(p);
      });
    }

    if (wrapInCard) container.append(target);
  }

  // Editable About section (driven by pages-content.js)
  const aboutEl = $('#about-content');
  if (aboutEl && window.TPD_PAGES && window.TPD_PAGES.about) {
    const aboutData = window.TPD_PAGES.about;
    aboutEl.replaceChildren();

    const h2 = document.createElement('h2');
    h2.className = 'section-title-muted';
    h2.textContent = aboutData.title || 'About The Privacy Desk';
    aboutEl.append(h2);

    if (aboutData.lead) {
      const lead = document.createElement('p');
      lead.className = 'about-text';
      lead.textContent = aboutData.lead;
      aboutEl.append(lead);
    }

    if (Array.isArray(aboutData.taglineLines) && aboutData.taglineLines.length > 0) {
      const tag = document.createElement('p');
      tag.className = 'about-tagline';
      aboutData.taglineLines.forEach((line, idx) => {
        if (idx > 0) tag.append(document.createElement('br'));
        tag.append(document.createTextNode(String(line)));
      });
      aboutEl.append(tag);
    }

    if (Array.isArray(aboutData.sections) && aboutData.sections.length > 0) {
      const wrap = document.createElement('div');
      wrap.className = 'about-extra-sections';
      aboutData.sections.forEach((sec) => appendSectionBlocks(wrap, sec, true));
      aboutEl.append(wrap);
    }
  }

  // Editable Privacy Policy page (driven by pages-content.js)
  const policyEl = $('#policy-content');
  if (policyEl && window.TPD_PAGES && window.TPD_PAGES.privacyPolicy) {
    const pol = window.TPD_PAGES.privacyPolicy;
    policyEl.replaceChildren();

    const header = document.createElement('header');
    header.className = 'page-heading';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = pol.eyebrow || 'THE PRIVACY DESK';
    const h1 = document.createElement('h1');
    h1.append(document.createTextNode(pol.titleLine1 || 'Privacy'));
    h1.append(document.createElement('br'));
    const em = document.createElement('em');
    em.textContent = pol.titleLine2 || 'policy.';
    h1.append(em);
    header.append(eyebrow, h1);

    if (Array.isArray(pol.meta) && pol.meta.length > 0) {
      const metaBox = document.createElement('div');
      metaBox.className = 'policy-meta-row';
      pol.meta.forEach((line) => {
        const sp = document.createElement('span');
        sp.className = 'tag-badge';
        sp.textContent = String(line);
        metaBox.append(sp);
      });
      header.append(metaBox);
    }

    policyEl.append(header);

    if (pol.intro) {
      const intro = document.createElement('p');
      intro.className = 'policy-intro';
      intro.textContent = String(pol.intro);
      policyEl.append(intro);
    }

    if (Array.isArray(pol.sections)) {
      pol.sections.forEach((sec) => appendSectionBlocks(policyEl, sec, false));
    }
  }

  // Format ISO date (YYYY-MM-DD) -> "1 Jan 2026"
  const formatDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  };

  // Automatically display the single latest blog post on the home page from posts.js
  const latestEl = $('#latest');
  if (latestEl && Array.isArray(window.TPD_POSTS) && window.TPD_POSTS.length > 0) {
    const sorted = [...window.TPD_POSTS].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const newest = sorted[0];

    const card = document.createElement('article');
    card.className = 'latest-card';

    if (newest.image) {
      const imgLink = document.createElement('a');
      imgLink.className = 'latest-cover-link';
      imgLink.href = 'blog.html#' + newest.id;
      const cover = document.createElement('img');
      cover.className = 'latest-cover';
      cover.src = newest.image;
      cover.alt = newest.imageAlt || newest.title || '';
      cover.loading = 'lazy';
      cover.decoding = 'async';
      imgLink.append(cover);
      card.append(imgLink);
    }

    const meta = document.createElement('div');
    meta.className = 'latest-meta';

    const cat = document.createElement('span');
    cat.className = 'post-category';
    cat.textContent = (newest.category || 'Journal').toUpperCase();

    const time = document.createElement('time');
    time.className = 'latest-date';
    time.dateTime = newest.date || '';
    time.textContent = formatDate(newest.date);

    meta.append(cat, time);

    const h3 = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = 'blog.html#' + newest.id;
    titleLink.textContent = newest.title || 'Latest post';
    h3.append(titleLink);

    const excerpt = document.createElement('p');
    excerpt.className = 'muted';
    excerpt.textContent = newest.excerpt || '';

    const links = document.createElement('div');
    links.className = 'latest-links';

    const readLink = document.createElement('a');
    readLink.href = 'blog.html#' + newest.id;
    readLink.textContent = 'Read article →';

    const allLink = document.createElement('a');
    allLink.className = 'muted';
    allLink.href = 'blog.html';
    allLink.textContent = 'All blog posts →';

    links.append(readLink, allLink);
    card.append(meta, h3, excerpt, links);
    latestEl.replaceChildren(card);
  }
})();
