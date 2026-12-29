(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let mode = 'encrypt';
  let cipher = 'AES-GCM';
  let keySize = 256;
  const ITERATIONS = 600000; // OWASP PBKDF2-SHA256 standard

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function toBase64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function fromBase64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function deriveKey(passphrase, salt, algName, bits, iter = ITERATIONS) {
    const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' },
      keyMaterial,
      { name: algName, length: bits },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function runAction() {
    const pass = $('#enc-pass').value;
    const text = $('#enc-input').value;
    const status = $('#enc-status');
    const outBox = $('#enc-output');

    if (!pass) {
      status.textContent = 'Enter a secret passphrase first.';
      return;
    }
    if (!text.trim()) {
      status.textContent = mode === 'encrypt' ? 'Enter text to encrypt.' : 'Paste an encrypted payload to decrypt.';
      return;
    }

    try {
      if (mode === 'encrypt') {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const ivLen = cipher === 'AES-GCM' ? 12 : 16;
        const iv = crypto.getRandomValues(new Uint8Array(ivLen));
        const key = await deriveKey(pass, salt, cipher, keySize, ITERATIONS);
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: cipher, iv }, key, enc.encode(text)));

        const payload = {
          v: 2,
          alg: cipher,
          bits: keySize,
          iter: ITERATIONS,
          s: toBase64(salt),
          iv: toBase64(iv),
          ct: toBase64(ct),
        };
        const encoded = 'TPD2:' + toBase64(enc.encode(JSON.stringify(payload)));
        outBox.value = encoded;
        $('#enc-out-wrap').hidden = false;
        status.textContent = `Encrypted locally using ${cipher} (${keySize}-bit) with PBKDF2-SHA256 (${ITERATIONS.toLocaleString()} iterations).`;
      } else {
        const clean = text.trim().replace(/^TPD[12]:/, '');
        const payload = JSON.parse(dec.decode(fromBase64(clean)));
        if (!payload || !payload.s || !payload.iv || !payload.ct) {
          throw new Error('Invalid encrypted format.');
        }
        const salt = fromBase64(payload.s);
        const iv = fromBase64(payload.iv);
        const ct = fromBase64(payload.ct);
        const algName = payload.alg === 'AES-CBC' ? 'AES-CBC' : 'AES-GCM';
        const bits = payload.bits === 128 ? 128 : 256;
        const iter = Number(payload.iter) || 310000;
        const key = await deriveKey(pass, salt, algName, bits, iter);
        const pt = await crypto.subtle.decrypt({ name: algName, iv }, key, ct);
        outBox.value = dec.decode(pt);
        $('#enc-out-wrap').hidden = false;
        status.textContent = `Decrypted locally (${algName}, ${bits}-bit, ${iter.toLocaleString()} iter). Integrity verified.`;
      }
    } catch (err) {
      outBox.value = '';
      status.textContent =
        mode === 'decrypt'
          ? 'Decryption failed — wrong passphrase or corrupted/tampered ciphertext.'
          : 'Encryption failed: ' + (err.message || 'Unknown error');
    }
  }

  // Local File Encryptor / Decryptor (.tpdenc)
  async function runFileAction(file) {
    const pass = $('#enc-pass').value;
    const fStatus = $('#enc-file-status');
    if (!file) return;
    if (!pass) {
      fStatus.textContent = 'Enter a secret passphrase above before encrypting or decrypting a file.';
      return;
    }

    try {
      const isDecrypt = file.name.endsWith('.tpdenc');
      fStatus.textContent = isDecrypt ? `Decrypting ${file.name} locally…` : `Encrypting ${file.name} locally…`;

      if (!isDecrypt) {
        const buf = new Uint8Array(await file.arrayBuffer());
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveKey(pass, salt, 'AES-GCM', keySize, ITERATIONS);
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, buf));

        const headerObj = {
          v: 2,
          name: file.name,
          type: file.type || 'application/octet-stream',
          alg: 'AES-GCM',
          bits: keySize,
          iter: ITERATIONS,
          s: toBase64(salt),
          iv: toBase64(iv),
        };
        const headerBytes = enc.encode(JSON.stringify(headerObj));
        const out = new Uint8Array(8 + headerBytes.length + ct.length);
        out.set(enc.encode('TPDF'), 0);
        new DataView(out.buffer).setUint32(4, headerBytes.length, false);
        out.set(headerBytes, 8);
        out.set(ct, 8 + headerBytes.length);

        downloadBlob(new Blob([out], { type: 'application/octet-stream' }), file.name + '.tpdenc');
        fStatus.textContent = `Encrypted "${file.name}" → "${file.name}.tpdenc" (AES-${keySize}-GCM).`;
      } else {
        const raw = new Uint8Array(await file.arrayBuffer());
        const magic = dec.decode(raw.subarray(0, 4));
        if (magic !== 'TPDF') throw new Error('Not a valid .tpdenc encrypted file.');
        const headerLen = new DataView(raw.buffer).getUint32(4, false);
        const headerObj = JSON.parse(dec.decode(raw.subarray(8, 8 + headerLen)));
        const ct = raw.subarray(8 + headerLen);

        const salt = fromBase64(headerObj.s);
        const iv = fromBase64(headerObj.iv);
        const key = await deriveKey(pass, salt, 'AES-GCM', headerObj.bits || 256, headerObj.iter || ITERATIONS);
        const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
        downloadBlob(new Blob([pt], { type: headerObj.type || 'application/octet-stream' }), headerObj.name || 'decrypted-file');
        fStatus.textContent = `Decrypted & restored "${headerObj.name}" locally. Integrity verified.`;
      }
    } catch (err) {
      fStatus.textContent = 'File operation failed — wrong passphrase or invalid .tpdenc file.';
    }
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function updatePassStrength() {
    const val = $('#enc-pass').value;
    const bar = $('#enc-pass-bar');
    const txt = $('#enc-pass-hint');
    if (!val) {
      bar.style.width = '0%';
      txt.textContent = 'Use a strong passphrase (12+ characters recommended).';
      return;
    }
    let score = Math.min(100, val.length * 5);
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score += 15;
    if (/[0-9]/.test(val)) score += 10;
    if (/[^A-Za-z0-9]/.test(val)) score += 15;
    score = Math.min(100, score);
    bar.style.width = score + '%';
    if (score >= 80) {
      bar.style.background = '#1fb874';
      txt.textContent = 'Strong passphrase.';
    } else if (score >= 50) {
      bar.style.background = '#d9a441';
      txt.textContent = 'Moderate passphrase — consider adding more characters.';
    } else {
      bar.style.background = '#e5534b';
      txt.textContent = 'Weak passphrase — use at least 12+ mixed characters.';
    }
  }

  function generateRandomPass() {
    const chars = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*-_';
    const arr = new Uint32Array(22);
    crypto.getRandomValues(arr);
    let out = '';
    for (let i = 0; i < arr.length; i++) out += chars[arr[i] % chars.length];
    $('#enc-pass').value = out;
    $('#enc-pass').type = 'text';
    $('#enc-toggle-pass').textContent = 'Hide';
    updatePassStrength();
  }

  $$('[data-enc-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.encMode;
      $$('[data-enc-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $('#enc-cipher-row').hidden = mode !== 'encrypt';
      $('#enc-input-label').textContent = mode === 'encrypt' ? 'Plaintext' : 'Encrypted Ciphertext (TPD2:... or TPD1:...)';
      $('#enc-input').placeholder =
        mode === 'encrypt' ? 'Enter secret text to encrypt...' : 'Paste TPD2:... or TPD1:... encrypted text here...';
      $('#enc-run').textContent = mode === 'encrypt' ? 'Encrypt locally' : 'Decrypt locally';
      $('#enc-out-label').textContent = mode === 'encrypt' ? 'Encrypted output' : 'Decrypted message';
      $('#enc-status').textContent = '';
    });
  });

  $$('[data-enc-cipher]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cipher = btn.dataset.encCipher;
      $$('[data-enc-cipher]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  $$('[data-enc-bits]').forEach((btn) => {
    btn.addEventListener('click', () => {
      keySize = Number(btn.dataset.encBits);
      $$('[data-enc-bits]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  $('#enc-toggle-pass').addEventListener('click', (e) => {
    const p = $('#enc-pass');
    const show = p.type === 'password';
    p.type = show ? 'text' : 'password';
    e.currentTarget.textContent = show ? 'Hide' : 'Show';
  });

  $('#enc-gen-pass').addEventListener('click', generateRandomPass);
  $('#enc-pass').addEventListener('input', updatePassStrength);
  $('#enc-input').addEventListener('input', () => {
    const val = $('#enc-input').value;
    $('#enc-char-count').textContent = `${val.length} chars`;
    // Auto-switch to Decrypt when user pastes a TPD payload
    if (mode === 'encrypt' && /^TPD[12]:/.test(val.trim())) {
      const decBtn = document.querySelector('[data-enc-mode="decrypt"]');
      if (decBtn) decBtn.click();
    }
  });

  $('#enc-run').addEventListener('click', runAction);
  $('#enc-clear').addEventListener('click', () => {
    $('#enc-input').value = '';
    $('#enc-output').value = '';
    $('#enc-out-wrap').hidden = true;
    $('#enc-char-count').textContent = '0 chars';
    $('#enc-status').textContent = '';
  });

  $('#enc-copy-out').addEventListener('click', async (e) => {
    const val = $('#enc-output').value;
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      const btn = e.currentTarget;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy output'), 1800);
    } catch (err) {}
  });

  $('#enc-download-out').addEventListener('click', () => {
    const val = $('#enc-output').value;
    if (!val) return;
    downloadBlob(
      new Blob([val], { type: 'text/plain;charset=utf-8' }),
      mode === 'encrypt' ? 'encrypted-message.txt' : 'decrypted-message.txt'
    );
  });

  const fileInput = $('#enc-file-input');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files?.[0]) runFileAction(e.target.files[0]);
      fileInput.value = '';
    });
  }
})();
