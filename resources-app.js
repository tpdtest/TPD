(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const data = window.TPD_RESOURCES;
  if (!data) return;

  const BRAND_ICONS = window.TPD_BRAND_ICONS || {};

  const CAT_ICONS = {
    mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
    alias: '<path d="M12 2a5 5 0 0 0-5 5v2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5zm0 2a3 3 0 0 1 3 3v2H9V7a3 3 0 0 1 3-3zm-5 9h10v2H7v-2zm0 4h7v2H7v-2z"/>',
    globe: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.18 8.18 0 0 1 0-4h3.38a16.52 16.52 0 0 0-.14 2c0 .68.05 1.35.14 2H4.26zm.81 2h2.95a15.65 15.65 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.07 16zm2.95-8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.7 14.7 0 0 1-.16-2c0-.69.06-1.36.16-2h4.68c.1.64.16 1.31.16 2s-.06 1.36-.16 2zm.26 5.56A15.65 15.65 0 0 0 15.98 16h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.09-.65.14-1.32.14-2s-.05-1.35-.14-2h3.38a8.18 8.18 0 0 1 0 4h-3.38z"/>',
    search: '<path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
    chat: '<path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>',
    key: '<path d="M12.65 10A6 6 0 1 0 7 18a6 6 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
    shield: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>',
    cloud: '<path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14a6 6 0 0 0 6 6h13a5 5 0 0 0 .35-9.96z"/>',
    lock: '<path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 2-2 2 2 0 0 1-2 2zm3-9H9V6a3 3 0 0 1 6 0v2z"/>'
  };

  let activeCategory = 'all';
  let activeLevel = 'all';
  let onlyOpenSource = false;
  let onlyFreeTier = false;
  let searchQuery = '';

  const STORAGE_KEY = 'tpd-starter-progress-v1';
  let savedChecks = {};
  try {
    savedChecks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {}

  function saveChecks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedChecks));
    } catch (e) {}
  }

  function levelClass(level) {
    const l = String(level || '').toLowerCase();
    if (l === 'beginner') return 'lvl-beg';
    if (l === 'intermediate') return 'lvl-int';
    return 'lvl-adv';
  }

  function renderProductIcon(item) {
    const wrap = document.createElement('span');
    wrap.className = 'res-brand-icon';
    wrap.setAttribute('aria-hidden', 'true');

    if (item.iconUrl) {
      const img = document.createElement('img');
      img.src = item.iconUrl;
      img.alt = '';
      img.width = 28;
      img.height = 28;
      img.loading = 'lazy';
      wrap.append(img);
      return wrap;
    }

    const brand = item.icon && BRAND_ICONS[item.icon];
    if (brand && brand.svg) {
      wrap.innerHTML = brand.svg;
      if (brand.color) {
        wrap.style.setProperty('--brand-accent', brand.color);
        wrap.classList.add('has-brand-tint');
      }
      return wrap;
    }

    wrap.className = 'res-monogram';
    wrap.textContent = (item.name || '??').slice(0, 2).toUpperCase();
    return wrap;
  }

  function renderCategoryFilters() {
    const wrap = $('#res-cat-pills');
    if (!wrap) return;
    wrap.replaceChildren();

    const makeBtn = (id, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill-btn' + (activeCategory === id ? ' active' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        activeCategory = id;
        renderCategoryFilters();
        renderAlternatives();
      });
      return b;
    };

    wrap.append(makeBtn('all', 'All Categories'));
    data.categories.forEach((cat) => wrap.append(makeBtn(cat.id, cat.name)));
  }

  function itemMatches(item, cat) {
    if (activeLevel !== 'all' && String(item.level || '').toLowerCase() !== activeLevel) return false;
    if (onlyOpenSource && !item.openSource) return false;
    if (onlyFreeTier && !item.freeTier) return false;
    if (searchQuery) {
      const hay = [
        item.name,
        item.replaces,
        item.desc,
        item.tag,
        item.jurisdiction,
        (item.platforms || []).join(' '),
        cat.name,
        cat.replaces
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function renderAlternatives() {
    const wrap = $('#res-alternatives');
    const countEl = $('#res-alt-count');
    if (!wrap) return;
    wrap.replaceChildren();

    const cats =
      activeCategory === 'all' ? data.categories : data.categories.filter((c) => c.id === activeCategory);

    let totalShown = 0;

    cats.forEach((cat) => {
      const matchedItems = cat.items.filter((it) => itemMatches(it, cat));
      if (!matchedItems.length) return;
      totalShown += matchedItems.length;

      const section = document.createElement('section');
      section.className = 'res-cat-block';
      section.id = 'cat-' + cat.id;

      const head = document.createElement('div');
      head.className = 'res-cat-head';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'hub-icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML = `<svg viewBox="0 0 24 24">${CAT_ICONS[cat.icon] || CAT_ICONS.shield}</svg>`;

      const titleWrap = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = `${cat.name} (${matchedItems.length})`;
      const sub = document.createElement('p');
      sub.className = 'small muted';
      sub.textContent = `Private alternatives to ${cat.replaces}`;
      titleWrap.append(h3, sub);

      head.append(iconWrap, titleWrap);
      section.append(head);

      const grid = document.createElement('div');
      grid.className = 'res-grid';

      matchedItems.forEach((item) => {
        const card = document.createElement('a');
        card.className = 'res-card';
        card.href = item.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const top = document.createElement('div');
        top.className = 'res-card-top';

        const mark = renderProductIcon(item);

        const badges = document.createElement('div');
        badges.className = 'res-badges';
        if (item.level) {
          const lv = document.createElement('span');
          lv.className = `lvl-badge ${levelClass(item.level)}`;
          lv.textContent = item.level;
          badges.append(lv);
        }
        if (item.tag) {
          const tg = document.createElement('span');
          tg.className = 'tag-badge';
          tg.textContent = item.tag;
          badges.append(tg);
        }
        top.append(mark, badges);

        const title = document.createElement('h4');
        title.textContent = item.name;

        const rep = document.createElement('p');
        rep.className = 'res-replaces';
        rep.textContent = `Instead of ${item.replaces}`;

        const desc = document.createElement('p');
        desc.className = 'res-desc';
        desc.textContent = item.desc;

        const metaRow = document.createElement('div');
        metaRow.className = 'res-meta-chips';
        if (item.jurisdiction) {
          const j = document.createElement('span');
          j.className = 'res-meta-pill';
          j.textContent = item.jurisdiction;
          metaRow.append(j);
        }
        if (item.freeTier) {
          const f = document.createElement('span');
          f.className = 'res-meta-pill res-meta-free';
          f.textContent = 'Free tier';
          metaRow.append(f);
        }
        if (Array.isArray(item.platforms) && item.platforms.length) {
          const pl = document.createElement('span');
          pl.className = 'res-meta-pill';
          pl.textContent = item.platforms.slice(0, 3).join(' · ') + (item.platforms.length > 3 ? ' +' : '');
          metaRow.append(pl);
        }

        const cta = document.createElement('span');
        cta.className = 'hub-cta';
        cta.textContent = 'Visit official site ↗';

        card.append(top, title, rep, desc, metaRow, cta);
        grid.append(card);
      });

      section.append(grid);
      wrap.append(section);
    });

    if (countEl) {
      countEl.textContent = `Showing ${totalShown} vetted privacy alternative${totalShown === 1 ? '' : 's'}`;
    }

    if (!totalShown) {
      const empty = document.createElement('p');
      empty.className = 'empty muted';
      empty.textContent = 'No privacy alternatives match your current filters. Try clearing your search or toggles.';
      wrap.append(empty);
    }
  }

  function renderMyths() {
    const wrap = $('#res-myths');
    if (!wrap) return;
    wrap.replaceChildren();

    data.myths.forEach((m) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';
      const mythLabel = document.createElement('span');
      mythLabel.className = 'risk-pill risk-high';
      mythLabel.textContent = 'Myth';
      const h4 = document.createElement('h3');
      h4.textContent = m.myth;
      const factLabel = document.createElement('span');
      factLabel.className = 'risk-pill risk-clean';
      factLabel.textContent = 'Fact';
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = m.fact;
      card.append(mythLabel, h4, factLabel, p);
      wrap.append(card);
    });
  }

  function renderGuides() {
    const wrap = $('#res-guides');
    if (!wrap) return;
    wrap.replaceChildren();

    data.guides.forEach((g) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';
      const lv = document.createElement('span');
      lv.className = `lvl-badge ${levelClass(g.level)}`;
      lv.textContent = g.level;
      const h3 = document.createElement('h3');
      h3.textContent = g.title;
      const ul = document.createElement('ul');
      ul.className = 'res-guide-list';
      g.points.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        ul.append(li);
      });
      card.append(lv, h3, ul);
      wrap.append(card);
    });
  }

  function renderGlossary() {
    const wrap = $('#res-glossary');
    if (!wrap) return;
    wrap.replaceChildren();

    const q = ($('#res-gloss-search')?.value || '').trim().toLowerCase();
    const list = q
      ? data.glossary.filter((g) => `${g.term} ${g.def}`.toLowerCase().includes(q))
      : data.glossary;

    if (!list.length) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'No glossary terms match that search.';
      wrap.append(p);
      return;
    }

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'res-gloss-card';
      const dt = document.createElement('h3');
      dt.textContent = item.term;
      const dd = document.createElement('p');
      dd.className = 'muted';
      dd.textContent = item.def;
      card.append(dt, dd);
      wrap.append(card);
    });
  }

  function renderStarterPacks() {
    const wrap = $('#res-packs');
    if (!wrap) return;
    wrap.replaceChildren();

    data.starterPacks.forEach((pack, pIdx) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';

      const head = document.createElement('div');
      head.className = 'res-card-top';
      const lv = document.createElement('span');
      lv.className = `lvl-badge ${levelClass(pack.level)}`;
      lv.textContent = pack.level;

      const prog = document.createElement('span');
      prog.className = 'small muted';
      const packId = pack.id || `pack-${pIdx}`;
      const doneCount = pack.stack.filter((_, i) => savedChecks[`${packId}:${i}`]).length;
      prog.textContent = `${doneCount}/${pack.stack.length} done`;
      head.append(lv, prog);

      const h3 = document.createElement('h3');
      h3.textContent = pack.name;
      const p = document.createElement('p');
      p.className = 'muted small';
      p.textContent = pack.desc;

      const barTrack = document.createElement('div');
      barTrack.className = 'strength-bar-track';
      const barFill = document.createElement('div');
      barFill.className = 'strength-bar-fill';
      barFill.style.width = `${Math.round((doneCount / pack.stack.length) * 100)}%`;
      barFill.style.background = '#27c281';
      barTrack.append(barFill);

      const list = document.createElement('div');
      list.className = 'pack-checklist';
      pack.stack.forEach((step, idx) => {
        const key = `${packId}:${idx}`;
        const label = document.createElement('label');
        label.className = 'pack-check-row' + (savedChecks[key] ? ' is-done' : '');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!savedChecks[key];
        cb.addEventListener('change', () => {
          savedChecks[key] = cb.checked;
          saveChecks();
          renderStarterPacks();
        });
        const span = document.createElement('span');
        span.textContent = step;
        label.append(cb, span);
        list.append(label);
      });

      card.append(head, h3, p, barTrack, list);
      wrap.append(card);
    });
  }

  // Bind search & filter controls
  const searchInput = $('#res-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      renderAlternatives();
    });
  }

  document.querySelectorAll('[data-res-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLevel = btn.dataset.resLevel;
      document.querySelectorAll('[data-res-level]').forEach((b) => b.classList.toggle('active', b === btn));
      renderAlternatives();
    });
  });

  const osToggle = $('#res-only-oss');
  if (osToggle) {
    osToggle.addEventListener('change', () => {
      onlyOpenSource = osToggle.checked;
      renderAlternatives();
    });
  }

  const freeToggle = $('#res-only-free');
  if (freeToggle) {
    freeToggle.addEventListener('change', () => {
      onlyFreeTier = freeToggle.checked;
      renderAlternatives();
    });
  }

  const glossSearch = $('#res-gloss-search');
  if (glossSearch) {
    glossSearch.addEventListener('input', renderGlossary);
  }

  renderCategoryFilters();
  renderAlternatives();
  renderMyths();
  renderGuides();
  renderGlossary();
  renderStarterPacks();
})();
