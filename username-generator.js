(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const POOLS = {
    balanced: {
      a: ['amber','brisk','calm','clever','cosmic','crystal','daring','echo','frost','gentle','hidden','lunar','mellow','noble','quiet','silver','steady','swift','velvet','vivid'],
      b: ['atlas','bloom','cipher','comet','drift','ember','fern','harbor','maple','orbit','pixel','raven','river','signal','summit','willow','zenith','beacon','harbor','meadow'],
    },
    professional: {
      a: ['clear','bright','north','prime','solid','true','urban','wise','logic','focus','civic','core','direct','modern','plain','sharp','sound','trust'],
      b: ['desk','brief','craft','field','frame','guide','index','ledger','line','mark','metric','note','point','press','scope','studio','works','vault'],
    },
    creative: {
      a: ['astral','azure','dream','echo','glimmer','indigo','moon','nova','opal','prism','saffron','solstice','starlight','velvet','whisper','wonder'],
      b: ['aurora','breeze','canyon','cascade','cloud','feather','fjord','horizon','lagoon','lantern','mirage','nebula','oasis','ripple','spark','zephyr'],
    },
    stealth: {
      a: ['ash','blank','cold','dark','dusk','ghost','gray','hush','mist','mute','null','pale','shade','silent','slate','void'],
      b: ['bit','cell','code','dot','flux','grid','hash','key','link','mask','node','path','ping','port','root','trace'],
    },
    tech: {
      a: ['async','binary','crypto','cyber','delta','hyper','kernel','lambda','matrix','micro','nano','packet','proto','quantum','scalar','vector'],
      b: ['array','buffer','cache','daemon','engine','kernel','layer','module','parser','proxy','router','schema','socket','stack','stream','token'],
    },
  };

  let current = '';

  function randInt(max) {
    const a = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    do {
      crypto.getRandomValues(a);
    } while (a[0] >= limit);
    return a[0] % max;
  }

  function formatCase(word, mode) {
    if (!word) return '';
    if (mode === 'title') return word[0].toUpperCase() + word.slice(1).toLowerCase();
    return word.toLowerCase();
  }

  function makeSuffix(digits) {
    if (digits <= 0) return '';
    const min = Math.pow(10, digits - 1);
    const span = Math.pow(10, digits) - min;
    return String(min + randInt(span));
  }

  function buildOne() {
    const style = $('#un-style').value;
    const sep = $('#un-sep').value;
    const digits = Number($('#un-digits').value);
    const casing = $('#un-case').value;
    const custom = ($('#un-keyword').value || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 14);

    const pool = POOLS[style] || POOLS.balanced;
    let first = custom || pool.a[randInt(pool.a.length)];
    let second = pool.b[randInt(pool.b.length)];
    const suffix = makeSuffix(digits);

    if (casing === 'camel') {
      first = first.toLowerCase();
      second = second[0].toUpperCase() + second.slice(1).toLowerCase();
      return first + second + (suffix ? sep + suffix : '');
    }

    const parts = [formatCase(first, casing), formatCase(second, casing)];
    if (suffix) parts.push(suffix);
    return parts.join(sep);
  }

  async function copyVal(text, btn) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      $('#un-status').textContent = `Copied "${text}" to clipboard.`;
      setTimeout(() => (btn.textContent = orig), 1600);
    } catch (e) {
      $('#un-status').textContent = 'Copy failed — select manually.';
    }
  }

  function render(announce = false) {
    current = buildOne();
    $('#un-display').textContent = current;
    $('#un-len-note').textContent = `${current.length} characters · Safe for most platforms (X, GitHub, Instagram, Reddit)`;

    const grid = $('#un-batch');
    grid.replaceChildren();
    const seen = new Set([current]);
    let tries = 0;
    while (seen.size < 9 && tries < 40) {
      tries++;
      const candidate = buildOne();
      if (seen.has(candidate)) continue;
      seen.add(candidate);
      const row = document.createElement('div');
      row.className = 'bulk-row';
      const code = document.createElement('code');
      code.textContent = candidate;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => copyVal(candidate, btn));
      row.append(code, btn);
      grid.append(row);
    }

    if (announce) $('#un-status').textContent = 'Generated fresh usernames locally.';
  }

  ['#un-style', '#un-sep', '#un-digits', '#un-case'].forEach((s) => $(s).addEventListener('change', () => render(false)));
  $('#un-keyword').addEventListener('input', () => render(false));
  $('#un-regen').addEventListener('click', () => render(true));
  $('#un-copy').addEventListener('click', (e) => copyVal(current, e.currentTarget));

  render(false);
})();
