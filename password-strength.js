(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const COMMON = new Set([
    'password','123456','12345678','123456789','qwerty','abc123','111111','admin',
    'letmein','welcome','monkey','dragon','baseball','football','iloveyou','trustno1',
    'sunshine','master','123123','654321','superman','batman','passw0rd','p@ssword',
    'bangladesh','dhaka123','1234567890','qwerty123','zaq12wsx','000000'
  ]);

  const WALKS = ['qwerty', 'asdfgh', 'zxcvbn', '123456', '654321', 'abcdef', '098765', 'qazwsx'];

  function formatTime(sec) {
    if (sec < 0.001) return 'Instantly (< 1 ms)';
    if (sec < 1) return 'Under 1 second';
    if (sec < 60) return `${Math.round(sec)} seconds`;
    const m = sec / 60;
    if (m < 60) return `${Math.round(m)} minutes`;
    const h = m / 60;
    if (h < 24) return `${Math.round(h)} hours`;
    const d = h / 24;
    if (d < 365) return `${Math.round(d)} days`;
    const y = d / 365.25;
    if (y < 100) return `${Math.round(y)} years`;
    if (y < 1000) return `${Math.round(y / 100)} centuries`;
    if (y < 1e6) return `${Math.round(y / 1000).toLocaleString()} thousand years`;
    if (y < 1e9) return `${Math.round(y / 1e6).toLocaleString()} million years`;
    return 'Billions of years+';
  }

  function analyze(pw) {
    const arc = $('#ps-gauge-arc');
    const badge = $('#ps-badge');
    const findings = $('#ps-findings');
    findings.replaceChildren();

    if (!pw) {
      arc.style.strokeDashoffset = '220';
      arc.style.stroke = 'var(--line)';
      badge.textContent = 'Enter a password';
      badge.style.background = 'var(--panel2)';
      badge.style.color = 'var(--text)';
      $('#ps-entropy').textContent = '0 bits';
      $('#ps-pool').textContent = '0 chars';
      $('#ps-unique').textContent = '0 / 0';
      $('#ps-t-online').textContent = '—';
      $('#ps-t-gpu').textContent = '—';
      $('#ps-t-cluster').textContent = '—';
      ['lower', 'upper', 'num', 'sym'].forEach((k) => $(`#ps-c-${k}`).classList.remove('ok'));
      return;
    }

    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasNum = /[0-9]/.test(pw);
    const hasSym = /[^A-Za-z0-9]/.test(pw);

    $(`#ps-c-lower`).classList.toggle('ok', hasLower);
    $(`#ps-c-upper`).classList.toggle('ok', hasUpper);
    $(`#ps-c-num`).classList.toggle('ok', hasNum);
    $(`#ps-c-sym`).classList.toggle('ok', hasSym);

    let pool = 0;
    if (hasLower) pool += 26;
    if (hasUpper) pool += 26;
    if (hasNum) pool += 10;
    if (hasSym) pool += 33;

    const uniqueCount = new Set(pw).size;
    let entropy = pw.length * Math.log2(Math.max(pool, 1));
    const warnings = [];
    const tips = [];

    const low = pw.toLowerCase();
    if (COMMON.has(low)) {
      entropy = Math.min(entropy, 10);
      warnings.push('Matches a very common leaked password.');
    }
    if (WALKS.some((w) => low.includes(w))) {
      entropy *= 0.65;
      warnings.push('Contains a predictable keyboard or number sequence.');
    }
    if (/(.)\1{2,}/.test(pw)) {
      entropy *= 0.78;
      warnings.push('Contains repeated consecutive characters (e.g. aaa, 111).');
    }
    if (/(19\d\d|20\d\d)/.test(pw)) {
      entropy *= 0.85;
      warnings.push('Contains a year or date pattern, which attackers try early.');
    }
    if (pw.length < 12) {
      tips.push('Use at least 12–16 characters for strong everyday accounts.');
    }
    if (!hasUpper || !hasLower) tips.push('Mix both uppercase and lowercase letters.');
    if (!hasNum) tips.push('Add numbers to expand the character pool.');
    if (!hasSym) tips.push('Add symbols (!@#$%^&*) for higher resistance against offline cracking.');
    if (uniqueCount < pw.length * 0.6) tips.push('Avoid repeating the same characters too often.');

    const score = Math.min(100, Math.round((entropy / 95) * 100));
    const totalLen = 220;
    arc.style.strokeDashoffset = String(totalLen - (totalLen * Math.max(6, score)) / 100);

    let label = 'Very Weak';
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
    } else if (entropy >= 28) {
      label = 'Weak';
      color = '#e07a3d';
    }

    arc.style.stroke = color;
    badge.textContent = `${label} (${score}/100)`;
    badge.style.background = color;
    badge.style.color = '#ffffff';

    const halfSpace = Math.pow(2, entropy) / 2;
    $('#ps-entropy').textContent = `${Math.round(entropy)} bits`;
    $('#ps-pool').textContent = `${pool} chars`;
    $('#ps-unique').textContent = `${uniqueCount} / ${pw.length}`;
    $('#ps-t-online').textContent = formatTime(halfSpace / 100);
    $('#ps-t-gpu').textContent = formatTime(halfSpace / 1e10);
    $('#ps-t-cluster').textContent = formatTime(halfSpace / 1e12);

    if (!warnings.length && !tips.length) {
      const li = document.createElement('li');
      li.className = 'finding-ok';
      li.textContent = 'Excellent! No obvious weaknesses detected — strong length and high character diversity.';
      findings.append(li);
    } else {
      warnings.forEach((w) => {
        const li = document.createElement('li');
        li.className = 'finding-warn';
        li.textContent = w;
        findings.append(li);
      });
      tips.forEach((t) => {
        const li = document.createElement('li');
        li.className = 'finding-tip';
        li.textContent = t;
        findings.append(li);
      });
    }
  }

  $('#ps-input').addEventListener('input', (e) => analyze(e.target.value));
  $('#ps-toggle').addEventListener('click', (e) => {
    const inp = $('#ps-input');
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    e.currentTarget.textContent = show ? 'Hide' : 'Show';
  });
  $('#ps-clear').addEventListener('click', () => {
    $('#ps-input').value = '';
    analyze('');
  });

  analyze('');
})();
