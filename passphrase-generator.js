(() => {
  const $ = (s, r = document) => r.querySelector(s);

  // 256 curated, distinct, easy-to-type English words (8 bits of entropy per word)
  const WORDS = [
    'acorn','agate','alder','almond','alpine','amber','anchor','anise','anvil','apple',
    'apricot','arbor','archer','arctic','arrow','aspen','aster','atlas','atoll','aurora',
    'autumn','badge','baker','ballet','bamboo','banjo','banyan','barley','barrel','basalt',
    'basket','beacon','beaver','beech','beetle','berry','birch','bison','blanket','blossom',
    'bobcat','boulder','bramble','branch','breeze','bridge','brigade','bronze','brook','buckeye',
    'buffalo','bugle','bundle','burlap','button','cabin','cactus','calico','camel','camera',
    'canopy','canvas','canyon','caper','carbon','cardinal','caribou','carpet','carrot','cascade',
    'cashew','castle','cavern','cedar','celery','cellar','chalk','chariot','cherry','chestnut',
    'chime','chisel','cider','cinder','cipher','circle','citron','citrus','claret','clarinet',
    'cliff','clover','cobalt','cobble','cocoa','coconut','coffee','comet','compass','condor',
    'conifer','copper','coral','cornet','cotton','cougar','courtyard','cradle','crane','crater',
    'crayon','creek','crest','cricket','crimson','crocus','crown','crystal','cumin','cupola',
    'current','curtain','cushion','cypress','dagger','dahlia','daisy','dancer','dapple','dawn',
    'delta','desert','dewdrop','diamond','diatom','dinghy','dolphin','domino','donkey','dormer',
    'dragon','drifter','drizzle','drumlin','dugout','dune','eagle','earthen','easel','ebony',
    'echo','eclipse','eddy','egret','elder','elmwood','ember','emerald','empire','enamel',
    'engine','ermine','estuary','evening','fable','falcon','fallow','fathom','feather','fennel',
    'ferret','ferry','fescue','fiddle','field','figment','filbert','finch','firkin','fjord',
    'flagon','flame','flannel','flint','floret','flute','foothill','forest','forge','fossil',
    'fountain','foxglove','fresco','frigate','frond','frost','funnel','furlong','gable','galaxy',
    'galleon','galley','gander','garden','garland','garnet','gasket','gazelle','gecko','geyser',
    'gibbon','ginger','ginkgo','glacier','glade','glimmer','goblet','gopher','gorge','gossamer',
    'granite','gravel','grebe','griddle','griffin','grotto','grouse','grove','guinea','gully',
    'halcyon','hamlet','hammock','harbor','harvest','hatchet','haven','hawthorn','hazel','heather',
    'hemlock','herald','heron','hickory','hilltop','hollow','honey','horizon','hornet','hummock',
    'ibex','icicle','iguana','indigo','inlet','iris','ironwood','island','ivory','jackal'
  ];

  const SYMBOLS = '!@#$%&*+=?';
  let current = '';

  function randInt(max) {
    const a = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    do {
      crypto.getRandomValues(a);
    } while (a[0] >= limit);
    return a[0] % max;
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

  function buildOne() {
    const count = Number($('#pp-count').value);
    const sepMode = $('#pp-sep').value;
    const capMode = $('#pp-cap').value;
    const addNum = $('#pp-num').checked;
    const addSym = $('#pp-sym').checked;

    const chosen = [];
    const upperIdx = randInt(count);
    for (let i = 0; i < count; i++) {
      let w = WORDS[randInt(WORDS.length)];
      if (capMode === 'title') w = w[0].toUpperCase() + w.slice(1);
      else if (capMode === 'upper') w = w.toUpperCase();
      else if (capMode === 'random' && i === upperIdx) w = w.toUpperCase();
      chosen.push(w);
    }

    if (addNum) {
      const idx = randInt(count);
      chosen[idx] += String(10 + randInt(90));
    }
    if (addSym) {
      const idx = randInt(count);
      chosen[idx] += SYMBOLS[randInt(SYMBOLS.length)];
    }

    const sep = sepMode === 'rand-num' ? String(randInt(10)) : sepMode;
    const phrase = chosen.join(sep);

    // Entropy calculation
    let entropy = count * Math.log2(WORDS.length);
    if (addNum) entropy += Math.log2(90 * count);
    if (addSym) entropy += Math.log2(SYMBOLS.length * count);
    if (capMode === 'random') entropy += Math.log2(count);
    if (sepMode === 'rand-num') entropy += Math.log2(10);

    return { phrase, chosen, sep, entropy };
  }

  function updateGauge(entropy) {
    const score = Math.min(100, Math.round((entropy / 85) * 100));
    const arc = $('#pp-gauge-arc');
    const totalLen = 220;
    arc.style.strokeDashoffset = String(totalLen - (totalLen * Math.max(6, score)) / 100);

    let label = 'Weak';
    let color = '#e5534b';
    if (entropy >= 70) {
      label = 'Very Strong';
      color = '#1fb874';
    } else if (entropy >= 52) {
      label = 'Strong';
      color = '#27c281';
    } else if (entropy >= 38) {
      label = 'Good';
      color = '#d9a441';
    } else if (entropy >= 28) {
      label = 'Fair';
      color = '#e07a3d';
    }

    arc.style.stroke = color;
    const badge = $('#pp-badge');
    badge.textContent = label;
    badge.style.background = color;

    const seconds = (Math.pow(2, entropy) / 2) / 1e10;
    $('#pp-crack').textContent = formatCrackTime(seconds);
    $('#pp-entropy').textContent = `${Math.round(entropy)} bits of entropy (${WORDS.length}-word Diceware list)`;
  }

  function renderDisplay(chosen, sep) {
    const el = $('#pp-display');
    el.replaceChildren();
    chosen.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = i % 2 === 0 ? 'ch-lower' : 'ch-upper';
      span.textContent = word;
      el.append(span);
      if (i < chosen.length - 1) {
        const s = document.createElement('span');
        s.className = 'ch-sym';
        s.textContent = sep;
        el.append(s);
      }
    });
  }

  async function copyVal(text, btn) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      $('#pp-status').textContent = 'Passphrase copied to clipboard.';
      setTimeout(() => (btn.textContent = orig), 1600);
    } catch (e) {
      $('#pp-status').textContent = 'Copy failed — select manually.';
    }
  }

  function generate(announce = false) {
    const res = buildOne();
    current = res.phrase;
    renderDisplay(res.chosen, res.sep);
    updateGauge(res.entropy);
    if (announce) $('#pp-status').textContent = 'New passphrase generated locally.';
  }

  function generateBulk() {
    const list = $('#pp-bulk-list');
    list.replaceChildren();
    for (let i = 0; i < 5; i++) {
      const res = buildOne();
      const row = document.createElement('div');
      row.className = 'bulk-row';
      const code = document.createElement('code');
      code.textContent = res.phrase;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => copyVal(res.phrase, btn));
      row.append(code, btn);
      list.append(row);
    }
    $('#pp-bulk-wrap').hidden = false;
  }

  $('#pp-count').addEventListener('input', (e) => {
    $('#pp-count-out').textContent = e.target.value;
    generate(false);
  });
  ['#pp-sep', '#pp-cap', '#pp-num', '#pp-sym'].forEach((s) => $(s).addEventListener('change', () => generate(false)));
  $('#pp-regen').addEventListener('click', () => generate(true));
  $('#pp-copy').addEventListener('click', (e) => copyVal(current, e.currentTarget));
  $('#pp-bulk-btn').addEventListener('click', generateBulk);

  generate(false);
})();
