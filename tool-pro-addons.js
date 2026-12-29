/**
 * THE PRIVACY DESK — PRO TOOL ENHANCEMENTS (v4)
 * ============================================================
 * Modular client-side pro upgrades for all 10 privacy tools.
 * 100% local, zero network requests, zero tracking.
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const path = window.location.pathname;
  const slugMatch = path.match(/([a-z0-9-]+)\.html$/i);
  const slug = slugMatch ? slugMatch[1] : '';
  const main = $('#main');
  if (!main || !slug) return;

  function downloadText(content, filename, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (window.tpdToast) window.tpdToast(`Downloaded ${filename}`);
  }

  function insertProCard(title, badge, innerHtml) {
    const card = document.createElement('section');
    card.className = 'studio-card pro-addon-card';
    card.innerHTML = `
      <div class="pro-addon-head">
        <h2 class="pro-addon-title">${title}</h2>
        <span class="pro-addon-badge">${badge}</span>
      </div>
      ${innerHtml}`;
    const trust = main.querySelector('.privacy-note, .trust-note, .more-tools-bar');
    if (trust) main.insertBefore(card, trust);
    else main.append(card);
    return card;
  }

  function copyStr(str, label = 'Copied to clipboard') {
    if (!str) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(() => {
        if (window.tpdToast) window.tpdToast(label);
      }).catch(() => fallbackCopy(str, label));
    } else {
      fallbackCopy(str, label);
    }
  }

  function fallbackCopy(str, label) {
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      if (window.tpdToast) window.tpdToast(label);
    } catch (e) {}
  }

  // 1. PASSWORD GENERATOR PRO: Cryptographic PIN + Session History + Export .txt
  if (slug === 'password-generator') {
    const history = [];
    const card = insertProCard(
      'Pro Tools: Cryptographic PIN, Export & Session History',
      '100% Local RAM',
      `
      <div class="pro-two-col">
        <div class="pro-box">
          <h3>Cryptographic PIN Generator</h3>
          <p class="muted">Generate non-sequential numeric PINs for phones, banking, and hardware keys.</p>
          <div class="pro-inline-row">
            <label for="pro-pin-len">Digits: <strong id="pro-pin-len-out">6</strong></label>
            <input id="pro-pin-len" type="range" min="4" max="12" value="6">
          </div>
          <div class="pro-pin-out">
            <code id="pro-pin-val">------</code>
            <div class="pro-btn-group">
              <button class="btn" id="pro-pin-gen" type="button">New PIN</button>
              <button class="btn solid" id="pro-pin-copy" type="button">Copy PIN</button>
            </div>
          </div>
        </div>
        <div class="pro-box">
          <h3>Session History &amp; Export</h3>
          <p class="muted">Stored only in temporary page memory — automatically wiped when you close this tab.</p>
          <div id="pro-pg-hist" class="pro-hist-list"><span class="muted">Generate or copy passwords to track them here.</span></div>
          <div class="pro-btn-group" style="margin-top:12px">
            <button class="btn" id="pro-pg-export" type="button">Download .txt</button>
            <button class="btn" id="pro-pg-wipe" type="button">Wipe History</button>
          </div>
        </div>
      </div>`
    );

    function genPin(len) {
      const arr = new Uint32Array(len * 4);
      crypto.getRandomValues(arr);
      let pin = '';
      for (let i = 0; i < arr.length && pin.length < len; i++) {
        const d = String(arr[i] % 10);
        if (pin.length >= 2) {
          const a = Number(pin[pin.length - 2]);
          const b = Number(pin[pin.length - 1]);
          const c = Number(d);
          if ((b === a && c === b) || (b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) continue;
        }
        pin += d;
      }
      while (pin.length < len) pin += String(crypto.getRandomValues(new Uint32Array(1))[0] % 10);
      return pin;
    }

    const pinLen = $('#pro-pin-len', card);
    const pinOut = $('#pro-pin-len-out', card);
    const pinVal = $('#pro-pin-val', card);
    const refreshPin = () => {
      pinOut.textContent = pinLen.value;
      pinVal.textContent = genPin(Number(pinLen.value));
    };
    pinLen.addEventListener('input', refreshPin);
    $('#pro-pin-gen', card).addEventListener('click', refreshPin);
    $('#pro-pin-copy', card).addEventListener('click', () => copyStr(pinVal.textContent, 'PIN copied'));
    refreshPin();

    const histBox = $('#pro-pg-hist', card);
    function renderHist() {
      if (!history.length) {
        histBox.innerHTML = '<span class="muted">Generate or copy passwords to track them here.</span>';
        return;
      }
      histBox.innerHTML = history
        .map(
          (pw, i) =>
            `<div class="pro-hist-row"><code>${pw.replace(/</g, '&lt;')}</code><button class="text-link-btn" type="button" data-copy-idx="${i}">Copy</button></div>`
        )
        .join('');
    }
    histBox.addEventListener('click', (e) => {
      const b = e.target.closest('[data-copy-idx]');
      if (b) copyStr(history[Number(b.dataset.copyIdx)], 'Password copied');
    });

    const outEl = $('#pg-output');
    if (outEl) {
      const recordCurrent = () => {
        const val = (outEl.textContent || '').trim();
        if (val && val !== history[0]) {
          history.unshift(val);
          if (history.length > 6) history.pop();
          renderHist();
        }
      };
      const obs = new MutationObserver(recordCurrent);
      obs.observe(outEl, { childList: true, characterData: true, subtree: true });
      setTimeout(recordCurrent, 250);
    }

    $('#pro-pg-export', card).addEventListener('click', () => {
      const batchText = ($('#pg-batch-list')?.innerText || '').trim();
      const lines = batchText || history.join('\n');
      if (!lines) return;
      downloadText(lines + '\n', 'privacy-desk-passwords.txt');
    });
    $('#pro-pg-wipe', card).addEventListener('click', () => {
      history.length = 0;
      renderHist();
      if (window.tpdToast) window.tpdToast('Session history wiped');
    });
  }

  // 2. QR CODE GENERATOR PRO: Style Presets + Phone / SMS / Calendar Quick Builder
  if (slug === 'qr-generator') {
    const card = insertProCard(
      'Pro Tools: One-Click Style Presets &amp; Extra QR Formats',
      'Offline Encoder',
      `
      <div class="pro-two-col">
        <div class="pro-box">
          <h3>One-Click Style Presets</h3>
          <p class="muted">Apply high-contrast, scannable color themes in one click.</p>
          <div class="pro-preset-row">
            <button class="filter-chip" type="button" data-qr-preset="classic">Classic Dark</button>
            <button class="filter-chip" type="button" data-qr-preset="emerald">Emerald Pro</button>
            <button class="filter-chip" type="button" data-qr-preset="navy">Midnight Navy</button>
            <button class="filter-chip" type="button" data-qr-preset="violet">Proton Violet</button>
            <button class="filter-chip" type="button" data-qr-preset="print">Print B&amp;W</button>
          </div>
        </div>
        <div class="pro-box">
          <h3>Extra Formats (Phone, SMS, Event)</h3>
          <p class="muted">Build a Phone call, SMS message, or Calendar Event payload and send it to the live QR preview.</p>
          <div class="pro-inline-row" style="gap:8px;flex-wrap:wrap">
            <select id="pro-qr-extra-type" class="pro-select">
              <option value="tel">Phone Call (tel:)</option>
              <option value="sms">SMS Message</option>
              <option value="event">Calendar Event (VEVENT)</option>
            </select>
            <input id="pro-qr-extra-a" type="text" placeholder="+1234567890 or Event Title" style="flex:1;min-width:160px">
            <input id="pro-qr-extra-b" type="text" placeholder="Optional SMS text or YYYYMMDD" style="flex:1;min-width:160px">
            <button class="btn solid" id="pro-qr-apply" type="button">Apply to QR</button>
          </div>
        </div>
      </div>`
    );

    const PRESETS = {
      classic: { fg: '#111827', eye: '#111827', bg: '#FFFFFF' },
      emerald: { fg: '#065F46', eye: '#059669', bg: '#FFFFFF' },
      navy:    { fg: '#0F172A', eye: '#1D4ED8', bg: '#FFFFFF' },
      violet:  { fg: '#3B0764', eye: '#6D4AFF', bg: '#FFFFFF' },
      print:   { fg: '#000000', eye: '#000000', bg: '#FFFFFF' },
    };

    card.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qr-preset]');
      if (!btn) return;
      const p = PRESETS[btn.dataset.qrPreset];
      if (!p) return;
      const setVal = (sel, v) => {
        const el = $(sel);
        if (el) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
      };
      setVal('#qr-fg', p.fg);
      setVal('#qr-eye-color', p.eye);
      setVal('#qr-bg', p.bg);
      if (window.tpdToast) window.tpdToast(`Applied "${btn.textContent}" preset`);
    });

    $('#pro-qr-apply', card).addEventListener('click', () => {
      const type = $('#pro-qr-extra-type', card).value;
      const a = ($('#pro-qr-extra-a', card).value || '').trim();
      const b = ($('#pro-qr-extra-b', card).value || '').trim();
      let payload = '';
      if (type === 'tel') payload = `tel:${a.replace(/\s+/g, '') || '+1234567890'}`;
      else if (type === 'sms') payload = `SMSTO:${a.replace(/\s+/g, '') || '+1234567890'}:${b || 'Hello'}`;
      else {
        const dt = /^\d{8}$/.test(b) ? b : '20261231';
        payload = `BEGIN:VEVENT\nSUMMARY:${a || 'Privacy Desk Meeting'}\nDTSTART:${dt}T090000Z\nDTEND:${dt}T100000Z\nEND:VEVENT`;
      }
      const textTab = $('[data-qr-tab="text"]');
      const textInput = $('#qr-text');
      if (textTab && textInput) {
        textTab.click();
        textInput.value = payload;
        textInput.dispatchEvent(new Event('input', { bubbles: true }));
        if (window.tpdToast) window.tpdToast('Extra format applied to QR preview');
      }
    });
  }

  // 3. PHOTO METADATA REMOVER PRO: Filename Privacy Audit & Random Clean Name Generator
  if (slug === 'photo-metadata-remover') {
    const card = insertProCard(
      'Pro Tip: Anonymous Filename Generator',
      'Zero Metadata Leak',
      `
      <p class="muted" style="margin-top:0">Original filenames like <code>IMG_20261227_143022.jpg</code> or <code>PXL_...</code> still leak the exact date and phone brand even after EXIF is stripped. Generate a neutral random name before renaming your cleaned photo:</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <code id="pro-fname-val" style="font-size:1rem">photo_clean.jpg</code>
        <button class="btn" id="pro-fname-gen" type="button">Generate Random Name</button>
        <button class="btn solid" id="pro-fname-copy" type="button">Copy Name</button>
      </div>`
    );
    const genName = () => {
      const hex = [...crypto.getRandomValues(new Uint8Array(5))].map((b) => b.toString(16).padStart(2, '0')).join('');
      return `clean_${hex}.jpg`;
    };
    const out = $('#pro-fname-val', card);
    out.textContent = genName();
    $('#pro-fname-gen', card).addEventListener('click', () => (out.textContent = genName()));
    $('#pro-fname-copy', card).addEventListener('click', () => copyStr(out.textContent, 'Clean filename copied'));
  }

  // 4. LOCAL TEXT ENCRYPTOR PRO: Local File Import/Export + HTTPS Crypto Check + Wipe
  if (slug === 'text-encryptor') {
    const hasCrypto = Boolean(window.crypto && window.crypto.subtle);
    const card = insertProCard(
      'Pro Tools: Local File Load / Save &amp; Panic Wipe',
      'Web Crypto AES',
      `
      ${!hasCrypto ? '<p class="pro-warn-banner">Note: Your browser disabled Web Crypto because this page is opened via <code>file://</code>. Upload to GitHub Pages (<code>https://</code>) or run on <code>localhost</code> to enable AES encryption.</p>' : ''}
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <label class="btn" style="cursor:pointer">Load .txt / .json / .enc File<input id="pro-enc-file" type="file" accept=".txt,.json,.md,.csv,.enc" hidden></label>
        <button class="btn" id="pro-enc-save" type="button">Download Output as .tpd.txt</button>
        <button class="btn" id="pro-enc-wipe" type="button">Wipe All Fields</button>
      </div>`
    );

    $('#pro-enc-file', card).addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const inp = $('#enc-input');
        if (inp) {
          inp.value = String(reader.result || '');
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          if (window.tpdToast) window.tpdToast(`Loaded ${f.name} locally`);
        }
      };
      reader.readAsText(f);
    });

    $('#pro-enc-save', card).addEventListener('click', () => {
      const out = ($('#enc-output')?.value || '').trim();
      if (!out) {
        if (window.tpdToast) window.tpdToast('Run Encrypt or Decrypt first');
        return;
      }
      downloadText(out, 'privacy-desk-encrypted.tpd.txt');
    });

    $('#pro-enc-wipe', card).addEventListener('click', () => {
      ['#enc-pass', '#enc-input', '#enc-output'].forEach((s) => {
        const el = $(s);
        if (el) el.value = '';
      });
      if (window.tpdToast) window.tpdToast('All fields wiped from memory');
    });
  }

  // 5. PASSWORD STRENGTH PRO: 4-Scenario Crack Matrix + Local SHA-256 Preview
  if (slug === 'password-strength') {
    const card = insertProCard(
      'Pro Audit: 4-Scenario Crack Matrix &amp; Local SHA-256',
      'Zero Network Calls',
      `
      <div class="pro-matrix" id="pro-ps-matrix">
        <div class="pro-metric"><span>Online Throttled (100/hr)</span><strong id="ps-m-1">—</strong></div>
        <div class="pro-metric"><span>Online Fast (10/sec)</span><strong id="ps-m-2">—</strong></div>
        <div class="pro-metric"><span>Offline bcrypt (10k/sec)</span><strong id="ps-m-3">—</strong></div>
        <div class="pro-metric"><span>Offline GPU Rig (100B/sec)</span><strong id="ps-m-4">—</strong></div>
      </div>
      <div class="pro-inline-row" style="margin-top:14px;gap:10px;flex-wrap:wrap;justify-content:space-between">
        <div style="min-width:0;flex:1">
          <span class="muted" style="font-size:.82rem;display:block">Local SHA-256 Fingerprint (never leaves your device):</span>
          <code id="pro-ps-sha" style="font-size:.82rem;word-break:break-all">—</code>
        </div>
        <a class="btn solid" href="password-generator.html">Generate Stronger Password &rarr;</a>
      </div>`
    );

    function fmtSec(s) {
      if (!isFinite(s) || s > 3.15e16) return 'Billions+ years';
      if (s < 1) return 'Instant';
      if (s < 60) return `${Math.round(s)} sec`;
      if (s < 3600) return `${Math.round(s / 60)} min`;
      if (s < 86400) return `${Math.round(s / 3600)} hours`;
      if (s < 31557600) return `${Math.round(s / 86400)} days`;
      const y = s / 31557600;
      if (y < 1000) return `${Math.round(y)} years`;
      if (y < 1e6) return `${(y / 1000).toFixed(1)}k years`;
      if (y < 1e9) return `${(y / 1e6).toFixed(1)}M years`;
      return `${(y / 1e9).toFixed(1)}B years`;
    }

    const pwInput = $('#ps-input');
    if (pwInput) {
      const updatePro = async () => {
        const pw = pwInput.value || '';
        if (!pw) {
          ['#ps-m-1', '#ps-m-2', '#ps-m-3', '#ps-m-4', '#pro-ps-sha'].forEach((s) => ($(s, card).textContent = '—'));
          return;
        }
        let pool = 0;
        if (/[a-z]/.test(pw)) pool += 26;
        if (/[A-Z]/.test(pw)) pool += 26;
        if (/[0-9]/.test(pw)) pool += 10;
        if (/[^a-zA-Z0-9]/.test(pw)) pool += 33;
        const guesses = Math.pow(Math.max(pool, 10), pw.length) / 2;
        $('#ps-m-1', card).textContent = fmtSec(guesses / (100 / 3600));
        $('#ps-m-2', card).textContent = fmtSec(guesses / 10);
        $('#ps-m-3', card).textContent = fmtSec(guesses / 10000);
        $('#ps-m-4', card).textContent = fmtSec(guesses / 1e11);
        if (window.crypto?.subtle) {
          const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw));
          $('#pro-ps-sha', card).textContent = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
        } else {
          $('#pro-ps-sha', card).textContent = 'Requires HTTPS / localhost';
        }
      };
      pwInput.addEventListener('input', updatePro);
    }
  }

  // 6. USERNAME GENERATOR PRO: Session Shortlist & Export .txt
  if (slug === 'username-generator') {
    const saved = [];
    const card = insertProCard(
      'Pro Tools: Session Shortlist &amp; Export',
      'Compartmentalize',
      `
      <p class="muted" style="margin-top:0">Save your favorite handles from the generator above and export them as a plain text file.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn" id="pro-un-save" type="button">+ Shortlist Current Username</button>
        <button class="btn solid" id="pro-un-export" type="button">Download Shortlist (.txt)</button>
      </div>
      <div id="pro-un-list" class="pro-hist-list" style="margin-top:12px"><span class="muted">No handles shortlisted yet.</span></div>`
    );

    const renderList = () => {
      const box = $('#pro-un-list', card);
      if (!saved.length) {
        box.innerHTML = '<span class="muted">No handles shortlisted yet.</span>';
        return;
      }
      box.innerHTML = saved
        .map((u, i) => `<div class="pro-hist-row"><code>${u}</code><button class="text-link-btn" type="button" data-un-copy="${i}">Copy</button></div>`)
        .join('');
    };
    $('#pro-un-list', card).addEventListener('click', (e) => {
      const b = e.target.closest('[data-un-copy]');
      if (b) copyStr(saved[Number(b.dataset.unCopy)], 'Username copied');
    });
    $('#pro-un-save', card).addEventListener('click', () => {
      const cur = ($('#un-output')?.textContent || '').trim();
      if (cur && !saved.includes(cur)) {
        saved.push(cur);
        renderList();
        if (window.tpdToast) window.tpdToast('Added to shortlist');
      }
    });
    $('#pro-un-export', card).addEventListener('click', () => {
      if (!saved.length) return;
      downloadText(saved.join('\n') + '\n', 'privacy-desk-usernames.txt');
    });
  }

  // 7. PASSPHRASE GENERATOR PRO: NATO Phonetic Readout & Export .txt
  if (slug === 'passphrase-generator') {
    const NATO = {
      a:'Alfa',b:'Bravo',c:'Charlie',d:'Delta',e:'Echo',f:'Foxtrot',g:'Golf',h:'Hotel',i:'India',j:'Juliett',
      k:'Kilo',l:'Lima',m:'Mike',n:'November',o:'Oscar',p:'Papa',q:'Quebec',r:'Romeo',s:'Sierra',t:'Tango',
      u:'Uniform',v:'Victor',w:'Whiskey',x:'X-ray',y:'Yankee',z:'Zulu'
    };
    const card = insertProCard(
      'Pro Tools: Phonetic Spelling &amp; Export',
      'Zero-Typo Helper',
      `
      <p class="muted" style="margin-top:0">First-letter NATO phonetic breakdown of your current passphrase (useful when entering a master passphrase on another device):</p>
      <p id="pro-pp-nato" class="pro-nato-box">—</p>
      <div class="pro-inline-row" style="gap:10px;margin-top:12px">
        <button class="btn" id="pro-pp-export" type="button">Download Passphrase (.txt)</button>
      </div>`
    );

    const outEl = $('#pp-output');
    const natoEl = $('#pro-pp-nato', card);
    const updateNato = () => {
      const txt = (outEl?.textContent || '').trim();
      if (!txt) return;
      const parts = txt.split(/[^a-zA-Z0-9]+/).filter(Boolean);
      natoEl.textContent = parts
        .map((w) => {
          const ch = w[0].toLowerCase();
          return `${w} (${NATO[ch] || w[0].toUpperCase()})`;
        })
        .join(' · ');
    };
    if (outEl) {
      new MutationObserver(updateNato).observe(outEl, { childList: true, characterData: true, subtree: true });
      setTimeout(updateNato, 200);
    }
    $('#pro-pp-export', card).addEventListener('click', () => {
      const txt = (outEl?.textContent || '').trim();
      if (txt) downloadText(txt + '\n', 'privacy-desk-passphrase.txt');
    });
  }

  // 8. URL TRACKING CLEANER PRO: Redirect Unwrapper (Facebook / Google / Outlook / YouTube)
  if (slug === 'url-cleaner') {
    const card = insertProCard(
      'Pro Tools: Redirect Unwrapper &amp; Export',
      'Facebook · Google · SafeLinks',
      `
      <p class="muted" style="margin-top:0">Automatically unwrap tracking redirect wrappers (<code>l.facebook.com</code>, <code>google.com/url</code>, Outlook SafeLinks, <code>youtube.com/redirect</code>) before cleaning tracking parameters.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn solid" id="pro-uc-unwrap" type="button">Unwrap Redirects &amp; Clean</button>
        <button class="btn" id="pro-uc-export" type="button">Download Clean URLs (.txt)</button>
      </div>`
    );

    function unwrapUrl(raw) {
      try {
        const u = new URL(raw);
        const h = u.hostname.toLowerCase();
        if (h.includes('facebook.com') && u.searchParams.get('u')) return decodeURIComponent(u.searchParams.get('u'));
        if (h.includes('google.') && u.pathname === '/url' && (u.searchParams.get('q') || u.searchParams.get('url'))) {
          return u.searchParams.get('q') || u.searchParams.get('url');
        }
        if (h.includes('safelinks.protection.outlook.com') && u.searchParams.get('url')) {
          return u.searchParams.get('url');
        }
        if (h.includes('youtube.com') && u.pathname === '/redirect' && u.searchParams.get('q')) {
          return u.searchParams.get('q');
        }
      } catch (e) {}
      return raw;
    }

    $('#pro-uc-unwrap', card).addEventListener('click', () => {
      const inp = $('#uc-input');
      if (!inp) return;
      const lines = inp.value.split(/\r?\n/).map((l) => (l.trim() ? unwrapUrl(l.trim()) : ''));
      inp.value = lines.join('\n');
      $('#uc-clean')?.click();
      if (window.tpdToast) window.tpdToast('Unwrapped redirects & cleaned URLs');
    });

    $('#pro-uc-export', card).addEventListener('click', () => {
      const links = [...document.querySelectorAll('#uc-results a[href]')].map((a) => a.href);
      if (!links.length) {
        if (window.tpdToast) window.tpdToast('Clean at least one URL first');
        return;
      }
      downloadText(links.join('\n') + '\n', 'privacy-desk-clean-urls.txt');
    });
  }

  // 9. BROWSER FINGERPRINT CHECKER PRO: Privacy Score + Personalized Hardening Tips + JSON File Download
  if (slug === 'fingerprint-checker') {
    const tips = [];
    let score = 100;
    if (!navigator.globalPrivacyControl) { score -= 12; tips.push('Enable Global Privacy Control (GPC) or switch to Brave / Firefox with Strict Tracking Protection.'); }
    if (navigator.doNotTrack !== '1') { score -= 8; tips.push('Send Do Not Track / GPC headers and install uBlock Origin to block tracker scripts.'); }
    if (navigator.cookieEnabled) { score -= 10; tips.push('Block third-party cookies and clear site data automatically when closing your browser.'); }
    if ((navigator.hardwareConcurrency || 0) > 4) { score -= 10; tips.push('High CPU thread count (' + navigator.hardwareConcurrency + ') makes your hardware easier to distinguish; Mullvad Browser normalizes this.'); }
    if (Intl.DateTimeFormat().resolvedOptions().timeZone !== 'UTC') { score -= 8; tips.push('Your local timezone (' + Intl.DateTimeFormat().resolvedOptions().timeZone + ') narrows your geographic region even over a VPN.'); }
    if (!tips.length) tips.push('Your browser already exposes very few standard tracking signals. Keep uBlock Origin and HTTPS-Only Mode enabled.');

    const card = insertProCard(
      'Pro Audit: Privacy Protection Score &amp; Hardening Tips',
      `Score: ${Math.max(score, 25)} / 100`,
      `
      <ul class="guide-points" style="margin:0 0 14px">
        ${tips.map((t) => `<li>${t}</li>`).join('')}
      </ul>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn solid" id="pro-fp-dl" type="button">Download JSON Report (.json)</button>
        <a class="btn" href="../resources.html">Browse Anti-Fingerprint Browsers &rarr;</a>
      </div>`
    );

    $('#pro-fp-dl', card).addEventListener('click', () => {
      const snapshot = {
        auditedAt: new Date().toISOString(),
        privacyScore: Math.max(score, 25),
        hash: ($('#fp-hash')?.textContent || '').trim(),
        userAgent: navigator.userAgent,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        screen: `${screen.width}x${screen.height}x${screen.colorDepth}`,
        hardwareConcurrency: navigator.hardwareConcurrency || null,
        cookieEnabled: navigator.cookieEnabled,
        globalPrivacyControl: Boolean(navigator.globalPrivacyControl),
        recommendations: tips
      };
      downloadText(JSON.stringify(snapshot, null, 2), 'privacy-desk-fingerprint-audit.json', 'application/json');
    });
  }

  // 10. EMAIL ALIAS HELPER PRO: 10-Service Starter Pack CSV Export
  if (slug === 'email-alias-helper') {
    const SERVICES = ['banking', 'shopping', 'social', 'travel', 'streaming', 'newsletters', 'work', 'gaming', 'utilities', 'healthcare'];
    const card = insertProCard(
      'Pro Tools: 10-Service Starter Pack (CSV Export)',
      'Instant Organization',
      `
      <p class="muted" style="margin-top:0">Generate a ready-to-use CSV spreadsheet of compartmentalized email aliases for 10 everyday account categories using your email above.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn solid" id="pro-ea-csv" type="button">Download 10-Service Alias Pack (.csv)</button>
        <a class="btn" href="../resources.html">Explore SimpleLogin &amp; addy.io &rarr;</a>
      </div>`
    );

    $('#pro-ea-csv', card).addEventListener('click', () => {
      const raw = ($('#ea-base')?.value || 'alex@example.com').trim();
      const [local, domain] = raw.includes('@') ? raw.split('@') : ['alex', 'example.com'];
      const rows = ['Category,Recommended Alias,Notes'];
      SERVICES.forEach((svc) => {
        const tag = [...crypto.getRandomValues(new Uint8Array(2))].map((b) => b.toString(16).padStart(2, '0')).join('');
        rows.push(`${svc},${local}+${svc}.${tag}@${domain},Use only for ${svc} accounts to trace spam leaks`);
      });
      downloadText(rows.join('\n') + '\n', 'privacy-desk-email-aliases.csv', 'text/csv;charset=utf-8');
    });
  }

  // 11. FILE HASH VERIFIER PRO: Verification Certificate (.txt) & Quick Hash Compare Helper
  if (slug === 'file-hash-verifier') {
    const card = insertProCard(
      'Pro Tools: Verification Report Export &amp; Quick Tips',
      'Local Integrity Check',
      `
      <p class="muted" style="margin-top:0">Export your computed SHA-256 / SHA-512 / SHA-1 checksums as a timestamped plain-text verification report stored only on your device.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn solid" id="pro-hv-export" type="button">Download Checksum Report (.txt)</button>
        <button class="btn" id="pro-hv-copy" type="button">Copy All Checksums</button>
      </div>`
    );

    const gatherHashes = () => {
      const lines = [];
      ['SHA-256', 'SHA-512', 'SHA-1'].forEach((alg) => {
        const el = document.querySelector(`[data-hash="${alg}"], #hash-${alg.toLowerCase().replace('-', '')}`);
        if (el && el.textContent.trim()) lines.push(`${alg}: ${el.textContent.trim()}`);
      });
      if (!lines.length) {
        document.querySelectorAll('.hash-code').forEach((c) => {
          if (c.textContent.trim()) lines.push(c.textContent.trim());
        });
      }
      return lines;
    };

    $('#pro-hv-export', card).addEventListener('click', () => {
      const lines = gatherHashes();
      if (!lines.length) {
        if (window.tpdToast) window.tpdToast('Hash a file or text first');
        return;
      }
      const report = [
        'The Privacy Desk — Local Checksum Verification Report',
        `Generated: ${new Date().toISOString()}`,
        '----------------------------------------------------',
        ...lines
      ].join('\n');
      downloadText(report + '\n', 'privacy-desk-checksum-report.txt');
    });

    $('#pro-hv-copy', card).addEventListener('click', () => {
      const lines = gatherHashes();
      if (!lines.length) {
        if (window.tpdToast) window.tpdToast('Hash a file or text first');
        return;
      }
      copyStr(lines.join('\n'), 'All checksums copied');
    });
  }

  // 12. TOTP AUTHENTICATOR PRO: Backup Recovery Code Sheet Generator
  if (slug === 'totp-authenticator') {
    const card = insertProCard(
      'Pro Tools: Offline Recovery Code Sheet Generator',
      '100% Local RAM',
      `
      <p class="muted" style="margin-top:0">Always keep offline backup codes when enabling 2FA. Generate a fresh printable set of random 10-character recovery codes locally in memory.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <button class="btn solid" id="pro-totp-rc-gen" type="button">Generate 10 Recovery Codes</button>
        <button class="btn" id="pro-totp-rc-dl" type="button">Download Sheet (.txt)</button>
        <button class="btn" id="pro-totp-rc-wipe" type="button">Clear</button>
      </div>
      <div id="pro-totp-rc-box" class="pro-hist-list"><span class="muted">Click "Generate 10 Recovery Codes" to create an offline sheet.</span></div>`
    );

    const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let lastCodes = [];
    const genCode = () => {
      const buf = new Uint8Array(10);
      crypto.getRandomValues(buf);
      let s = '';
      for (let i = 0; i < 10; i++) s += ALPH[buf[i] % ALPH.length];
      return s.slice(0, 5) + '-' + s.slice(5);
    };

    const box = $('#pro-totp-rc-box', card);
    $('#pro-totp-rc-gen', card).addEventListener('click', () => {
      lastCodes = Array.from({ length: 10 }, genCode);
      box.innerHTML = lastCodes.map((c, i) => `<div class="pro-hist-row"><code>${String(i + 1).padStart(2, '0')}. ${c}</code></div>`).join('');
      if (window.tpdToast) window.tpdToast('Generated 10 recovery codes');
    });
    $('#pro-totp-rc-dl', card).addEventListener('click', () => {
      if (!lastCodes.length) {
        if (window.tpdToast) window.tpdToast('Generate codes first');
        return;
      }
      const txt = [
        'The Privacy Desk — Offline Recovery Codes',
        `Created: ${new Date().toISOString()}`,
        'Store this file printed or inside an encrypted password manager.',
        '--------------------------------------------------------------',
        ...lastCodes.map((c, i) => `${String(i + 1).padStart(2, '0')}. ${c}`)
      ].join('\n');
      downloadText(txt + '\n', 'privacy-desk-recovery-codes.txt');
    });
    $('#pro-totp-rc-wipe', card).addEventListener('click', () => {
      lastCodes = [];
      box.innerHTML = '<span class="muted">Cleared from memory.</span>';
      if (window.tpdToast) window.tpdToast('Recovery codes cleared');
    });
  }

  // 13. PRIVACY CHECKUP PRO: Local Progress Reset & Summary Copy
  if (slug === 'privacy-checkup') {
    const card = insertProCard(
      'Pro Tools: Instant Summary Copy &amp; Clean Reset',
      'Local Storage Control',
      `
      <p class="muted" style="margin-top:0">Copy your current Privacy Checkup score to share or track your improvement over time, or wipe all saved answers from this browser immediately.</p>
      <div class="pro-inline-row" style="gap:10px;flex-wrap:wrap">
        <button class="btn solid" id="pro-pc-copy" type="button">Copy Score Summary</button>
        <button class="btn" id="pro-pc-clear" type="button">Wipe Local Progress</button>
      </div>`
    );

    $('#pro-pc-copy', card).addEventListener('click', () => {
      const scoreText = ($('#pc-score')?.textContent || $('#pc-score-num')?.textContent || 'Checkup Score').trim();
      copyStr(`My Privacy Desk Checkup Score: ${scoreText} — audited 100% locally.`, 'Score summary copied');
    });

    $('#pro-pc-clear', card).addEventListener('click', () => {
      try {
        Object.keys(localStorage).forEach((k) => {
          if (k.toLowerCase().includes('checkup') || k.toLowerCase().includes('pc-')) localStorage.removeItem(k);
        });
      } catch (e) {}
      if (window.tpdToast) window.tpdToast('Local checkup data wiped');
      setTimeout(() => location.reload(), 450);
    });
  }
})();
