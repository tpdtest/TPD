(() => {
  const $ = (s, r = document) => r.querySelector(s);

  const EXACT_TRACKERS = new Set([
    'fbclid','gclid','gbraid','wbraid','dclid','msclkid','yclid','twclid','ttclid','li_fat_id',
    'igshid','igsh','si','pp','feature','ref','ref_src','ref_url','referrer','source','src',
    'mc_cid','mc_eid','mkt_tok','_hsenc','_hsmi','hsctatracking','vero_id','oly_anon_id','oly_enc_id',
    'spm','scm','s','t','c','aff_id','affiliate','aff_sub','clickid','click_id','trk','trkcampaign',
    'qid','sr','dib','dib_tag','keywords','psc','sprefix','crid','th','tag','linkcode','camp','creative',
    'creativeasin','ascsubtag','ie','node','rnid','pf_rd_r','pf_rd_p','pf_rd_m','pf_rd_s','pf_rd_t','pf_rd_i',
    'pd_rd_r','pd_rd_w','pd_rd_wg','content-id','_ga','_gl','_ke','guccounter','guce_referrer','guce_referrer_sig',
    'ncid','ocid','sr_share','share_id','rdid','mibextid','rdt','share_app_id','u_code','sec_uid','tt_from',
    'ck_subscriber_id','s_kwcid','ef_id','wickedid','epik','irclickid','irgwc','rb_clickid','s_cid',
    'sc_channel','sc_campaign','sc_content','sc_medium','sc_outcome','sc_geo','sc_country',
    '__tn__','__cft__','__xts__','e','h','at_medium','at_campaign','at_custom1','at_custom2',
    'campaign_id','ad_id','adset_id','placement','site_source_name','fb_action_ids','fb_action_types',
    'subid','subid1','subid2','subid3','tracking_id','trackid','trkid','refid','referer'
  ]);

  const PREFIX_TRACKERS = [
    'utm_', 'hsa_', 'pk_', 'mtm_', 'mc_', 'pf_rd_', 'pd_rd_', 'ga_', 'icid', 'fb_', 'ig_', 'tt_',
    'vero_', 'oly_', 'sc_', 'at_', '_hs', 'mkt_', 'ad_'
  ];

  const SAMPLES = [
    'https://www.google.com/url?q=https://www.youtube.com/watch?v=dQw4w9WgXcQ%26si=AbCdEfGh123456%26feature=shared',
    'https://l.facebook.com/l.php?u=https%3A%2F%2Fexample.com%2Farticle%3Ffbclid%3DIwAR3xYz%26utm_source%3Dsocial',
    'https://www.amazon.com/Privacy-Hardware-Key/dp/B09EXAMPLE/ref=sr_1_3?crid=XYZ&keywords=privacy&qid=1700000&sprefix=priv&sr=8-3&tag=tracker-20',
  ];

  function isTracker(key) {
    const k = key.toLowerCase();
    if (EXACT_TRACKERS.has(k)) return true;
    return PREFIX_TRACKERS.some((p) => k.startsWith(p));
  }

  function unwrapRedirect(u, removed) {
    const host = u.hostname.toLowerCase();
    let target = null;
    if ((host.includes('google.') && u.pathname === '/url') || (host.includes('youtube.com') && u.pathname === '/redirect')) {
      target = u.searchParams.get('q') || u.searchParams.get('url');
    } else if (host === 'l.facebook.com' || host === 'lm.facebook.com' || host === 'l.instagram.com') {
      target = u.searchParams.get('u');
    } else if (host.endsWith('safelinks.protection.outlook.com')) {
      target = u.searchParams.get('url');
    } else if (host === 'www.linkedin.com' && u.pathname.startsWith('/redir/')) {
      target = u.searchParams.get('url');
    }
    if (target) {
      try {
        const inner = new URL(target);
        removed.push(`unwrapped:${host}`);
        return inner;
      } catch (e) {}
    }
    return u;
  }

  function inspectSafety(u) {
    const warnings = [];
    if (u.protocol === 'http:') warnings.push('Unencrypted HTTP (no HTTPS)');
    if (u.username || u.password) warnings.push('Contains @ credential spoofing');
    if (u.hostname.includes('xn--')) warnings.push('Punycode / IDN look-alike domain (xn--)');
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(u.hostname)) warnings.push('Raw IP address host (common in phishing)');
    return warnings;
  }

  function cleanSingleUrl(raw, opts) {
    let trimmed = raw.trim();
    if (!trimmed) return null;
    if (!/^https?:\/\//i.test(trimmed) && /^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) {
      trimmed = 'https://' + trimmed;
    }

    let u;
    try {
      u = new URL(trimmed);
    } catch (e) {
      return { error: 'Not a valid URL', raw };
    }

    const removed = [];

    if (opts.unwrapRedirects) {
      u = unwrapRedirect(u, removed);
    }

    const params = [...u.searchParams.entries()];

    if (opts.stripAll) {
      params.forEach(([k]) => removed.push(k));
      u.search = '';
    } else {
      const kept = new URLSearchParams();
      params.forEach(([k, v]) => {
        if (isTracker(k)) removed.push(k);
        else kept.append(k, v);
      });
      u.search = kept.toString();
    }

    if (opts.cleanAmazon && /(^|\.)amazon\.[a-z.]+$/i.test(u.hostname)) {
      const m = u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
      if (m) {
        u.pathname = '/dp/' + m[1].toUpperCase();
        u.search = '';
        if (!removed.includes('amazon-ref-path')) removed.push('amazon-ref-path');
      }
    }

    if (opts.stripHash && u.hash) {
      removed.push('#fragment');
      u.hash = '';
    }

    const cleaned = u.toString();
    const warnings = inspectSafety(u);
    return {
      raw: trimmed,
      cleaned,
      removed: [...new Set(removed)],
      warnings,
      savedChars: Math.max(0, trimmed.length - cleaned.length),
    };
  }

  function runClean() {
    const lines = ($('#uc-input').value || '').split(/\r?\n/).filter((l) => l.trim());
    const outWrap = $('#uc-results');
    outWrap.replaceChildren();

    if (!lines.length) {
      $('#uc-summary').hidden = true;
      return;
    }

    const opts = {
      stripAll: $('#uc-strip-all').checked,
      cleanAmazon: $('#uc-amazon').checked,
      stripHash: $('#uc-hash').checked,
      unwrapRedirects: $('#uc-unwrap') ? $('#uc-unwrap').checked : true,
    };

    const results = lines.map((l) => cleanSingleUrl(l, opts)).filter(Boolean);
    const valid = results.filter((r) => !r.error);
    const totalTrackers = valid.reduce((acc, r) => acc + r.removed.length, 0);
    const totalSaved = valid.reduce((acc, r) => acc + r.savedChars, 0);

    $('#uc-summary').hidden = false;
    $('#uc-stat-urls').textContent = String(valid.length);
    $('#uc-stat-removed').textContent = String(totalTrackers);
    $('#uc-stat-saved').textContent = `${totalSaved} chars`;

    results.forEach((res) => {
      const card = document.createElement('div');
      card.className = 'exif-item';

      if (res.error) {
        const p = document.createElement('p');
        p.className = 'small';
        p.textContent = `Skipped invalid link: ${res.raw}`;
        card.append(p);
        outWrap.append(card);
        return;
      }

      const code = document.createElement('code');
      code.className = 'clean-url-code';
      code.textContent = res.cleaned;

      const badges = document.createElement('div');
      badges.className = 'class-pills';

      if (res.warnings && res.warnings.length) {
        res.warnings.forEach((w) => {
          const sp = document.createElement('span');
          sp.className = 'risk-pill risk-medium';
          sp.textContent = `Warning: ${w}`;
          badges.append(sp);
        });
      }

      if (res.removed.length) {
        res.removed.forEach((t) => {
          const sp = document.createElement('span');
          sp.className = 'risk-pill risk-high';
          sp.textContent = t.startsWith('unwrapped:') ? `Unwrapped ${t.slice(10)}` : `Removed: ${t}`;
          badges.append(sp);
        });
      } else {
        const sp = document.createElement('span');
        sp.className = 'risk-pill risk-clean';
        sp.textContent = 'Already clean · 0 trackers found';
        badges.append(sp);
      }

      const actions = document.createElement('div');
      actions.className = 'studio-btn-row';
      actions.style.justifyContent = 'flex-start';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn solid btn-sm';
      copyBtn.textContent = 'Copy clean URL';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(res.cleaned);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => (copyBtn.textContent = 'Copy clean URL'), 1600);
        } catch (e) {}
      });

      const openLink = document.createElement('a');
      openLink.href = res.cleaned;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.className = 'btn btn-sm';
      openLink.textContent = 'Open safely ↗';

      actions.append(copyBtn, openLink);
      card.append(code, badges, actions);
      outWrap.append(card);
    });
  }

  $('#uc-clean').addEventListener('click', runClean);
  $('#uc-input').addEventListener('input', runClean);
  ['#uc-strip-all', '#uc-amazon', '#uc-hash', '#uc-unwrap'].forEach((s) => $(s)?.addEventListener('change', runClean));

  $('#uc-sample').addEventListener('click', () => {
    $('#uc-input').value = SAMPLES.join('\n');
    runClean();
  });

  $('#uc-clear').addEventListener('click', () => {
    $('#uc-input').value = '';
    runClean();
  });

  $('#uc-copy-all').addEventListener('click', async (e) => {
    const codes = [...document.querySelectorAll('.clean-url-code')].map((c) => c.textContent).join('\n');
    if (!codes) return;
    try {
      await navigator.clipboard.writeText(codes);
      const btn = e.currentTarget;
      btn.textContent = 'Copied all!';
      setTimeout(() => (btn.textContent = 'Copy all clean URLs'), 1600);
    } catch (err) {}
  });
})();
