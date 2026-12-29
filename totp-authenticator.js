(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

  let currentCodeRaw = '';

  function base32ToBytes(input) {
    const clean = input.toUpperCase().replace(/[^A-Z2-7]/g, '');
    if (!clean) return null;
    let bits = 0;
    let value = 0;
    const out = [];
    for (let i = 0; i < clean.length; i++) {
      const idx = BASE32.indexOf(clean[i]);
      if (idx === -1) continue;
      value = (value << 5) | idx;
      bits += 5;
      if (bits >= 8) {
        out.push((value >>> (bits - 8)) & 0xff);
        bits -= 8;
      }
    }
    return new Uint8Array(out);
  }

  function parseInput(raw) {
    const trimmed = (raw || '').trim();
    if (!trimmed) return null;
    if (/^otpauth:\/\//i.test(trimmed)) {
      try {
        const u = new URL(trimmed);
        const secret = u.searchParams.get('secret') || '';
        const digits = u.searchParams.get('digits');
        const period = u.searchParams.get('period');
        const alg = (u.searchParams.get('algorithm') || '').toUpperCase();
        const issuer = u.searchParams.get('issuer') || decodeURIComponent(u.pathname.replace(/^\/+/, ''));
        if (digits === '6' || digits === '8') $('#totp-digits').value = digits;
        if (period === '30' || period === '60') $('#totp-period').value = period;
        if (alg === 'SHA1' || alg === 'SHA-1') $('#totp-alg').value = 'SHA-1';
        if (alg === 'SHA256' || alg === 'SHA-256') $('#totp-alg').value = 'SHA-256';
        if (alg === 'SHA512' || alg === 'SHA-512') $('#totp-alg').value = 'SHA-512';
        return { secret, label: issuer || 'LIVE 2FA CODE' };
      } catch (e) {
        return null;
      }
    }
    return { secret: trimmed, label: 'LIVE 2FA CODE' };
  }

  async function generateTOTP(keyBytes, counter, digits, alg) {
    const msg = new Uint8Array(8);
    let c = counter;
    for (let i = 7; i >= 0; i--) {
      msg[i] = c & 0xff;
      c = Math.floor(c / 256);
    }
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBytes,
      { name: 'HMAC', hash: { name: alg } },
      false,
      ['sign']
    );
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', cryptoKey, msg));
    const offset = sig[sig.length - 1] & 0x0f;
    const bin =
      ((sig[offset] & 0x7f) << 24) |
      ((sig[offset + 1] & 0xff) << 16) |
      ((sig[offset + 2] & 0xff) << 8) |
      (sig[offset + 3] & 0xff);
    const otp = String(bin % Math.pow(10, digits)).padStart(digits, '0');
    return otp;
  }

  function formatOtp(code) {
    if (code.length === 6) return code.slice(0, 3) + ' ' + code.slice(3);
    if (code.length === 8) return code.slice(0, 4) + ' ' + code.slice(4);
    return code;
  }

  async function tick() {
    const parsed = parseInput($('#totp-secret').value);
    const digits = Number($('#totp-digits').value) || 6;
    const period = Number($('#totp-period').value) || 30;
    const alg = $('#totp-alg').value || 'SHA-1';

    const nowSec = Math.floor(Date.now() / 1000);
    const rem = period - (nowSec % period);
    const pct = (rem / period) * 100;
    $('#totp-rem').textContent = `${rem}s`;
    $('#totp-bar').style.width = `${pct}%`;
    $('#totp-bar').style.background = rem <= 5 ? '#e5534b' : '#27c281';

    if (!parsed || !parsed.secret) {
      currentCodeRaw = '';
      $('#totp-label').textContent = 'LIVE 2FA CODE';
      $('#totp-code').textContent = digits === 8 ? '---- ----' : '--- ---';
      $('#totp-prev').textContent = '--- ---';
      $('#totp-next').textContent = '--- ---';
      return;
    }

    const keyBytes = base32ToBytes(parsed.secret);
    if (!keyBytes || keyBytes.length === 0) {
      $('#totp-status').textContent = 'Invalid Base32 secret (use A-Z and 2-7).';
      return;
    }

    try {
      const counter = Math.floor(nowSec / period);
      const [prev, cur, next] = await Promise.all([
        generateTOTP(keyBytes, counter - 1, digits, alg),
        generateTOTP(keyBytes, counter, digits, alg),
        generateTOTP(keyBytes, counter + 1, digits, alg),
      ]);
      currentCodeRaw = cur;
      $('#totp-label').textContent = parsed.label.toUpperCase();
      $('#totp-code').textContent = formatOtp(cur);
      $('#totp-prev').textContent = formatOtp(prev);
      $('#totp-next').textContent = formatOtp(next);
      $('#totp-status').textContent = '';
    } catch (e) {
      $('#totp-status').textContent = 'Could not compute TOTP: ' + (e.message || 'Invalid key');
    }
  }

  $('#totp-sample').addEventListener('click', () => {
    $('#totp-secret').value = 'JBSWY3DPEHPK3PXP';
    tick();
  });

  $('#totp-gen').addEventListener('click', () => {
    const arr = new Uint8Array(20);
    crypto.getRandomValues(arr);
    let out = '';
    for (let i = 0; i < 32; i++) out += BASE32[arr[i % arr.length] % 32];
    $('#totp-secret').value = out;
    $('#totp-status').textContent = 'Generated new random 160-bit Base32 secret locally.';
    tick();
  });

  $('#totp-clear').addEventListener('click', () => {
    $('#totp-secret').value = '';
    $('#totp-status').textContent = 'Secret wiped from memory.';
    tick();
  });

  $('#totp-copy').addEventListener('click', async (e) => {
    if (!currentCodeRaw) return;
    try {
      await navigator.clipboard.writeText(currentCodeRaw);
      const btn = e.currentTarget;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy current code'), 1500);
    } catch (err) {}
  });

  ['#totp-secret', '#totp-digits', '#totp-period', '#totp-alg'].forEach((s) => {
    $(s).addEventListener('input', tick);
    $(s).addEventListener('change', tick);
  });

  tick();
  setInterval(tick, 1000);
})();
