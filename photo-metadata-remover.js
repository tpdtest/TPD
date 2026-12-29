(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const items = [];

  const EXIF_TAGS = {
    0x010f: 'Camera Make',
    0x0110: 'Camera Model',
    0x0112: 'Orientation',
    0x0131: 'Software / Editor',
    0x0132: 'File Date/Time',
    0x013b: 'Artist / Author',
    0x8298: 'Copyright',
    0x9003: 'Date Taken (Original)',
    0x9004: 'Date Digitized',
    0x9286: 'User Comment',
    0xa430: 'Camera Owner',
    0xa431: 'Body Serial Number',
    0xa434: 'Lens Model',
  };

  function readAscii(view, offset, len) {
    let out = '';
    for (let i = 0; i < len && offset + i < view.byteLength; i++) {
      const c = view.getUint8(offset + i);
      if (c === 0) break;
      out += String.fromCharCode(c);
    }
    return out.trim();
  }

  function parseRational(view, offset, le) {
    if (offset + 8 > view.byteLength) return 0;
    const num = view.getUint32(offset, le);
    const den = view.getUint32(offset + 4, le);
    return den ? num / den : 0;
  }

  function parseJpegMetadata(buffer) {
    const view = new DataView(buffer);
    const tags = [];
    let hasGps = false;
    let hasAiTag = false;

    if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) {
      return { tags, hasGps, hasAiTag };
    }

    let offset = 2;
    while (offset + 4 < view.byteLength) {
      const marker = view.getUint16(offset, false);
      offset += 2;
      if (marker === 0xffda || marker === 0xffd9) break;
      const segLen = view.getUint16(offset, false);
      if (segLen < 2 || offset + segLen > view.byteLength) break;

      // APP1: EXIF or XMP
      if (marker === 0xffe1) {
        const header = readAscii(view, offset + 2, 29);
        if (header.startsWith('Exif')) {
          const tiffStart = offset + 8;
          if (tiffStart + 8 < view.byteLength) {
            const le = view.getUint16(tiffStart, false) === 0x4949;
            const firstIfd = view.getUint32(tiffStart + 4, le);
            const readIfd = (ifdOff, isGps = false) => {
              const base = tiffStart + ifdOff;
              if (base + 2 > view.byteLength) return {};
              const count = view.getUint16(base, le);
              const found = {};
              for (let i = 0; i < count; i++) {
                const entry = base + 2 + i * 12;
                if (entry + 12 > view.byteLength) break;
                const tag = view.getUint16(entry, le);
                const type = view.getUint16(entry + 2, le);
                const cnt = view.getUint32(entry + 4, le);
                const valOff = entry + 8;

                if (!isGps && tag === 0x8769) {
                  readIfd(view.getUint32(valOff, le), false);
                } else if (!isGps && tag === 0x8825) {
                  hasGps = true;
                  const gpsData = readIfd(view.getUint32(valOff, le), true);
                  if (gpsData.lat != null && gpsData.lon != null) {
                    tags.push({
                      group: 'GPS Location',
                      key: 'Coordinates',
                      value: `${gpsData.lat.toFixed(5)}, ${gpsData.lon.toFixed(5)}`,
                      risk: 'high',
                    });
                  } else {
                    tags.push({ group: 'GPS Location', key: 'GPS Block', value: 'Present in EXIF', risk: 'high' });
                  }
                } else if (isGps) {
                  if (tag === 1) found.latRef = readAscii(view, valOff, 2);
                  if (tag === 3) found.lonRef = readAscii(view, valOff, 2);
                  if (tag === 2 && type === 5 && cnt === 3) {
                    const ptr = tiffStart + view.getUint32(valOff, le);
                    const d = parseRational(view, ptr, le);
                    const m = parseRational(view, ptr + 8, le);
                    const s = parseRational(view, ptr + 16, le);
                    found.lat = d + m / 60 + s / 3600;
                  }
                  if (tag === 4 && type === 5 && cnt === 3) {
                    const ptr = tiffStart + view.getUint32(valOff, le);
                    const d = parseRational(view, ptr, le);
                    const m = parseRational(view, ptr + 8, le);
                    const s = parseRational(view, ptr + 16, le);
                    found.lon = d + m / 60 + s / 3600;
                  }
                } else if (EXIF_TAGS[tag]) {
                  let val = '';
                  if (type === 2) {
                    const ptr = cnt > 4 ? tiffStart + view.getUint32(valOff, le) : valOff;
                    val = readAscii(view, ptr, Math.min(cnt, 160));
                  } else if (type === 3) {
                    val = String(view.getUint16(valOff, le));
                  }
                  if (val) {
                    if (/midjourney|dall-e|stable diffusion|comfyui|firefly|c2pa|adobe/i.test(val)) hasAiTag = true;
                    tags.push({ group: 'EXIF', key: EXIF_TAGS[tag], value: val, risk: 'medium' });
                  }
                }
              }
              if (isGps) {
                if (found.lat != null && found.latRef === 'S') found.lat = -found.lat;
                if (found.lon != null && found.lonRef === 'W') found.lon = -found.lon;
              }
              return found;
            };
            readIfd(firstIfd, false);
          }
        } else if (header.includes('http://ns.adobe.com/xap')) {
          const xmpSnippet = readAscii(view, offset + 2, Math.min(segLen - 2, 2000));
          const aiMatch = /c2pa|digitalSourceType|trainedAlgorithmicMedia|Midjourney|DALL|Firefly|Stable/i.test(xmpSnippet);
          if (aiMatch) hasAiTag = true;
          tags.push({
            group: 'XMP / AI',
            key: aiMatch ? 'XMP & AI/C2PA Metadata' : 'XMP Packet',
            value: `${segLen} bytes embedded`,
            risk: aiMatch ? 'high' : 'medium',
          });
        }
      } else if (marker === 0xffed) {
        tags.push({ group: 'IPTC', key: 'Photoshop / IPTC Data', value: `${segLen} bytes embedded`, risk: 'medium' });
      } else if (marker === 0xfffe) {
        const comment = readAscii(view, offset + 2, Math.min(segLen - 2, 160));
        tags.push({ group: 'Comment', key: 'JPEG Comment', value: comment || `${segLen} bytes`, risk: 'medium' });
      } else if (marker === 0xffeb) {
        hasAiTag = true;
        tags.push({ group: 'C2PA / JUMBF', key: 'Content Credentials (AI/Provenance)', value: `${segLen} bytes`, risk: 'high' });
      }

      offset += segLen;
    }

    return { tags, hasGps, hasAiTag };
  }

  function parsePngMetadata(buffer) {
    const view = new DataView(buffer);
    const tags = [];
    let hasGps = false;
    let hasAiTag = false;

    if (view.byteLength < 8 || view.getUint32(0, false) !== 0x89504e47) {
      return { tags, hasGps, hasAiTag };
    }

    let offset = 8;
    while (offset + 12 <= view.byteLength) {
      const length = view.getUint32(offset, false);
      const type = readAscii(view, offset + 4, 4);
      const dataStart = offset + 8;

      if (type === 'tEXt' || type === 'iTXt' || type === 'zTXt') {
        const raw = readAscii(view, dataStart, Math.min(length, 240));
        const parts = raw.split('\0');
        const key = parts[0] || type;
        const val = raw.slice(key.length).replace(/\0+/g, ' ').trim();
        const isAi = /prompt|parameters|workflow|dream|c2pa|software|midjourney|comfy|stable|comment/i.test(key + ' ' + val);
        if (isAi) hasAiTag = true;
        tags.push({
          group: isAi ? 'AI / PNG Text' : 'PNG Chunk',
          key: `${type}: ${key}`,
          value: val ? (val.length > 110 ? val.slice(0, 110) + '…' : val) : `${length} bytes`,
          risk: isAi ? 'high' : 'medium',
        });
      } else if (type === 'eXIf') {
        tags.push({ group: 'EXIF', key: 'PNG eXIf Chunk', value: `${length} bytes embedded`, risk: 'high' });
      }
      offset += 12 + length;
      if (type === 'IEND') break;
    }

    return { tags, hasGps, hasAiTag };
  }

  function formatBytes(b) {
    if (b < 1024) return `${b} B`;
    if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  }

  function cleanImageViaCanvas(file, outMime, quality) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (outMime === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error('Encoding failed'));
            resolve({ blob, width: canvas.width, height: canvas.height });
          },
          outMime,
          quality
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Could not decode image'));
      };
      img.src = url;
    });
  }

  function resolveOutputMime(file) {
    const choice = $('#exif-format').value;
    if (choice !== 'original') return choice;
    if (file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/jpeg') return file.type;
    return 'image/jpeg';
  }

  function extForMime(mime) {
    if (mime === 'image/png') return 'png';
    if (mime === 'image/webp') return 'webp';
    return 'jpg';
  }

  function downloadBlob(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderItems() {
    const list = $('#exif-list');
    list.replaceChildren();
    $('#exif-actions-bar').hidden = items.length === 0;

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'exif-item';

      const riskLevel = item.hasGps || item.hasAiTag ? 'high' : item.tags.length > 0 ? 'medium' : 'low';
      const riskLabel = item.cleanedBlob
        ? 'Cleaned · 0 tags remaining'
        : riskLevel === 'high'
          ? item.hasGps
            ? 'High Risk · GPS / Hidden Data Found'
            : 'Hidden AI / Provenance Metadata Found'
          : riskLevel === 'medium'
            ? `${item.tags.length} Metadata Tag${item.tags.length === 1 ? '' : 's'} Found`
            : 'No EXIF Tags Detected (Safe to Re-encode)';

      const top = document.createElement('div');
      top.className = 'exif-item-head';

      const thumb = document.createElement('img');
      thumb.src = item.thumbUrl;
      thumb.alt = '';
      thumb.className = 'exif-thumb';

      const info = document.createElement('div');
      info.className = 'exif-info';
      const title = document.createElement('strong');
      title.textContent = item.file.name;
      const meta = document.createElement('p');
      meta.className = 'small muted';
      meta.textContent = item.cleanedBlob
        ? `Original: ${formatBytes(item.file.size)} → Clean: ${formatBytes(item.cleanedBlob.size)} (${item.dims})`
        : `Size: ${formatBytes(item.file.size)} · Type: ${item.file.type || 'image'}`;
      const pill = document.createElement('span');
      pill.className = `risk-pill risk-${item.cleanedBlob ? 'clean' : riskLevel}`;
      pill.textContent = riskLabel;
      info.append(title, meta, pill);

      const btnWrap = document.createElement('div');
      btnWrap.className = 'exif-item-btns';

      const cleanBtn = document.createElement('button');
      cleanBtn.type = 'button';
      cleanBtn.className = item.cleanedBlob ? 'btn' : 'btn solid';
      cleanBtn.textContent = item.cleanedBlob ? 'Download Clean Photo' : 'Strip Metadata';
      cleanBtn.addEventListener('click', async () => {
        if (item.cleanedBlob) {
          const base = item.file.name.replace(/\.[^.]+$/, '');
          downloadBlob(item.cleanedBlob, `${base}-clean.${extForMime(item.cleanedMime)}`);
          return;
        }
        await stripOne(item);
      });
      btnWrap.append(cleanBtn);

      top.append(thumb, info, btnWrap);
      card.append(top);

      if (item.tags.length > 0 && !item.cleanedBlob) {
        const details = document.createElement('details');
        details.className = 'exif-details';
        details.open = true;
        const summary = document.createElement('summary');
        summary.textContent = `Inspect ${item.tags.length} hidden metadata field${item.tags.length === 1 ? '' : 's'}`;
        const table = document.createElement('div');
        table.className = 'exif-table';
        item.tags.forEach((t) => {
          const row = document.createElement('div');
          row.className = 'exif-row';
          const k = document.createElement('span');
          k.className = 'exif-k';
          k.textContent = `${t.group} · ${t.key}`;
          const v = document.createElement('span');
          v.className = 'exif-v';
          v.textContent = t.value;
          row.append(k, v);
          table.append(row);
        });
        details.append(summary, table);
        card.append(details);
      }

      list.append(card);
    });
  }

  async function stripOne(item) {
    const outMime = resolveOutputMime(item.file);
    const quality = Number($('#exif-quality').value) / 100;
    const { blob, width, height } = await cleanImageViaCanvas(item.file, outMime, quality);
    item.cleanedBlob = blob;
    item.cleanedMime = outMime;
    item.dims = `${width}×${height}`;
    renderItems();
  }

  async function handleFiles(fileList) {
    for (const file of [...fileList]) {
      if (!file.type.startsWith('image/')) continue;
      const buf = await file.arrayBuffer();
      const parsed = file.type === 'image/png' ? parsePngMetadata(buf) : parseJpegMetadata(buf);
      items.push({
        file,
        thumbUrl: URL.createObjectURL(file),
        tags: parsed.tags,
        hasGps: parsed.hasGps,
        hasAiTag: parsed.hasAiTag,
        cleanedBlob: null,
        cleanedMime: null,
        dims: '',
      });
    }
    renderItems();
  }

  const drop = $('#exif-drop');
  const input = $('#exif-input');

  drop.addEventListener('click', () => input.click());
  drop.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      input.click();
    }
  });
  drop.addEventListener('dragover', (e) => {
    e.preventDefault();
    drop.classList.add('dragover');
  });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragover'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('dragover');
    if (e.dataTransfer?.files) handleFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', (e) => {
    if (e.target.files) handleFiles(e.target.files);
    input.value = '';
  });

  $('#exif-quality').addEventListener('input', (e) => {
    $('#exif-quality-out').textContent = `${e.target.value}%`;
  });

  $('#exif-strip-all').addEventListener('click', async () => {
    for (const item of items) {
      await stripOne(item);
    }
    $('#exif-status').textContent = `Cleaned ${items.length} photo${items.length === 1 ? '' : 's'} locally. Click Download to save.`;
  });

  $('#exif-download-all').addEventListener('click', async () => {
    for (const item of items) {
      if (!item.cleanedBlob) await stripOne(item);
      const base = item.file.name.replace(/\.[^.]+$/, '');
      downloadBlob(item.cleanedBlob, `${base}-clean.${extForMime(item.cleanedMime)}`);
    }
  });

  $('#exif-clear').addEventListener('click', () => {
    items.forEach((it) => URL.revokeObjectURL(it.thumbUrl));
    items.length = 0;
    $('#exif-status').textContent = '';
    renderItems();
  });
})();
