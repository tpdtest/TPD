(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const PRESETS = ['shopping', 'banking', 'social', 'travel', 'newsletters', 'trials', 'streaming', 'work'];

  function randTag(len = 4) {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let out = '';
    for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
    return out;
  }

  function cleanLabel(raw) {
    let s = (raw || '').trim().toLowerCase();
    // If user pasted a URL, extract hostname
    if (/^https?:\/\//.test(s) || s.includes('/')) {
      try {
        const u = new URL(/^https?:\/\//.test(s) ? s : 'https://' + s);
        s = u.hostname.replace(/^www\./, '').split('.')[0];
      } catch (e) {}
    }
    return s.replace(/[^a-z0-9._-]/g, '').slice(0, 28);
  }

  function parseBaseEmail() {
    const raw = ($('#ea-email').value || '').trim();
    const parts = raw.split('@');
    if (parts.length !== 2 || !parts[0] || !parts[1].includes('.')) return null;
    const local = parts[0].split('+')[0];
    return { local, domain: parts[1].toLowerCase() };
  }

  async function copyVal(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      $('#ea-status').textContent = `Copied ${text}`;
      setTimeout(() => (btn.textContent = orig), 1600);
    } catch (e) {}
  }

  function makeDotVariations(local, domain, maxCount = 6) {
    const clean = local.replace(/\./g, '');
    if (clean.length < 3) return [];
    const results = new Set();
    const maxMasks = Math.min(1 << Math.min(clean.length - 1, 10), 256);
    for (let mask = 1; mask < maxMasks && results.size < maxCount; mask++) {
      let out = clean[0];
      for (let i = 1; i < clean.length; i++) {
        if (i - 1 < 10 && (mask & (1 << (i - 1)))) out += '.';
        out += clean[i];
      }
      results.add(`${out}@${domain}`);
    }
    return [...results];
  }

  function render() {
    const parsed = parseBaseEmail();
    const label = cleanLabel($('#ea-site').value) || 'example';
    const addRand = $('#ea-rand').checked;

    if (!parsed) {
      $('#ea-display').textContent = 'Enter a valid email address above';
      $('#ea-preset-list').replaceChildren();
      $('#ea-dot-wrap').hidden = true;
      return;
    }

    const suffix = addRand ? `${label}.${randTag(4)}` : label;
    const primary = `${parsed.local}+${suffix}@${parsed.domain}`;
    $('#ea-display').textContent = primary;

    // Provider compatibility hint
    const knownPlus = /(gmail|googlemail|proton|protonmail|pm\.me|outlook|hotmail|live|icloud|me\.com|fastmail|tuta|yahoo)/i.test(
      parsed.domain
    );
    $('#ea-provider-note').textContent = knownPlus
      ? `Great: ${parsed.domain} supports +subaddressing (delivering straight to your inbox).`
      : `Note: Most modern providers support +aliases — send yourself a quick test email to confirm ${parsed.domain} delivers it.`;

    // Preset list
    const list = $('#ea-preset-list');
    list.replaceChildren();
    PRESETS.forEach((cat) => {
      const addr = `${parsed.local}+${addRand ? cat + '.' + randTag(3) : cat}@${parsed.domain}`;
      const row = document.createElement('div');
      row.className = 'bulk-row';
      const code = document.createElement('code');
      code.textContent = addr;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => copyVal(addr, btn));
      row.append(code, btn);
      list.append(row);
    });

    // Gmail Dot-Trick variations
    const isGmail = parsed.domain === 'gmail.com' || parsed.domain === 'googlemail.com';
    const dotWrap = $('#ea-dot-wrap');
    if (isGmail) {
      const dots = makeDotVariations(parsed.local, parsed.domain, 6);
      const dotList = $('#ea-dot-list');
      dotList.replaceChildren();
      dots.forEach((d) => {
        const row = document.createElement('div');
        row.className = 'bulk-row';
        const code = document.createElement('code');
        code.textContent = d;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-sm';
        btn.textContent = 'Copy';
        btn.addEventListener('click', () => copyVal(d, btn));
        row.append(code, btn);
        dotList.append(row);
      });
      dotWrap.hidden = dots.length === 0;
    } else {
      dotWrap.hidden = true;
    }
  }

  ['#ea-email', '#ea-site'].forEach((s) => $(s).addEventListener('input', render));
  $('#ea-rand').addEventListener('change', render);
  $('#ea-regen').addEventListener('click', render);
  $('#ea-copy').addEventListener('click', (e) => {
    const val = $('#ea-display').textContent;
    if (val.includes('@')) copyVal(val, e.currentTarget);
  });

  render();
})();
