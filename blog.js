(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const list = $('#posts');
  if (!list) return;

  const search = $('#search');
  const chips = $('#chips');
  const empty = $('#empty');
  let category = 'All';
  const LIMIT = 42;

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

  function calcReadTime(item) {
    if (item.readTime) return item.readTime;
    const parts = [item.excerpt || ''];
    const blocks = Array.isArray(item.content) ? item.content : item.content ? [item.content] : [];
    blocks.forEach((b) => {
      if (typeof b === 'string') parts.push(b);
      else if (b && b.heading) parts.push(b.heading);
      else if (b && b.tip) parts.push(b.tip);
      else if (b && b.caption) parts.push(b.caption);
      else if (b && Array.isArray(b.list)) parts.push(b.list.join(' '));
    });
    const words = parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 180));
    return `${mins} min read`;
  }

  function createFigure(src, alt, caption, className) {
    const fig = document.createElement('figure');
    fig.className = className;

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    fig.append(img);

    if (caption) {
      const cap = document.createElement('figcaption');
      cap.textContent = String(caption);
      fig.append(cap);
    }
    return fig;
  }

  const setExpanded = (post, open) => {
    post.classList.toggle('expanded', open);
    const read = $('.read-more', post);
    if (read) {
      read.textContent = open ? 'Show less' : 'Read more…';
      read.setAttribute('aria-expanded', String(open));
    }
  };

  const rawPosts = Array.isArray(window.TPD_POSTS) ? [...window.TPD_POSTS] : [];
  rawPosts.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  list.replaceChildren();

  const posts = rawPosts.map((item) => {
    const article = document.createElement('article');
    article.className = 'post';
    article.id = item.id || '';
    article.dataset.date = item.date || '';
    article.dataset.category = item.category || 'General';
    article.dataset.tags = Array.isArray(item.tags) ? item.tags.join(' ') : '';

    // Header
    const head = document.createElement('div');
    head.className = 'post-head';

    const img = document.createElement('img');
    img.src = 'assets/tpd-logo.svg';
    img.alt = '';
    img.width = 48;
    img.height = 48;

    const authorWrap = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = 'The Privacy Desk';
    const handle = document.createElement('p');
    handle.className = 'muted small';
    handle.textContent = `@theprivacydesk · ${calcReadTime(item)}`;
    authorWrap.append(strong, handle);

    const time = document.createElement('time');
    time.className = 'post-date';
    time.dateTime = item.date || '';
    time.textContent = formatDate(item.date);

    head.append(img, authorWrap, time);

    // Category & Title
    const cat = document.createElement('p');
    cat.className = 'post-category';
    cat.textContent = (item.category || 'General').toUpperCase();

    const h2 = document.createElement('h2');
    h2.textContent = item.title || 'Untitled';

    // Optional Cover Image
    let coverFig = null;
    if (item.image) {
      coverFig = createFigure(
        item.image,
        item.imageAlt || item.title || '',
        item.imageCaption || '',
        'post-cover'
      );
    }

    // Excerpt & Rich Full Content
    const excerpt = document.createElement('p');
    excerpt.className = 'excerpt';
    const full = document.createElement('div');
    full.className = 'full';
    full.id = (item.id || 'post') + '-full';

    const excerptText = String(item.excerpt || '').trim();
    const words = excerptText ? excerptText.split(/\s+/) : [];
    if (words.length > LIMIT) {
      excerpt.textContent = words.slice(0, LIMIT).join(' ') + '…';
      const cont = document.createElement('p');
      cont.textContent = words.slice(LIMIT).join(' ');
      full.append(cont);
    } else {
      excerpt.textContent = excerptText;
    }

    const blocks = Array.isArray(item.content) ? item.content : item.content ? [item.content] : [];
    blocks.forEach((block) => {
      if (typeof block === 'string') {
        const p = document.createElement('p');
        p.textContent = block;
        full.append(p);
      } else if (block && typeof block === 'object') {
        if (block.heading) {
          const h3 = document.createElement('h3');
          h3.className = 'post-subhead';
          h3.textContent = String(block.heading);
          full.append(h3);
        }
        if (block.image) {
          full.append(
            createFigure(
              block.image,
              block.alt || block.caption || item.title || '',
              block.caption || '',
              'post-inline-figure'
            )
          );
        }
        if (Array.isArray(block.list)) {
          const ul = document.createElement('ul');
          ul.className = 'res-guide-list';
          block.list.forEach((liText) => {
            const li = document.createElement('li');
            li.textContent = String(liText);
            ul.append(li);
          });
          full.append(ul);
        }
        if (block.tip) {
          const tip = document.createElement('div');
          tip.className = 'post-tip';
          tip.textContent = 'Tip: ' + String(block.tip);
          full.append(tip);
        }
      }
    });

    // Tags
    let tagRow = null;
    if (Array.isArray(item.tags) && item.tags.length) {
      tagRow = document.createElement('div');
      tagRow.className = 'post-tags';
      item.tags.forEach((tg) => {
        const sp = document.createElement('span');
        sp.className = 'tag-badge';
        sp.textContent = '#' + tg;
        tagRow.append(sp);
      });
    }

    // Actions
    const actions = document.createElement('div');
    actions.className = 'post-actions';

    if (full.childNodes.length > 0) {
      const read = document.createElement('button');
      read.className = 'read-more';
      read.type = 'button';
      read.textContent = 'Read more…';
      read.setAttribute('aria-expanded', 'false');
      read.setAttribute('aria-controls', full.id);
      read.addEventListener('click', () => {
        setExpanded(article, !article.classList.contains('expanded'));
      });
      actions.append(read);
    }

    const share = document.createElement('button');
    share.className = 'share-post';
    share.type = 'button';
    share.textContent = 'Share';
    let resetTimer;
    share.addEventListener('click', async () => {
      const url = location.href.split('#')[0] + '#' + article.id;
      try {
        if (navigator.share) {
          await navigator.share({ title: item.title || document.title, url });
        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          share.textContent = 'Copied';
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            share.textContent = 'Share';
          }, 2000);
        }
      } catch (e) {}
    });
    actions.append(share);

    article.append(head, cat, h2);
    if (coverFig) article.append(coverFig);
    article.append(excerpt, full);
    if (tagRow) article.append(tagRow);
    article.append(actions);
    list.append(article);
    return article;
  });

  // Category filter chips
  const categories = ['All', ...new Set(posts.map((p) => p.dataset.category).filter(Boolean))];
  chips.replaceChildren();
  categories.forEach((name) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (name === 'All' ? ' selected' : '');
    b.dataset.category = name;
    b.textContent = name;
    b.addEventListener('click', () => {
      category = name;
      $$('button', chips).forEach((x) => x.classList.toggle('selected', x === b));
      render();
    });
    chips.append(b);
  });

  function searchableText(post) {
    return [
      post.dataset.category || '',
      post.dataset.tags || '',
      $('h2', post)?.textContent || '',
      $('.excerpt', post)?.textContent || '',
      $('.full', post)?.textContent || '',
    ]
      .join(' ')
      .toLowerCase();
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    posts.forEach((p) => {
      const match = (category === 'All' || p.dataset.category === category) && (!q || searchableText(p).includes(q));
      p.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  }

  function openHashTarget() {
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const target = posts.find((p) => p.id === id);
    if (target) {
      setExpanded(target, true);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  search.addEventListener('input', render);
  window.addEventListener('hashchange', openHashTarget);
  render();
  openHashTarget();
})();
