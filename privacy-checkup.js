(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const STORAGE_KEY = 'tpd-privacy-checkup-v1';

  const DOMAINS = [
    {
      title: '1. Accounts & Passwords',
      items: [
        { id: 'pw-mgr', weight: 8, text: 'I use a dedicated open-source password manager (Bitwarden, Proton Pass, or KeePassXC).', link: '../resources.html#cat-passwords', action: 'Set up Bitwarden or Proton Pass' },
        { id: 'pw-uniq', weight: 7, text: 'Every important account has a unique 16+ character password or passphrase.', link: 'password-generator.html', action: 'Replace reused passwords with our Password Generator' },
        { id: 'pw-2fa', weight: 8, text: 'App-based 2FA (Ente Auth / Aegis) or a hardware key is enabled on email & banking.', link: '../resources.html#cat-passwords', action: 'Upgrade SMS 2FA to an authenticator app' }
      ]
    },
    {
      title: '2. Browsing & Search',
      items: [
        { id: 'br-priv', weight: 6, text: 'I browse with Firefox, Brave, LibreWolf, or Mullvad Browser instead of default Chrome.', link: '../resources.html#cat-browsers', action: 'Switch to Firefox + uBlock Origin or Brave' },
        { id: 'br-block', weight: 6, text: 'I block ads and third-party trackers with uBlock Origin or Brave Shields.', link: '../resources.html#cat-dns', action: 'Install uBlock Origin to stop ad trackers' },
        { id: 'br-search', weight: 5, text: 'My default search engine is private (DuckDuckGo, Startpage, Brave Search, or Kagi).', link: '../resources.html#cat-search', action: 'Switch default search to DuckDuckGo or Startpage' }
      ]
    },
    {
      title: '3. Messaging & Email',
      items: [
        { id: 'msg-e2ee', weight: 6, text: 'I use Signal, Element, Session, or SimpleX for sensitive conversations.', link: '../resources.html#cat-messaging', action: 'Move private chats to Signal' },
        { id: 'mail-enc', weight: 5, text: 'I use a privacy-first email provider (Proton Mail, Tuta, Fastmail, or Mailbox.org).', link: '../resources.html#cat-email', action: 'Create a Proton Mail or Tuta inbox' },
        { id: 'mail-alias', weight: 5, text: 'I use email aliases for shopping, newsletters, and untrusted sign-ups.', link: 'email-alias-helper.html', action: 'Start using email aliases to isolate leaks' }
      ]
    },
    {
      title: '4. Network & DNS',
      items: [
        { id: 'net-dns', weight: 6, text: 'Encrypted Private DNS (Quad9, NextDNS, or Mullvad DNS) is enabled on my phone/PC.', link: '../resources.html#cat-dns', action: 'Enable Quad9 or Mullvad Encrypted DNS' },
        { id: 'net-vpn', weight: 5, text: 'I use an audited no-logs VPN (Mullvad, Proton VPN, or IVPN) on public Wi-Fi.', link: '../resources.html#cat-vpn', action: 'Use Proton VPN or Mullvad on public Wi-Fi' },
        { id: 'net-url', weight: 4, text: 'I strip tracking parameters (utm, fbclid) before sharing links.', link: 'url-cleaner.html', action: 'Clean links with our URL Tracking Cleaner' }
      ]
    },
    {
      title: '5. Devices & Media',
      items: [
        { id: 'dev-perm', weight: 6, text: 'I audit phone permissions and disable personalized Ad IDs on Android/iOS.', link: '../resources.html#guides', action: 'Audit Location/Mic permissions & disable Ad ID' },
        { id: 'dev-exif', weight: 5, text: 'I strip GPS/EXIF metadata before sharing sensitive photos publicly.', link: 'photo-metadata-remover.html', action: 'Scrub GPS metadata using our EXIF Remover' },
        { id: 'dev-upd', weight: 6, text: 'Automatic OS and browser security updates are turned on across all devices.', link: '../resources.html#guides', action: 'Enable automatic OS and browser security updates' }
      ]
    },
    {
      title: '6. Backups & Verification',
      items: [
        { id: 'bk-enc', weight: 5, text: 'My cloud files and notes are end-to-end encrypted (Proton Drive, Filen, Cryptomator).', link: '../resources.html#cat-cloud', action: 'Encrypt sensitive cloud files with Proton Drive or Cryptomator' },
        { id: 'bk-321', weight: 4, text: 'I keep an offline encrypted backup of critical documents and 2FA recovery codes.', link: 'text-encryptor.html', action: 'Store an offline encrypted backup of recovery codes' },
        { id: 'bk-hash', weight: 3, text: 'I download security tools only from official sites and verify SHA-256 checksums.', link: 'file-hash-verifier.html', action: 'Verify critical installers with our File Hash Verifier' }
      ]
    }
  ];

  const ALL_ITEMS = DOMAINS.flatMap((d) => d.items);
  const MAX_WEIGHT = ALL_ITEMS.reduce((a, b) => a + b.weight, 0);

  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function updateScore() {
    let earned = 0;
    let count = 0;
    const missing = [];

    ALL_ITEMS.forEach((it) => {
      if (state[it.id]) {
        earned += it.weight;
        count++;
      } else {
        missing.push(it);
      }
    });

    const pct = Math.round((earned / MAX_WEIGHT) * 100);
    $('#pc-score-num').textContent = `${pct} / 100`;
    $('#pc-completed').textContent = `${count} of ${ALL_ITEMS.length} checks completed`;

    const arc = $('#pc-gauge-arc');
    const totalLen = 251;
    arc.style.strokeDashoffset = String(totalLen - (totalLen * Math.max(3, pct)) / 100);

    let label = 'High Exposure';
    let color = '#e5534b';
    if (pct >= 85) {
      label = 'Privacy Pro';
      color = '#1fb874';
    } else if (pct >= 65) {
      label = 'Strong Posture';
      color = '#27c281';
    } else if (pct >= 40) {
      label = 'Solid Start';
      color = '#d9a441';
    }
    arc.style.stroke = color;
    const badge = $('#pc-badge');
    badge.textContent = label;
    badge.style.background = color;

    const actionsList = $('#pc-actions');
    actionsList.replaceChildren();
    const topMissing = missing.sort((a, b) => b.weight - a.weight).slice(0, 4);
    if (!topMissing.length) {
      const li = document.createElement('li');
      li.className = 'finding-ok';
      li.textContent = 'Outstanding! You have completed all 18 privacy hygiene checks.';
      actionsList.append(li);
    } else {
      topMissing.forEach((it) => {
        const li = document.createElement('li');
        li.className = it.weight >= 7 ? 'finding-warn' : 'finding-tip';
        const a = document.createElement('a');
        a.href = it.link;
        a.textContent = it.action + ' →';
        li.append(a);
        actionsList.append(li);
      });
    }
  }

  function renderDomains() {
    const wrap = $('#pc-domains');
    wrap.replaceChildren();

    DOMAINS.forEach((dom) => {
      const card = document.createElement('div');
      card.className = 'studio-card';
      card.style.marginBottom = '18px';

      const h2 = document.createElement('h2');
      h2.style.fontSize = '1.2rem';
      h2.style.margin = '0 0 12px';
      h2.textContent = dom.title;
      card.append(h2);

      const list = document.createElement('div');
      list.className = 'pack-checklist';

      dom.items.forEach((it) => {
        const label = document.createElement('label');
        label.className = 'pack-check-row' + (state[it.id] ? ' is-done' : '');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!state[it.id];
        cb.addEventListener('change', () => {
          state[it.id] = cb.checked;
          label.classList.toggle('is-done', cb.checked);
          save();
          updateScore();
        });
        const span = document.createElement('span');
        span.textContent = it.text;
        label.append(cb, span);
        list.append(label);
      });

      card.append(list);
      wrap.append(card);
    });
  }

  $('#pc-export').addEventListener('click', () => {
    const lines = [
      'THE PRIVACY DESK — PERSONAL PRIVACY CHECKUP REPORT',
      `Generated locally: ${new Date().toISOString()}`,
      `Score: ${$('#pc-score-num').textContent} (${$('#pc-badge').textContent})`,
      '',
    ];
    DOMAINS.forEach((dom) => {
      lines.push(dom.title);
      dom.items.forEach((it) => {
        lines.push(`  [${state[it.id] ? 'x' : ' '}] ${it.text}`);
      });
      lines.push('');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'privacy-checkup-report.txt';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  $('#pc-reset').addEventListener('click', () => {
    state = {};
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    renderDomains();
    updateScore();
  });

  renderDomains();
  updateScore();
})();
