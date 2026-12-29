/**
 * THE PRIVACY DESK — DYNAMIC PRIVACY TOOLS HUB
 * ============================================================
 * Renders all tools from window.TPD_TOOLS with instant search
 * and category filtering. Zero HTML edits needed when adding tools!
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const grid = $('#hub-grid');
  if (!grid || !Array.isArray(window.TPD_TOOLS)) return;

  const tools = window.TPD_TOOLS;
  const icons = window.TPD_TOOL_ICONS || {};
  const pillsWrap = $('#tools-cat-pills');
  const searchInput = $('#tools-search');
  const countEl = $('#tools-count');
  const emptyEl = $('#tools-empty');

  let activeCat = 'All';

  const categories = ['All', ...new Set(tools.map((t) => t.category).filter(Boolean))];

  function renderPills() {
    if (!pillsWrap) return;
    pillsWrap.replaceChildren();
    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn' + (activeCat === cat ? ' active' : '');
      btn.textContent = cat === 'All' ? `All Tools (${tools.length})` : cat;
      btn.addEventListener('click', () => {
        activeCat = cat;
        renderPills();
        renderGrid();
      });
      pillsWrap.append(btn);
    });
  }

  function renderGrid() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const matched = tools.filter((t) => {
      if (activeCat !== 'All' && t.category !== activeCat) return false;
      if (!q) return true;
      return `${t.name} ${t.category} ${t.desc} ${t.keywords || ''}`.toLowerCase().includes(q);
    });

    grid.replaceChildren();
    matched.forEach((t) => {
      const a = document.createElement('a');
      a.className = 'hub-card';
      a.href = t.href;

      const top = document.createElement('div');
      top.className = 'hub-card-top';

      const iconBox = document.createElement('span');
      iconBox.className = 'hub-icon';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = `<svg viewBox="0 0 24 24">${icons[t.icon] || icons.checkup || ''}</svg>`;

      const badges = document.createElement('div');
      badges.className = 'res-badges';
      const catTag = document.createElement('span');
      catTag.className = 'tag-badge';
      catTag.textContent = t.category;
      const badge = document.createElement('span');
      badge.className = 'hub-badge' + (/new/i.test(t.badge || '') ? ' hub-badge-new' : '');
      badge.textContent = t.badge || '100% Local';
      badges.append(catTag, badge);

      top.append(iconBox, badges);

      const h2 = document.createElement('h2');
      h2.textContent = t.name;

      const p = document.createElement('p');
      p.textContent = t.desc;

      const cta = document.createElement('span');
      cta.className = 'hub-cta';
      cta.textContent = 'Open tool →';

      a.append(top, h2, p, cta);
      grid.append(a);
    });

    if (countEl) {
      countEl.textContent = `Showing ${matched.length} of ${tools.length} browser-local tools`;
    }
    if (emptyEl) {
      emptyEl.hidden = matched.length > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderGrid);
  }

  renderPills();
  renderGrid();
})();
