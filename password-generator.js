(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const WORDS = [
    'amber','anchor','atlas','aurora','bamboo','beacon','breeze','canyon','cedar','cipher',
    'cobalt','comet','compass','coral','crystal','cypress','delta','drift','echo','ember',
    'falcon','fern','flint','forest','frost','glacier','granite','harbor','horizon','indigo',
    'island','ivory','jasper','juniper','kestrel','lagoon','lantern','laurel','lunar','maple',
    'meadow','meteor','mist','nebula','noble','nordic','oak','obsidian','olive','onyx',
    'opal','orbit','osprey','pebble','phoenix','pine','pixel','prism','quartz','raven',
    'reef','ridge','river','saffron','sierra','signal','silver','slate','solstice','spark',
    'spruce','starlight','summit','timber','topaz','tundra','umber','valley','velvet','vertex',
    'voyage','willow','zephyr','zenith','acorn','alpine','bison','cactus','clover','dune',
    'fjord','geyser','grove','haven','iris','kelp','lichen','lotus','mango','nectar'
  ];

  let mode = 'random';
  let currentPassword = '';
  let lastBulk = [];

  function randInt(max) {
    const a = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    do {
      crypto.getRandomValues(a);
    } while (a[0] >= limit);
    return a[0] % max;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function colorizePassword(pw) {
    return [...pw]
      .map((ch) => {
        if (/[A-Z]/.test(ch)) return `<span class="ch-upper">${escapeHtml(ch)}</span>`;
        if (/[0-9]/.test(ch)) return `<span class="ch-num">${escapeHtml(ch)}</span>`;
        if (/[^A-Za-z0-9]/.test(ch)) return `<span class="ch-sym">${escapeHtml(ch)}</span>`;
        return `<span class="ch-lower">${escapeHtml(ch)}</span>`;
      })
      .join('');
  }

  function formatCrackTime(seconds) {
    if (seconds < 1) return 'Instantly';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    const mins = seconds / 60;
    if (mins < 60) return `${Math.round(mins)} minutes`;
    const hours = mins / 60;
    if (hours < 24) return `${Math.round(hours)} hours`;
    const days = hours / 24;
    if (days < 365) return `${Math.round(days)} days`;
    const years = days / 365.25;
    if (years < 100) return `${Math.round(years)} years`;
    if (years < 1000) return 'Centuries';
    if (years < 1e6) return 'Thousands of years';
    if (years < 1e9) return 'Millions of years';
    return 'Billions of years+';
  }

  function filterExcluded(str, excluded) {
    if (!excluded) return str;
    const ban = new Set([...excluded]);
    return [...str].filter((c) => !ban.has(c)).join('');
  }

  function buildOneRandom() {
    const noAmbig = $('#pg-ambig').checked;
    const excluded = $('#pg-exclude')?.value || '';
    const lower = filterExcluded(noAmbig ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz', excluded);
    const upper = filterExcluded(noAmbig ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', excluded);
    const nums = filterExcluded(noAmbig ? '23456789' : '0123456789', excluded);
    const syms = filterExcluded('!@#$%^&*-_=+?', excluded);

    const sets = [];
    if ($('#pg-lower').checked && lower) sets.push(lower);
    if ($('#pg-upper').checked && upper) sets.push(upper);
    if ($('#pg-number').checked && nums) sets.push(nums);
    if ($('#pg-symbol').checked && syms) sets.push(syms);
    if (!sets.length) {
      $('#pg-lower').checked = true;
      sets.push(lower || 'abcdefghijklmnopqrstuvwxyz');
    }

    const len = Number($('#pg-length').value);
    const all = sets.join('');
    const chars = sets.map((s) => s[randInt(s.length)]);
    while (chars.length < len) chars.push(all[randInt(all.length)]);
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return { value: chars.join(''), entropy: len * Math.log2(all.length) };
  }

  function buildOneMemorable() {
    const count = Number($('#pg-words').value);
    const sep = $('#pg-sep').value;
    const cap = $('#pg-cap').checked;
    const addNum = $('#pg-mem-num').checked;
    const parts = [];
    for (let i = 0; i < count; i++) {
      let w = WORDS[randInt(WORDS.length)];
      if (cap) w = w[0].toUpperCase() + w.slice(1);
      parts.push(w);
    }
    if (addNum) parts[randInt(parts.length)] += String(10 + randInt(90));
    const entropy = count * Math.log2(WORDS.length) + (addNum ? Math.log2(90) : 0) + (cap ? count : 0);
    return { value: parts.join(sep), entropy };
  }

  function buildOnePin() {
    const len = Number($('#pg-pin-len')?.value || 6);
    let out = '';
    for (let i = 0; i < len; i++) out += String(randInt(10));
    return { value: out, entropy: len * Math.log2(10) };
  }

  function buildOneToken() {
    const bytes = Number($('#pg-token-bytes')?.value || 32);
    const fmt = $('#pg-token-fmt')?.value || 'hex';
    const arr = new Uint8Array(bytes);
    crypto.getRandomValues(arr);
    let val = '';
    if (fmt === 'base64url') {
      let bin = '';
      arr.forEach((b) => (bin += String.fromCharCode(b)));
      val = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } else {
      val = [...arr].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    return { value: val, entropy: bytes * 8 };
  }

  function buildOne() {
    if (mode === 'memorable') return buildOneMemorable();
    if (mode === 'pin') return buildOnePin();
    if (mode === 'token') return buildOneToken();
    return buildOneRandom();
  }

  function updateGauge(entropy) {
    const score = Math.min(100, Math.round((entropy / 100) * 100));
    const arc = $('#pg-gauge-arc');
    const totalLen = 220;
    const offset = totalLen - (totalLen * Math.max(6, score)) / 100;
    arc.style.strokeDashoffset = String(offset);

    let label = 'Weak';
    let color = '#e5534b';
    if (entropy >= 80) {
      label = 'Very Strong';
      color = '#1fb874';
    } else if (entropy >= 60) {
      label = 'Strong';
      color = '#27c281';
    } else if (entropy >= 45) {
      label = 'Good';
      color = '#d9a441';
    } else if (entropy >= 32) {
      label = 'Fair';
      color = '#e07a3d';
    }

    arc.style.stroke = color;
    const badge = $('#pg-score-badge');
    badge.textContent = label;
    badge.style.background = color;

    const guesses = Math.pow(2, entropy) / 2;
    const seconds = guesses / 1e10;
    $('#pg-crack-time').textContent = formatCrackTime(seconds);
    $('#pg-entropy-bits').textContent = `${Math.round(entropy)} bits of entropy`;
  }

  function generate(announce = false) {
    const res = buildOne();
    currentPassword = res.value;
    $('#pg-display').innerHTML = colorizePassword(currentPassword);
    updateGauge(res.entropy);
    if (announce) $('#pg-status').textContent = 'New credential generated locally.';
  }

  function generateBulk() {
    const list = $('#pg-bulk-list');
    list.replaceChildren();
    lastBulk = [];
    for (let i = 0; i < 5; i++) {
      const res = buildOne();
      lastBulk.push(res.value);
      const row = document.createElement('div');
      row.className = 'bulk-row';
      const code = document.createElement('code');
      code.innerHTML = colorizePassword(res.value);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => copyText(res.value, btn));
      row.append(code, btn);
      list.append(row);
    }
    $('#pg-bulk-wrap').hidden = false;
  }

  async function copyText(text, btn) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      $('#pg-status').textContent = 'Copied to clipboard.';
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    } catch (e) {
      $('#pg-status').textContent = 'Copy failed — select manually.';
    }
  }

  $$('[data-pg-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.pgMode;
      $$('[data-pg-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $('#pg-random-opts').hidden = mode !== 'random';
      $('#pg-mem-opts').hidden = mode !== 'memorable';
      if ($('#pg-pin-opts')) $('#pg-pin-opts').hidden = mode !== 'pin';
      if ($('#pg-token-opts')) $('#pg-token-opts').hidden = mode !== 'token';
      generate(false);
    });
  });

  $('#pg-length').addEventListener('input', (e) => {
    $('#pg-length-out').textContent = e.target.value;
    generate(false);
  });
  $('#pg-words').addEventListener('input', (e) => {
    $('#pg-words-out').textContent = e.target.value;
    generate(false);
  });
  if ($('#pg-pin-len')) {
    $('#pg-pin-len').addEventListener('input', (e) => {
      $('#pg-pin-out').textContent = e.target.value;
      generate(false);
    });
  }
  if ($('#pg-token-bytes')) {
    $('#pg-token-bytes').addEventListener('change', () => generate(false));
  }
  if ($('#pg-token-fmt')) {
    $('#pg-token-fmt').addEventListener('change', () => generate(false));
  }
  if ($('#pg-exclude')) {
    $('#pg-exclude').addEventListener('input', () => generate(false));
  }

  ['#pg-lower', '#pg-upper', '#pg-number', '#pg-symbol', '#pg-ambig', '#pg-cap', '#pg-mem-num', '#pg-sep'].forEach(
    (sel) => $(sel)?.addEventListener('change', () => generate(false))
  );

  $('#pg-regen').addEventListener('click', () => generate(true));
  $('#pg-copy').addEventListener('click', (e) => copyText(currentPassword, e.currentTarget));
  $('#pg-bulk-btn').addEventListener('click', generateBulk);

  const exportBtn = $('#pg-bulk-export');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      if (!lastBulk.length) return;
      const blob = new Blob([lastBulk.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'generated-passwords.txt';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  generate(false);
})();
