(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let mode = 'file';
  let currentHashes = { sha256: '', sha512: '', sha1: '' };

  function toHex(buf) {
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function checkMatch() {
    const banner = $('#fh-match-banner');
    const raw = ($('#fh-expected').value || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!raw || !currentHashes.sha256) {
      banner.hidden = true;
      return;
    }

    let matchedAlg = null;
    if (raw === currentHashes.sha256) matchedAlg = 'SHA-256';
    else if (raw === currentHashes.sha512) matchedAlg = 'SHA-512';
    else if (raw === currentHashes.sha1) matchedAlg = 'SHA-1';

    banner.hidden = false;
    if (matchedAlg) {
      banner.className = 'match-banner match-ok';
      banner.textContent = `VERIFIED MATCH (${matchedAlg}) — Cryptographic checksum matches identically.`;
    } else {
      banner.className = 'match-banner match-fail';
      banner.textContent = 'MISMATCH WARNING — Expected checksum does NOT match this file/text. Do not trust tampered downloads.';
    }
  }

  async function computeAll(arrayBuffer, label) {
    $('#fh-status').textContent = 'Computing cryptographic hashes locally…';
    try {
      const [h256, h512, h1] = await Promise.all([
        crypto.subtle.digest('SHA-256', arrayBuffer),
        crypto.subtle.digest('SHA-512', arrayBuffer),
        crypto.subtle.digest('SHA-1', arrayBuffer),
      ]);
      currentHashes = {
        sha256: toHex(h256),
        sha512: toHex(h512),
        sha1: toHex(h1),
      };
      $('#fh-sha256').textContent = currentHashes.sha256;
      $('#fh-sha512').textContent = currentHashes.sha512;
      $('#fh-sha1').textContent = currentHashes.sha1;
      $('#fh-status').textContent = `Computed 3 hashes locally for ${label}.`;
      checkMatch();
    } catch (err) {
      $('#fh-status').textContent = 'Hashing failed: ' + (err.message || 'Unknown error');
    }
  }

  async function handleFile(file) {
    if (!file) return;
    $('#fh-file-meta').textContent = `${file.name} (${formatBytes(file.size)})`;
    const buf = await file.arrayBuffer();
    await computeAll(buf, `${file.name} (${formatBytes(file.size)})`);
  }

  $$('[data-fh-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.fhMode;
      $$('[data-fh-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $('#fh-file-panel').hidden = mode !== 'file';
      $('#fh-text-panel').hidden = mode !== 'text';
    });
  });

  const dropzone = $('#fh-dropzone');
  const fileInput = $('#fh-file-input');

  fileInput.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  });

  ['dragenter', 'dragover'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
    });
  });
  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  });

  $('#fh-text-input').addEventListener('input', () => {
    const val = $('#fh-text-input').value;
    if (!val) {
      currentHashes = { sha256: '', sha512: '', sha1: '' };
      $('#fh-sha256').textContent = '—';
      $('#fh-sha512').textContent = '—';
      $('#fh-sha1').textContent = '—';
      $('#fh-match-banner').hidden = true;
      $('#fh-status').textContent = '';
      return;
    }
    const buf = new TextEncoder().encode(val).buffer;
    computeAll(buf, `${val.length} characters`);
  });

  $('#fh-expected').addEventListener('input', checkMatch);

  $$('[data-fh-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const alg = btn.dataset.fhCopy;
      const val = currentHashes[alg];
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = orig), 1500);
      } catch (e) {}
    });
  });
})();
