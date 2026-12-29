(() => {
  const $ = (s, r = document) => r.querySelector(s);

  let latestReport = null;

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function getWebGLInfo() {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) return { vendor: 'Unavailable / Blocked', renderer: 'Unavailable / Blocked' };
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        return {
          vendor: gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || 'Masked',
          renderer: gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'Masked',
        };
      }
      return {
        vendor: gl.getParameter(gl.VENDOR) || 'Generic',
        renderer: gl.getParameter(gl.RENDERER) || 'Generic',
      };
    } catch (e) {
      return { vendor: 'Blocked', renderer: 'Blocked' };
    }
  }

  async function getCanvasHash() {
    try {
      const c = document.createElement('canvas');
      c.width = 240;
      c.height = 50;
      const ctx = c.getContext('2d');
      ctx.textBaseline = 'top';
      ctx.font = '16px Arial, sans-serif';
      ctx.fillStyle = '#11151a';
      ctx.fillRect(0, 0, 240, 50);
      ctx.fillStyle = '#27c281';
      ctx.fillText('The Privacy Desk · Local Test', 8, 12);
      ctx.strokeStyle = '#9c82ff';
      ctx.beginPath();
      ctx.arc(210, 25, 14, 0, Math.PI * 2);
      ctx.stroke();
      const dataUrl = c.toDataURL();
      const hash = await sha256Hex(dataUrl);
      return hash.slice(0, 16);
    } catch (e) {
      return 'Blocked / Protected';
    }
  }

  async function getAudioHash() {
    try {
      const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!Ctx) return 'Unavailable / Blocked';
      const ctx = new Ctx(1, 4096, 44100);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(10000, ctx.currentTime);
      const comp = ctx.createDynamicsCompressor();
      osc.connect(comp);
      comp.connect(ctx.destination);
      osc.start(0);
      const rendered = await ctx.startRendering();
      const ch = rendered.getChannelData(0).slice(1000, 1100);
      const sig = Array.from(ch, (v) => v.toFixed(5)).join(',');
      return (await sha256Hex(sig)).slice(0, 16);
    } catch (e) {
      return 'Blocked / Protected';
    }
  }

  function detectFonts() {
    try {
      const testFonts = ['Arial', 'Georgia', 'Times New Roman', 'Courier New', 'Verdana', 'Helvetica', 'Segoe UI', 'Roboto', 'Ubuntu', 'SF Pro Text'];
      const c = document.createElement('canvas');
      const ctx = c.getContext('2d');
      const sample = 'mmmmmmmmmmlli';
      ctx.font = '48px monospace';
      const baseW = ctx.measureText(sample).width;
      const detected = testFonts.filter((f) => {
        ctx.font = `48px "${f}", monospace`;
        return Math.abs(ctx.measureText(sample).width - baseW) > 0.5;
      });
      return detected.length ? `${detected.length} probed (${detected.slice(0, 4).join(', ')}…)` : 'Masked / Minimal';
    } catch (e) {
      return 'Blocked';
    }
  }

  function addRows(containerId, rows) {
    const el = $(containerId);
    if (!el) return;
    el.replaceChildren();
    rows.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'exif-row';
      const ks = document.createElement('span');
      ks.className = 'exif-k';
      ks.textContent = k;
      const vs = document.createElement('span');
      vs.className = 'exif-v';
      vs.textContent = String(v);
      row.append(ks, vs);
      el.append(row);
    });
  }

  async function runAudit() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    const utcOffset = -new Date().getTimezoneOffset() / 60;
    const utcStr = `UTC${utcOffset >= 0 ? '+' : ''}${utcOffset}`;
    const langs = navigator.languages?.join(', ') || navigator.language || 'Unknown';
    const gl = getWebGLInfo();
    const [canvasHash, audioHash] = await Promise.all([getCanvasHash(), getAudioHash()]);
    const fontInfo = detectFonts();
    const dnt = navigator.doNotTrack === '1' ? 'Enabled (1)' : 'Not set';
    const gpc = navigator.globalPrivacyControl ? 'Enabled (True)' : 'Not set';
    const webrtc = typeof RTCPeerConnection !== 'undefined' ? 'API Exposed' : 'Disabled / Blocked';

    const browserRows = [
      ['User-Agent', navigator.userAgent],
      ['Platform', navigator.platform || 'Masked'],
      ['Languages', langs],
      ['Cookies enabled', navigator.cookieEnabled ? 'Yes' : 'No'],
      ['PDF viewer built-in', navigator.pdfViewerEnabled ? 'Yes' : 'No'],
      ['System fonts probe', fontInfo],
    ];

    const hardwareRows = [
      ['Screen resolution', `${screen.width} × ${screen.height} px`],
      ['Browser viewport', `${window.innerWidth} × ${window.innerHeight} px`],
      ['Color depth / Pixel ratio', `${screen.colorDepth}-bit · ${window.devicePixelRatio || 1}x`],
      ['CPU cores exposed', navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : 'Hidden'],
      ['Approx RAM exposed', navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Hidden'],
      ['Touch points', String(navigator.maxTouchPoints ?? 0)],
    ];

    const privacyRows = [
      ['Timezone (VPN leak clue)', `${tz} (${utcStr})`],
      ['Global Privacy Control (GPC)', gpc],
      ['Do Not Track (DNT)', dnt],
      ['WebRTC PeerConnection', webrtc],
      ['WebGL GPU Vendor', gl.vendor],
      ['WebGL GPU Renderer', gl.renderer],
      ['Local Canvas hash', canvasHash],
      ['Local AudioContext hash', audioHash],
    ];

    addRows('#fp-browser', browserRows);
    addRows('#fp-hardware', hardwareRows);
    addRows('#fp-privacy', privacyRows);

    const reportObj = {
      browser: Object.fromEntries(browserRows),
      hardware: Object.fromEntries(hardwareRows),
      privacy: Object.fromEntries(privacyRows),
    };
    const fullHash = await sha256Hex(JSON.stringify(reportObj));
    latestReport = { fingerprintHash: fullHash, ...reportObj };

    $('#fp-hash').textContent = fullHash.slice(0, 32);

    let exposurePoints = 0;
    const tips = [];
    if (gl.renderer && !/blocked|masked|generic/i.test(gl.renderer)) {
      exposurePoints += 2;
      tips.push('Your exact GPU renderer is visible via WebGL. Use Firefox ResistFingerprinting, LibreWolf, or Brave Shields (Strict) to mask it.');
    }
    if (canvasHash !== 'Blocked / Protected') {
      exposurePoints += 2;
      tips.push('Canvas 2D fingerprinting is active. Brave or Mullvad Browser randomizes or blocks canvas readback.');
    }
    if (audioHash !== 'Blocked / Protected' && audioHash !== 'Unavailable / Blocked') {
      exposurePoints += 1;
      tips.push('AudioContext returns a unique hardware DSP signature. Anti-fingerprinting browsers neutralize this signal.');
    }
    if (!navigator.globalPrivacyControl) {
      exposurePoints += 1;
      tips.push('Enable Global Privacy Control (GPC) in your browser settings to legally opt out of data sales.');
    }
    if (navigator.deviceMemory || (navigator.hardwareConcurrency && navigator.hardwareConcurrency > 2)) {
      exposurePoints += 1;
    }

    const pill = $('#fp-exposure');
    if (exposurePoints >= 5) {
      pill.textContent = 'High Fingerprinting Exposure';
      pill.className = 'risk-pill risk-high';
    } else if (exposurePoints >= 3) {
      pill.textContent = 'Moderate Fingerprinting Exposure';
      pill.className = 'risk-pill risk-medium';
    } else {
      pill.textContent = 'Strong Anti-Fingerprinting Protection';
      pill.className = 'risk-pill risk-clean';
    }

    const tipsEl = $('#fp-tips');
    if (tipsEl) {
      tipsEl.replaceChildren();
      if (!tips.length) {
        const li = document.createElement('li');
        li.className = 'finding-ok';
        li.textContent = 'Great job — your browser is actively masking key fingerprinting surfaces.';
        tipsEl.append(li);
      } else {
        tips.forEach((t) => {
          const li = document.createElement('li');
          li.className = 'finding-tip';
          li.textContent = t;
          tipsEl.append(li);
        });
      }
    }

    $('#fp-results').hidden = false;
  }

  $('#fp-run').addEventListener('click', runAudit);
  $('#fp-copy').addEventListener('click', async (e) => {
    if (!latestReport) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(latestReport, null, 2));
      const btn = e.currentTarget;
      btn.textContent = 'Copied JSON!';
      setTimeout(() => (btn.textContent = 'Copy JSON report'), 1600);
    } catch (err) {}
  });

  runAudit();
})();
