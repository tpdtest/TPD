(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let contentType = 'url';
  let moduleShape = 'rounded';
  let cornerShape = 'rounded';
  let frameStyle = 'label';
  let logoDataUrl = null;
  let logoImg = null;
  let currentSvgString = '';

  const ECC_LEVELS = ['L', 'M', 'Q', 'H'];
  const ECC_LABELS = ['Good (L)', 'Balanced (M)', 'Strong (Q)', 'Strongest (H)'];

  function getPayload() {
    if (contentType === 'url') {
      return ($('#qr-url').value || 'https://theprivacydesk.online/').trim();
    }
    if (contentType === 'text') {
      return ($('#qr-text').value || 'The Privacy Desk').trim();
    }
    if (contentType === 'wifi') {
      const ssid = ($('#qr-wifi-ssid').value || 'MyNetwork').replace(/([\\;,:"])/g, '\\$1');
      const pass = ($('#qr-wifi-pass').value || '').replace(/([\\;,:"])/g, '\\$1');
      const enc = $('#qr-wifi-enc').value;
      const hidden = $('#qr-wifi-hidden').checked ? 'H:true;' : '';
      return `WIFI:T:${enc};S:${ssid};P:${pass};${hidden};`;
    }
    if (contentType === 'vcard') {
      const fn = $('#qr-vc-name').value.trim() || 'The Privacy Desk';
      const phone = $('#qr-vc-phone').value.trim();
      const email = $('#qr-vc-email').value.trim();
      const org = $('#qr-vc-org').value.trim();
      const web = $('#qr-vc-web').value.trim();
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${fn}`,
        org ? `ORG:${org}` : '',
        phone ? `TEL:${phone}` : '',
        email ? `EMAIL:${email}` : '',
        web ? `URL:${web}` : '',
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');
    }
    if (contentType === 'whatsapp') {
      const phone = ($('#qr-wa-phone').value || '').replace(/[^0-9]/g, '');
      const msg = ($('#qr-wa-msg').value || '').trim();
      const base = `https://wa.me/${phone || '8801000000000'}`;
      return msg ? `${base}?text=${encodeURIComponent(msg)}` : base;
    }
    if (contentType === 'email') {
      const to = ($('#qr-em-to').value || 'contact@theprivacydesk.online').trim();
      const sub = ($('#qr-em-sub').value || '').trim();
      const body = ($('#qr-em-body').value || '').trim();
      const params = [];
      if (sub) params.push('subject=' + encodeURIComponent(sub));
      if (body) params.push('body=' + encodeURIComponent(body));
      return `mailto:${to}${params.length ? '?' + params.join('&') : ''}`;
    }
    return 'https://theprivacydesk.online/';
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function relLum([r, g, b]) {
    const f = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function contrastRatio(c1, c2) {
    const l1 = relLum(hexToRgb(c1));
    const l2 = relLum(hexToRgb(c2));
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function isFinderZone(x, y, size) {
    return (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  }

  function buildSvg(qr, opts) {
    const { fg, eyeColor, bg, transparent, shape, corner, frame, frameText, logoUrl } = opts;
    const size = qr.size;
    const quiet = 4;
    const qrDim = size + quiet * 2;
    const padFrame = frame === 'none' ? 0 : 2.5;
    const labelH = frame === 'label' ? 7 : 0;
    const viewW = qrDim + padFrame * 2;
    const viewH = qrDim + padFrame * 2 + labelH;
    const ox = padFrame + quiet;
    const oy = padFrame + quiet;

    const parts = [];
    parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewW} ${viewH}" width="1024" height="${Math.round((1024 * viewH) / viewW)}">`);

    if (!transparent) {
      parts.push(`<rect width="${viewW}" height="${viewH}" rx="${frame === 'none' ? 0 : 3}" fill="${bg}"/>`);
    }

    if (frame === 'border' || frame === 'label') {
      parts.push(
        `<rect x="1.2" y="1.2" width="${viewW - 2.4}" height="${viewH - 2.4}" rx="2.6" fill="none" stroke="${fg}" stroke-width="1.3"/>`
      );
    }

    // Center logo knockout box (in module coordinates)
    let logoStart = -1;
    let logoEnd = -1;
    if (logoUrl) {
      const boxMods = Math.max(5, Math.floor(size * 0.22));
      const oddBox = boxMods % 2 === 0 ? boxMods + 1 : boxMods;
      logoStart = Math.floor((size - oddBox) / 2);
      logoEnd = logoStart + oddBox;
    }

    // Draw data modules
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!qr.modules[y][x]) continue;
        if (isFinderZone(x, y, size)) continue;
        if (logoUrl && x >= logoStart && x < logoEnd && y >= logoStart && y < logoEnd) continue;

        const px = ox + x;
        const py = oy + y;
        if (shape === 'dots') {
          parts.push(`<circle cx="${px + 0.5}" cy="${py + 0.5}" r="0.43" fill="${fg}"/>`);
        } else if (shape === 'rounded') {
          parts.push(`<rect x="${px + 0.06}" y="${py + 0.06}" width="0.88" height="0.88" rx="0.28" fill="${fg}"/>`);
        } else if (shape === 'diamond') {
          parts.push(`<polygon points="${px + 0.5},${py + 0.05} ${px + 0.95},${py + 0.5} ${px + 0.5},${py + 0.95} ${px + 0.05},${py + 0.5}" fill="${fg}"/>`);
        } else {
          parts.push(`<rect x="${px}" y="${py}" width="1.02" height="1.02" fill="${fg}"/>`);
        }
      }
    }

    // Draw 3 finder patterns with custom corner/eye styles
    const finders = [
      [0, 0],
      [size - 7, 0],
      [0, size - 7],
    ];
    finders.forEach(([fx, fy]) => {
      const x = ox + fx;
      const y = oy + fy;
      const outerRx = corner === 'circle' ? 3.5 : corner === 'rounded' ? 1.8 : 0;
      const innerRx = corner === 'circle' ? 1.5 : corner === 'rounded' ? 0.75 : 0;
      parts.push(
        `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" rx="${outerRx}" fill="none" stroke="${eyeColor}" stroke-width="1"/>`
      );
      parts.push(
        `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx="${innerRx}" fill="${eyeColor}"/>`
      );
    });

    // Optional center logo
    if (logoUrl) {
      const lx = ox + logoStart + 0.4;
      const ly = oy + logoStart + 0.4;
      const lw = logoEnd - logoStart - 0.8;
      if (!transparent) {
        parts.push(`<rect x="${lx - 0.3}" y="${ly - 0.3}" width="${lw + 0.6}" height="${lw + 0.6}" rx="1.2" fill="${bg}"/>`);
      }
      parts.push(`<image href="${logoUrl}" x="${lx}" y="${ly}" width="${lw}" height="${lw}" preserveAspectRatio="xMidYMid meet"/>`);
    }

    // Optional bottom frame label
    if (frame === 'label') {
      const barY = qrDim + padFrame + 0.8;
      const barH = labelH + 0.4;
      const safeLabel = (frameText || 'SCAN ME').replace(/[<>&]/g, '');
      parts.push(
        `<rect x="1.2" y="${barY}" width="${viewW - 2.4}" height="${barH}" rx="1.8" fill="${fg}"/>`
      );
      parts.push(
        `<text x="${viewW / 2}" y="${barY + barH * 0.68}" text-anchor="middle" fill="${transparent ? '#ffffff' : bg}" font-family="sans-serif" font-weight="700" font-size="3.6" letter-spacing="0.35">${safeLabel}</text>`
      );
    }

    parts.push('</svg>');
    return { svg: parts.join(''), viewW, viewH };
  }

  function render() {
    const payload = getPayload();
    const eccSlider = Number($('#qr-ecc').value);
    // Auto-use High ECC if logo is present so QR remains scannable
    const effectiveIdx = logoDataUrl ? 3 : eccSlider;
    const ecl = ECC_LEVELS[effectiveIdx];
    $('#qr-ecc-out').textContent = logoDataUrl ? 'Strongest (H — auto for logo)' : ECC_LABELS[eccSlider];

    const fg = $('#qr-fg').value;
    const eyeColor = $('#qr-eye-color').value;
    const bg = $('#qr-bg').value;
    const transparent = $('#qr-transparent').checked;
    const frameText = $('#qr-frame-text').value;

    const ratio = contrastRatio(fg, bg);
    const warn = $('#qr-contrast-warn');
    if (!transparent && ratio < 4.0) {
      warn.hidden = false;
      warn.textContent = `Low contrast (${ratio.toFixed(1)}:1). Use darker foreground and lighter background for reliable scanning.`;
    } else {
      warn.hidden = true;
    }

    try {
      const qr = window.TPDQR.encode(payload, ecl);
      const { svg } = buildSvg(qr, {
        fg,
        eyeColor,
        bg,
        transparent,
        shape: moduleShape,
        corner: cornerShape,
        frame: frameStyle,
        frameText,
        logoUrl: logoDataUrl,
      });
      currentSvgString = svg;
      $('#qr-preview').innerHTML = svg;
      $('#qr-meta').textContent = `Version ${qr.version} · ${qr.size}×${qr.size} modules · ECC ${ecl}`;
      $('#qr-status').textContent = '';
    } catch (err) {
      $('#qr-status').textContent = err.message || 'Could not encode this content.';
    }
  }

  function svgToCanvas(pxSize) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([currentSvgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const aspect = img.height / img.width || 1;
        const canvas = document.createElement('canvas');
        canvas.width = pxSize;
        canvas.height = Math.round(pxSize * aspect);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      img.onerror = (e) => {
        URL.revokeObjectURL(url);
        reject(e);
      };
      img.src = url;
    });
  }

  // Minimal zero-dependency PDF builder wrapping a high-res JPEG canvas image
  function createSimplePdfFromJpeg(jpegBytes, imgW, imgH) {
    const pageW = 595; // A4 pt
    const pageH = 842;
    const drawW = 360;
    const drawH = Math.round((drawW * imgH) / imgW);
    const x = Math.round((pageW - drawW) / 2);
    const y = Math.round((pageH - drawH) / 2);

    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let len = 0;

    const pushBytes = (u8) => {
      chunks.push(u8);
      len += u8.length;
    };
    const pushStr = (s) => pushBytes(enc.encode(s));

    pushStr('%PDF-1.4\n');
    const objStart = () => offsets.push(len);

    // 1: Catalog
    objStart();
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    // 2: Pages
    objStart();
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    // 3: Page
    objStart();
    pushStr(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
    );
    // 4: Image XObject
    objStart();
    pushStr(
      `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');
    // 5: Content stream
    const streamStr = `q ${drawW} 0 0 ${drawH} ${x} ${y} cm /Im0 Do Q\n`;
    objStart();
    pushStr(`5 0 obj\n<< /Length ${streamStr.length} >>\nstream\n${streamStr}endstream\nendobj\n`);

    const xrefPos = len;
    pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function downloadQr() {
    const fmt = $('#qr-format').value;
    const res = Number($('#qr-res').value);
    if (fmt === 'svg') {
      triggerDownload(new Blob([currentSvgString], { type: 'image/svg+xml' }), 'privacy-desk-qr.svg');
      $('#qr-status').textContent = 'Downloaded vector SVG locally.';
      return;
    }
    const canvas = await svgToCanvas(res);
    if (fmt === 'png') {
      canvas.toBlob((blob) => {
        if (blob) triggerDownload(blob, `privacy-desk-qr-${res}px.png`);
        $('#qr-status').textContent = `Downloaded ${res}px PNG locally.`;
      }, 'image/png');
    } else if (fmt === 'pdf') {
      // Ensure white background for JPEG-in-PDF
      const flat = document.createElement('canvas');
      flat.width = canvas.width;
      flat.height = canvas.height;
      const ctx = flat.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, flat.width, flat.height);
      ctx.drawImage(canvas, 0, 0);
      const dataUrl = flat.toDataURL('image/jpeg', 0.95);
      const bin = atob(dataUrl.split(',')[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const pdfBlob = createSimplePdfFromJpeg(bytes, flat.width, flat.height);
      triggerDownload(pdfBlob, 'privacy-desk-qr.pdf');
      $('#qr-status').textContent = 'Downloaded print-ready PDF locally.';
    }
  }

  async function copyQrImage() {
    try {
      const canvas = await svgToCanvas(1024);
      canvas.toBlob(async (blob) => {
        if (!blob || !navigator.clipboard?.write) {
          $('#qr-status').textContent = 'Image copy is not supported in this browser — use Download PNG instead.';
          return;
        }
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        $('#qr-status').textContent = 'QR code image copied to clipboard.';
      }, 'image/png');
    } catch (e) {
      $('#qr-status').textContent = 'Could not copy image — use Download PNG instead.';
    }
  }

  // Content type tabs
  $$('[data-qr-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      contentType = btn.dataset.qrTab;
      $$('[data-qr-tab]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $$('[data-qr-panel]').forEach((p) => {
        p.hidden = p.dataset.qrPanel !== contentType;
      });
      render();
    });
  });

  // Shape, corner, frame buttons
  $$('[data-qr-shape]').forEach((btn) => {
    btn.addEventListener('click', () => {
      moduleShape = btn.dataset.qrShape;
      $$('[data-qr-shape]').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });
  $$('[data-qr-corner]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cornerShape = btn.dataset.qrCorner;
      $$('[data-qr-corner]').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    });
  });
  $$('[data-qr-frame]').forEach((btn) => {
    btn.addEventListener('click', () => {
      frameStyle = btn.dataset.qrFrame;
      $$('[data-qr-frame]').forEach((b) => b.classList.toggle('active', b === btn));
      $('#qr-frame-text-wrap').hidden = frameStyle !== 'label';
      render();
    });
  });

  // Color hex sync
  [
    ['#qr-fg', '#qr-fg-hex'],
    ['#qr-eye-color', '#qr-eye-hex'],
    ['#qr-bg', '#qr-bg-hex'],
  ].forEach(([pickerSel, hexSel]) => {
    const picker = $(pickerSel);
    const hex = $(hexSel);
    picker.addEventListener('input', () => {
      hex.value = picker.value.toUpperCase();
      render();
    });
    hex.addEventListener('change', () => {
      if (/^#[0-9a-fA-F]{6}$/.test(hex.value.trim())) {
        picker.value = hex.value.trim();
        render();
      }
    });
  });

  // Logo upload
  $('#qr-logo-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      logoDataUrl = reader.result;
      $('#qr-logo-clear').hidden = false;
      render();
    };
    reader.readAsDataURL(file);
  });
  $('#qr-logo-clear').addEventListener('click', () => {
    logoDataUrl = null;
    $('#qr-logo-file').value = '';
    $('#qr-logo-clear').hidden = true;
    render();
  });

  // Live re-render on all inputs
  $$(
    '#qr-url, #qr-text, #qr-wifi-ssid, #qr-wifi-pass, #qr-wifi-enc, #qr-wifi-hidden, #qr-vc-name, #qr-vc-phone, #qr-vc-email, #qr-vc-org, #qr-vc-web, #qr-wa-phone, #qr-wa-msg, #qr-em-to, #qr-em-sub, #qr-em-body, #qr-ecc, #qr-transparent, #qr-frame-text'
  ).forEach((el) => {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });

  $('#qr-download').addEventListener('click', downloadQr);
  $('#qr-copy-img').addEventListener('click', copyQrImage);

  render();
})();
