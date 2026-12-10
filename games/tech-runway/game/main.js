// Runway 2026 Cozy Pixel Studio view (v2): generated loft backdrop, cast acting, props,
// itemized company cost ledger, real-world incidents, AI Slop/LLM velocity, and CEO reflection.
(async function () {
  const R = window.GAME_RULES;
  const K = window.GAKernel(R);
  const G = K.api;
  const params = new URLSearchParams(location.search);
  const FAST = params.has('fast');
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);

  // Publish __GA__ immediately so kernel probes and tests never wait on image/locale decode.
  const seed0 = Number(params.get('seed')) || 1;
  G.reset(seed0);
  window.__GA__ = G;

  let t = await window.GAI18n;
  const canvas = $('stage');
  const g = canvas.getContext('2d', { alpha: false });
  const css = getComputedStyle(document.documentElement);
  const role = (name) => css.getPropertyValue(`--ga-${name}`).trim();
  const FONT = css.getPropertyValue('--ga-font').trim();
  const TYPE_SMALL = css.getPropertyValue('--ga-type-small').trim();

  // ---- Generated Cozy Pixel Assets --------------------------------------------------
  const IMG = {};
  const ASSET_FILES = {
    studio: 'assets/gen/studio.png',
    'cto-calm': 'assets/gen/cast/cto-calm.png',
    'cto-hype': 'assets/gen/cast/cto-hype.png',
    'cto-stress': 'assets/gen/cast/cto-stress.png',
    'cto-ai': 'assets/gen/cast/cto-ai.png',
    'biz-pitch': 'assets/gen/cast/biz-pitch.png',
    'biz-worry': 'assets/gen/cast/biz-worry.png',
    'mentor-calm': 'assets/gen/cast/mentor-calm.png',
    'mentor-cheer': 'assets/gen/cast/mentor-cheer.png',
    'prop-kanban': 'assets/gen/props/prop-kanban.png',
    'prop-server': 'assets/gen/props/prop-server.png',
    'prop-grant': 'assets/gen/props/prop-grant.png',
    'prop-ai-core': 'assets/gen/props/prop-ai-core.png',
    'prop-vault': 'assets/gen/props/prop-vault.png',
    'prop-desk': 'assets/gen/props/prop-desk.png',
  };
  const loadImg = (key, src) => new Promise((res) => {
    const im = new Image();
    im.onload = () => { IMG[key] = im; res(); };
    im.onerror = res;
    im.src = src;
  });
  Promise.all(Object.entries(ASSET_FILES).map(([k, src]) => loadImg(k, src)));

  // ---- Camera (1344x756 matches generated 16:9 studio loft) -----------------------
  const WORLD = { w: 1344, h: 756 };
  const cam = { W: 0, H: 0, s: 1, ox: 0, oy: 0, phone: false, dpr: 1 };
  function resize() {
    cam.dpr = Math.min(2, window.devicePixelRatio || 1);
    cam.W = innerWidth;
    cam.H = innerHeight;
    canvas.width = Math.round(cam.W * cam.dpr);
    canvas.height = Math.round(cam.H * cam.dpr);
    cam.phone = cam.W / cam.H < 0.8;
    cam.s = Math.max(cam.W / WORLD.w, cam.H / WORLD.h);
    cam.ox = (cam.W - WORLD.w * cam.s) / 2;
    cam.oy = (cam.H - WORLD.h * cam.s) / 2;
    g.setTransform(cam.dpr, 0, 0, cam.dpr, 0, 0);
    g.imageSmoothingEnabled = false;
  }

  const ICONS = {
    'take-project': '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M8 7V5h8v2"/>',
    'build-product': '<path d="M12 2L3 7l9 5 9-5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    'apply-grant': '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 20h20M12 3l9 5H3l9-5z"/>',
    'adopt-ai': '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    'focus-sales': '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
    'hold-ops': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    'hire-team': '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M19 8v6M16 11h6"/>',
    'trim-costs': '<circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M16 11h6"/>',
    'bridge-credit': '<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    'repay-debt': '<path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><path d="M9 12l2 2 4-4"/>',
    'keep-steady': '<rect x="4" y="5" width="16" height="16" rx="1"/><path d="M16 3v4M8 3v4M4 10h16"/>',
  };

  const ACT_CAT = {
    'take-project': 'income',
    'build-product': 'build',
    'apply-grant': 'income',
    'adopt-ai': 'build',
    'focus-sales': 'income',
    'hold-ops': 'rest',
    'hire-team': 'build',
    'trim-costs': 'danger',
    'bridge-credit': 'risk',
    'repay-debt': 'rest',
    'keep-steady': 'rest',
  };

  const DELTA_ICONS = {
    cash: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5a2.5 2 0 0 1 5 0c0 1.5-5 1.5-5 3.5a2.5 2 0 0 0 5 0"/>',
    qrr: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
    aiReadiness: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    reputation: '<polygon points="12 3 15 9 21 10 16.5 14.5 17.5 21 12 18 6.5 21 7.5 14.5 3 10 9 9"/>',
    readiness: '<path d="M5 3v18"/><path d="M5 4h12l-2 4 2 4H5"/>',
  };

  function deltaIconSvg(key) {
    const path = DELTA_ICONS[key] || '<circle cx="12" cy="12" r="6"/>';
    return `<svg class="delta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true">${path}</svg>`;
  }

  function iconSvg(id) {
    const path = ICONS[id] || '<circle cx="12" cy="12" r="6"/>';
    const cat = ACT_CAT[id] || 'rest';
    return `<span class="act-badge" data-cat="${cat}"><svg class="act-icon" data-icon="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${path}</svg></span>`;
  }

  function safeT(key, vars) {
    try { return t(key, vars); }
    catch { return key; }
  }

  function fmtDelta(v) {
    const rounded = Math.round(v * 100) / 100;
    return rounded > 0 ? `+${rounded}` : `${rounded}`;
  }

  // ---- Cast Acting, Particles, Bark & Screen Shake ----------------------------------
  let reactUntil = 0;
  let shakeUntil = 0;
  let bark = { actor: 'cto', text: '', until: 0 };
  const particles = [];

  function spawnParticles(x, y, color, count, kind = 'spark') {
    if (FAST || CALM) return;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.25;
      const spd = kind === 'confetti' ? 1.5 + (i % 4) * 0.9 : 1.2 + (i % 3) * 0.7;
      particles.push({
        x, y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - (kind === 'coin' ? 2.2 : 1.4),
        color,
        size: kind === 'confetti' ? 9 : 7,
        born: performance.now(),
        life: kind === 'confetti' ? 1800 : 850,
      });
    }
  }

  function triggerReaction(actionId) {
    const S = K.S;
    const now = performance.now();
    reactUntil = FAST ? 0 : now + 1100;
    const st = G.status();

    if (st === 'won') {
      window.GAAudio?.play('win');
      bark = { actor: 'cto', text: safeT('bark.won'), until: now + 4000 };
      spawnParticles(672, 360, role('accent'), 22, 'confetti');
      spawnParticles(672, 360, role('success'), 22, 'confetti');
      return;
    }
    if (st === 'lost') {
      window.GAAudio?.play('lose');
      shakeUntil = FAST ? 0 : now + 380;
      bark = { actor: 'cto', text: safeT('bark.lost'), until: now + 4000 };
      return;
    }

    const evs = S.events || [];
    if (evs.some((e) => e.kind === 'outage' || e.kind === 'grant-failed')) {
      window.GAAudio?.play('warn');
      shakeUntil = FAST ? 0 : now + 320;
      bark = { actor: 'cto', text: safeT('bark.outage'), until: now + 2600 };
      spawnParticles(672, 490, role('danger'), 12);
      return;
    }
    if (['ar-delay', 'scope-creep', 'ai-slop-bug', 'burnout-quit', 'talent-poach'].includes(S.incident)) {
      window.GAAudio?.play('warn');
      shakeUntil = FAST ? 0 : now + 240;
      bark = { actor: S.incident === 'ar-delay' ? 'biz' : 'cto', text: safeT('bark.incident'), until: now + 2600 };
      spawnParticles(672, 490, role('danger'), 10);
      return;
    }
    const lvl = evs.find((e) => e.kind === 'product-up');
    if (lvl) {
      window.GAAudio?.play('levelup');
      bark = { actor: 'cto', text: safeT('bark.levelup', { v: lvl.level }), until: now + 2600 };
      spawnParticles(980, 420, role('success'), 16);
      return;
    }
    if (evs.some((e) => e.kind === 'grant-paid')) {
      window.GAAudio?.play('coin');
      bark = { actor: 'mentor', text: safeT('bark.grantPaid'), until: now + 2600 };
      spawnParticles(1120, 520, role('accent'), 16, 'coin');
      return;
    }
    if (S.incident === 'viral-saas') {
      window.GAAudio?.play('coin');
      bark = { actor: 'biz', text: safeT('bark.sales'), until: now + 2600 };
      spawnParticles(980, 420, role('success'), 14, 'coin');
      return;
    }

    if (actionId === 'take-project') {
      window.GAAudio?.play('stamp');
      shakeUntil = FAST ? 0 : now + 160;
      bark = { actor: 'biz', text: safeT('bark.project'), until: now + 2200 };
      spawnParticles(250, 500, role('accent'), 10, 'coin');
    } else if (actionId === 'build-product') {
      window.GAAudio?.play('build');
      bark = { actor: 'cto', text: safeT('bark.build'), until: now + 2200 };
      spawnParticles(980, 450, role('success'), 10);
    } else if (actionId === 'apply-grant') {
      window.GAAudio?.play('stamp');
      bark = { actor: 'biz', text: safeT('bark.grant'), until: now + 2200 };
      spawnParticles(1120, 480, role('surface'), 10);
    } else if (actionId === 'adopt-ai') {
      window.GAAudio?.play('ai');
      bark = { actor: 'cto', text: safeT('bark.ai'), until: now + 2200 };
      spawnParticles(360, 520, role('success'), 14);
    } else if (actionId === 'focus-sales') {
      window.GAAudio?.play('coin');
      bark = { actor: 'biz', text: safeT('bark.sales'), until: now + 2200 };
      spawnParticles(980, 460, role('accent'), 12, 'coin');
    } else if (actionId === 'hire-team') {
      window.GAAudio?.play('build');
      bark = { actor: 'cto', text: safeT('canvas.team', { n: S.team }), until: now + 2200 };
      spawnParticles(672, 470, role('success'), 14);
    } else if (actionId === 'trim-costs') {
      window.GAAudio?.play('warn');
      shakeUntil = FAST ? 0 : now + 200;
      bark = { actor: 'mentor', text: safeT('bark.cashLow'), until: now + 2200 };
    } else if (actionId === 'bridge-credit') {
      window.GAAudio?.play('coin');
      bark = { actor: 'mentor', text: safeT('bark.cashLow'), until: now + 2200 };
      spawnParticles(1140, 560, role('accent'), 12, 'coin');
    } else {
      window.GAAudio?.play('click');
      if (S.cash <= R.burnOf(S) + 0.5) bark = { actor: 'mentor', text: safeT('bark.cashLow'), until: now + 2000 };
      else if (S.quarter >= 9 && S.aiReadiness < 50) bark = { actor: 'cto', text: safeT('bark.aiWave'), until: now + 2000 };
    }
  }

  function renderSoundBtn() {
    const btn = $('sound');
    if (!btn) return;
    const on = window.GAAudio?.on ?? true;
    btn.setAttribute('aria-label', safeT(on ? 'sound.on' : 'sound.off'));
    btn.setAttribute('aria-pressed', String(on));
    btn.innerHTML = on
      ? '<svg class="sound-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>'
      : '<svg class="sound-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  }

  function actionLabel(S, id) {
    if (id === 'repay-debt') {
      return safeT(S.debt > 0 && S.cash >= 1.6 ? 'act.repay-debt.pay' : 'act.repay-debt.fix');
    }
    return safeT(`act.${id}.name`);
  }

  function actionHint(S, id) {
    const p = R.preview(S, id);
    if (id === 'build-product') return safeT('act.build-product.hint', { nextV: Math.min(4, S.productLevel + 1) });
    if (id === 'apply-grant') return safeT('act.apply-grant.hint', { amt: p.grantPotential.toFixed(1) });
    if (id === 'repay-debt') return safeT(S.debt > 0 && S.cash >= 1.6 ? 'act.repay-debt.payHint' : 'act.repay-debt.fixHint');
    return safeT(`act.${id}.hint`);
  }

  function actionDescription(S, id) {
    const p = R.preview(S, id);
    if (id === 'take-project') {
      const fee = p.projFee;
      const dep = (Math.round(fee * 0.42 * 100) / 100).toFixed(2);
      const ar = (Math.round((fee - Number(dep)) * 100) / 100).toFixed(2);
      return safeT('act.take-project.desc', { dep, ar });
    }
    if (id === 'build-product') {
      return safeT('act.build-product.desc', {
        vel: R.aiVelocityMult(S).toFixed(1),
        nextV: Math.min(4, S.productLevel + 1),
      });
    }
    if (id === 'apply-grant') {
      return safeT('act.apply-grant.desc', { amt: p.grantPotential.toFixed(2) });
    }
    if (id === 'hire-team') {
      return safeT('act.hire-team.desc', { burn: p.nextBurn.toFixed(2) });
    }
    if (id === 'repay-debt') {
      return safeT(S.debt > 0 && S.cash >= 1.6 ? 'act.repay-debt.desc' : 'act.repay-debt.refactor');
    }
    return safeT(`act.${id}.desc`);
  }

  let ledgerTab = 'ledger';
  let logFilter = 'all';

  function formatLogText(entry) {
    const m = entry.meta || {};
    if (entry.kind === 'project-dep') return safeT('log.project-dep', { name: safeT(`proj.${m.nameIdx ?? 0}`) });
    if (entry.kind === 'grant-paid' || entry.kind === 'grant-fail' || entry.kind === 'grant-file') {
      return safeT(`log.${entry.kind}`, {
        name: safeT(`grant.${m.nameIdx ?? 0}`),
        amt: (m.amount ?? 0).toFixed(1),
      });
    }
    if (entry.kind === 'incident') return safeT('log.incident', { inc: safeT(`inc.${m.inc || 'none'}`) });
    if (entry.kind === 'q-burn') return safeT('log.q-burn', { aiCompute: (m.aiCompute ?? 0).toFixed(2) });
    if (entry.kind === 'q-interest' || entry.kind === 'loan-in' || entry.kind === 'repay-out') {
      return safeT(`log.${entry.kind}`, { debt: (m.debt ?? 0).toFixed(1) });
    }
    if (entry.kind === 'sales-cost' || entry.kind === 'product-up') {
      return safeT(`log.${entry.kind}`, {
        level: m.level ?? 1,
        boost: (m.boost ?? 0).toFixed(2),
      });
    }
    return safeT(`log.${entry.kind}`, m);
  }

  function renderLedger() {
    const S = K.S;
    const costs = R.costBreakdown(S);
    const vel = R.aiVelocityMult(S).toFixed(1);
    $('l-news').textContent = `${safeT(`news.${S.news}.title`)} — ${safeT(`news.${S.news}.body`)}`;
    $('l-incident').textContent = safeT(`inc.${S.incident || 'none'}`);

    for (const btn of document.querySelectorAll('[data-tab]')) {
      const active = btn.dataset.tab === ledgerTab;
      btn.setAttribute('aria-pressed', String(active));
      btn.toggleAttribute('data-primary', active);
    }
    $('pane-ledger').hidden = ledgerTab !== 'ledger';
    $('pane-portfolio').hidden = ledgerTab !== 'portfolio';
    $('pane-logs').hidden = ledgerTab !== 'logs';

    const row = (icon, label, val, tone) =>
      `<li><span>${icon} ${label}</span><span class="pill" data-tone="${tone}">${val}</span></li>`;

    $('l-costs').innerHTML = [
      row('👥', safeT('ledger.payroll', { team: S.team }), `-${costs.payroll.toFixed(2)}M`, 'neg'),
      row('🏢', safeT('ledger.ops'), `-${costs.ops.toFixed(2)}M`, 'neg'),
      row('☁️', safeT('ledger.cloud', { prod: S.productLevel }), `-${costs.cloud.toFixed(2)}M`, 'neg'),
      row('🤖', safeT('ledger.aiCompute'), `-${costs.aiCompute.toFixed(2)}M`, costs.aiCompute >= 0.25 ? 'warn' : 'neg'),
      row('🏦', safeT('ledger.interest', { debt: S.debt.toFixed(1) }), `-${costs.interest.toFixed(2)}M`, S.debt > 0 ? 'warn' : 'info'),
      row('🧾', safeT('ledger.totalBurn'), `-${costs.totalOut.toFixed(2)}M`, 'neg'),
    ].join('');

    const grantStatus = S.activeGrant
      ? safeT('stat.grant.wait', { q: S.activeGrant.quartersLeft, amt: S.activeGrant.amount.toFixed(1) })
      : S.grantCooldown > 0
        ? safeT('stat.grant.cd', { q: S.grantCooldown })
        : safeT('stat.grant.ready');
    const auditOk = S.reputation >= 45 && S.techDebt < 70;
    $('l-pipeline').innerHTML = [
      row('💼', safeT('ledger.arNext', { val: S.arNext.toFixed(2) }), `+${S.arNext.toFixed(2)}M`, S.arNext > 0 ? 'pos' : 'info'),
      row('⏳', safeT('ledger.arDelayed', { val: S.arDelayed.toFixed(2) }), `${S.arDelayed.toFixed(2)}M`, S.arDelayed > 0 ? 'warn' : 'info'),
      row('🏛️', safeT('ledger.grantLine', { status: '' }), grantStatus, S.activeGrant ? 'pos' : 'info'),
      row(auditOk ? '✅' : '⚠️', safeT(auditOk ? 'ledger.auditOk' : 'ledger.auditFail', { rep: S.reputation, td: S.techDebt }), auditOk ? 'OK' : '!', auditOk ? 'pos' : 'neg'),
    ].join('');

    const barRow = (icon, label, pct, valText, tone) =>
      `<li class="health-item"><div class="health-top"><span>${icon} ${label}</span><span class="pill" data-tone="${tone}">${valText}</span></div><div class="health-bar"><div class="health-fill" data-tone="${tone}" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div></li>`;
    const moraleTone = S.morale >= 55 ? 'pos' : S.morale >= 30 ? 'warn' : 'neg';
    const tdTone = S.techDebt < 45 ? 'pos' : S.techDebt < 70 ? 'warn' : 'neg';
    const aiTone = S.aiReadiness >= 60 ? 'pos' : S.aiReadiness >= 30 ? 'info' : 'warn';
    $('l-health').innerHTML = [
      barRow('👥', safeT('ledger.teamCount', { val: S.team }), (S.team / 12) * 100, `${S.team}/12`, 'info'),
      barRow('💚', safeT('ledger.morale', { val: S.morale }), S.morale, `${S.morale}%`, moraleTone),
      barRow('🛠️', safeT('ledger.techDebt', { val: S.techDebt }), S.techDebt, `${S.techDebt}%`, tdTone),
      barRow('⚡', safeT('ledger.aiSpeed', { vel }), (Number(vel) / 2.15) * 100, `${vel}x`, aiTone),
    ].join('');

    $('p-team-head').textContent = safeT('port.teamHead', { n: S.team });
    const empChips = [];
    for (let i = 0; i < S.team; i++) {
      const label = i < 6 ? safeT(`emp.${i}`) : safeT('emp.extra', { n: i + 1 });
      empChips.push(`<span class="emp-badge">${label}</span>`);
    }
    $('p-team').innerHTML = empChips.join('');

    const saasPct = S.productLevel >= 4 ? 100 : Math.round((S.productProgress / 2.0) * 100);
    const saasTitle = S.productLevel >= 1 ? safeT('port.saasV', { v: S.productLevel }) : safeT('port.saasPre');
    $('p-saas').innerHTML = `
      <div class="port-row"><strong>${saasTitle}</strong><span class="pill" data-tone="${S.qrr > 0 ? 'pos' : 'info'}">${S.qrr.toFixed(2)}M/Q</span></div>
      <div class="port-meta">${safeT('port.saasMeta', { qrr: S.qrr.toFixed(2), pct: saasPct })}</div>
      <div class="health-bar"><div class="health-fill" data-tone="pos" style="width:${saasPct}%"></div></div>
    `;

    const projs = (S.portfolio?.projects || []).slice().reverse();
    $('p-projects').innerHTML = projs.length
      ? projs.map((p) => {
          const tone = p.status === 'done' ? 'pos' : p.status === 'delayed' ? 'neg' : 'warn';
          return `<li class="port-item"><div class="port-row"><strong>${safeT(`proj.${p.nameIdx}`)}</strong><span class="pill" data-tone="${tone}">${safeT(`status.${p.status}`)}</span></div><span class="port-meta">${safeT('port.projMeta', { qOfYear: p.qOfYear, year: p.year, dep: p.deposit.toFixed(2), ms: p.milestone.toFixed(2) })}</span></li>`;
        }).join('')
      : `<li class="port-item">${safeT('port.noneProj')}</li>`;

    const grants = (S.portfolio?.grants || []).slice().reverse();
    $('p-grants').innerHTML = grants.length
      ? grants.map((gr) => {
          const tone = gr.status === 'paid' ? 'pos' : gr.status === 'failed' ? 'neg' : 'info';
          return `<li class="port-item"><div class="port-row"><strong>${safeT(`grant.${gr.nameIdx}`)}</strong><span class="pill" data-tone="${tone}">${safeT(`status.${gr.status}`)}</span></div><span class="port-meta">${safeT('port.grantMeta', { qOfYear: gr.qOfYear, year: gr.year, amt: gr.amount.toFixed(1), left: gr.quartersLeft })}</span></li>`;
        }).join('')
      : `<li class="port-item">${safeT('port.noneGrant')}</li>`;

    for (const fBtn of document.querySelectorAll('[data-log-filter]')) {
      const active = fBtn.dataset.logFilter === logFilter;
      fBtn.setAttribute('aria-pressed', String(active));
      fBtn.toggleAttribute('data-primary', active);
    }
    const items = (S.logs || []).slice().reverse().filter((e) => logFilter === 'all' || e.type === logFilter);
    $('l-logs').innerHTML = items.length
      ? items.map((e) => {
          const ico = e.type === 'in' ? '💰' : e.type === 'out' ? '💸' : '⚡';
          const amtPill = e.amount === null
            ? ''
            : `<span class="pill" data-tone="${e.amount >= 0 ? 'pos' : 'neg'}">${e.amount >= 0 ? `+${e.amount.toFixed(2)}M` : `${e.amount.toFixed(2)}M`}</span>`;
          return `<li class="log-item" data-type="${e.type}"><span class="log-left"><span class="log-q">Q${e.qOfYear}'${String(e.year).slice(-2)}</span><span>${ico} ${formatLogText(e)}</span></span>${amtPill}</li>`;
        }).join('')
      : `<li class="log-item">${safeT('log.empty')}</li>`;
  }

  function layout() {
    const S = K.S;
    const burn = R.burnOf(S);
    const runway = R.runwayOf(S);
    const readiness = R.readinessOf(S);
    const dispQ = Math.min(S.quarter, S.quarters);
    const dispYear = 2022 + Math.floor((dispQ - 1) / 4);
    const dispQOfYear = ((dispQ - 1) % 4) + 1;

    $('hud-clock').textContent = safeT('clock.fmt', {
      q: dispQOfYear,
      year: dispYear,
      quarter: dispQ,
      total: S.quarters,
    });
    renderSoundBtn();

    $('v-cash').textContent = safeT('unit.m', { val: S.cash.toFixed(2) });
    $('s-cash').textContent = safeT('stat.runway', { val: runway.toFixed(1) });
    const mCash = $('m-cash');
    const cashDanger = S.cash <= burn + 0.6;
    const cashCaution = !cashDanger && S.cash <= burn * 1.6;
    mCash.dataset.gaLevel = cashDanger ? 'danger' : cashCaution ? 'caution' : 'ok';
    mCash.querySelector('[data-ga-warning]').hidden = !cashDanger;

    const qrrTarget = Math.round(S.targetQrrRatio * burn * 100) / 100;
    $('v-qrr').textContent = safeT('unit.m', { val: S.qrr.toFixed(2) });
    $('s-qrr').textContent = `${safeT('stat.prod', { val: S.productLevel })} / ≥${qrrTarget.toFixed(1)}M`;

    $('v-ai').textContent = safeT('unit.pct', { val: S.aiReadiness });
    $('s-ai').textContent = `${safeT('stat.techdebt', { val: S.techDebt })}`;

    $('v-rep').textContent = String(S.reputation);
    $('s-rep').textContent = `${safeT('unit.people', { val: S.team })}${S.debt > 0 ? ' · ' + safeT('stat.debt', { val: S.debt.toFixed(1) }) : ''}`;
    const mRep = $('m-rep');
    const repDanger = S.reputation <= 20;
    const repCaution = !repDanger && S.reputation <= 40;
    mRep.dataset.gaLevel = repDanger ? 'danger' : repCaution ? 'caution' : 'ok';
    mRep.querySelector('[data-ga-warning]').hidden = !repDanger;

    $('v-ready').textContent = safeT('unit.score', { val: readiness, target: 100 });
    $('s-ready').textContent = S.activeGrant
      ? safeT('stat.grant.wait', { q: S.activeGrant.quartersLeft, amt: S.activeGrant.amount.toFixed(1) })
      : S.grantCooldown > 0
        ? safeT('stat.grant.cd', { q: S.grantCooldown })
        : safeT('stat.grant.ready');
    const mReady = $('m-ready');
    const readyDanger = dispQ >= 18 && readiness < 100;
    const readyCaution = !readyDanger && dispQ >= 15 && readiness < 85;
    mReady.dataset.gaLevel = readyDanger ? 'danger' : readyCaution ? 'caution' : 'ok';
    mReady.querySelector('[data-ga-warning]').hidden = !readyDanger;

    $('m-cash').title = $('s-cash').textContent;
    $('m-qrr').title = $('s-qrr').textContent;
    $('m-ai').title = $('s-ai').textContent;
    $('m-rep').title = $('s-rep').textContent;
    $('m-ready').title = $('s-ready').textContent;

    $('news-title').textContent = safeT(`news.${S.news}.title`);
    $('news-body').textContent = safeT(`news.${S.news}.body`);
    $('ticker').title = safeT(`news.${S.news}.body`);
    const incEl = $('incident-pill');
    if (S.incident && S.incident !== 'none') {
      incEl.hidden = false;
      incEl.textContent = safeT(`inc.${S.incident}`);
    } else {
      incEl.hidden = true;
      incEl.textContent = '';
    }

    if (!S.lastPnl) {
      $('pnl-line').textContent = safeT('pnl.none');
    } else {
      const p = S.lastPnl;
      let msg = safeT('pnl.summary', {
        q: p.qOfYear,
        year: p.year,
        saas: p.saasIncome.toFixed(2),
        ar: p.arCollected.toFixed(2),
        grant: p.grantCollected.toFixed(2),
        out: (p.burn + p.interest).toFixed(2),
        net: fmtDelta(p.netCash),
      });
      if (p.grantAuditFailed) msg += ' · ' + safeT('pnl.grantFail');
      if (S.events.some((e) => e.kind === 'outage')) msg += ' · ' + safeT('pnl.outage');
      $('pnl-line').textContent = msg;
    }

    if (!$('ledger-modal').hidden) renderLedger();

    $('stage-badge').textContent = safeT(`stage.${S.stage}`);
    $('ops-chips').textContent = [
      safeT('stat.ar', { val: S.arNext.toFixed(2) }),
      safeT('stat.burn', { val: burn.toFixed(2) }),
      safeT('stat.techdebt', { val: S.techDebt }),
    ].join(' · ');

    const actionsEl = $('actions');
    actionsEl.innerHTML = '';
    const legal = G.legalActions();
    for (const a of legal) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ga-button ga-card action-card';
      btn.setAttribute('data-ga-action', a.id);
      btn.setAttribute('data-ga-card', '');
      btn.title = actionDescription(S, a.id);

      const top = document.createElement('div');
      top.className = 'act-top';
      top.innerHTML = iconSvg(a.id);

      const name = document.createElement('strong');
      name.className = 'act-name';
      name.textContent = actionLabel(S, a.id);
      top.append(name);

      if (!a.idle) {
        const lim = document.createElement('span');
        lim.className = 'act-limit';
        lim.setAttribute('data-ga-limit', '1/1');
        lim.textContent = safeT('limit.once');
        top.append(lim);
      }
      btn.append(top);

      const hint = document.createElement('span');
      hint.className = 'act-hint';
      hint.textContent = actionHint(S, a.id);
      btn.append(hint);

      if (!a.idle) {
        const pv = R.preview(S, a.id);
        const preview = document.createElement('div');
        preview.className = 'act-preview';
        preview.setAttribute('data-ga-preview', '');
        const keys = [
          ['cash', pv.cash, 0.45],
          ['qrr', pv.qrr, 0.45],
          ['aiReadiness', pv.aiReadiness, 1.8],
          ['reputation', pv.reputation, 1.8],
          ['readiness', pv.readiness, 1.8],
        ];
        const visibleKeys = keys.filter(([, d, minD]) => Math.abs(d) >= minD);
        if (!visibleKeys.length) {
          const biggest = keys.filter(([, d]) => Math.abs(d) >= 0.05).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
          if (biggest) visibleKeys.push(biggest);
        }
        let count = 0;
        for (const [k, delta] of visibleKeys) {
          const chip = document.createElement('span');
          chip.className = 'delta-chip';
          chip.setAttribute('data-ga-delta', k);
          const numStr = String(Math.round(delta * 100) / 100);
          chip.setAttribute('data-ga-value', numStr);
          chip.dataset.sign = delta > 0 ? 'pos' : delta < 0 ? 'neg' : 'zero';
          chip.dataset.kind = k;
          const pKey = (k === 'cash' && S.stage === 'mgmt') ? 'preview.postCash' : `preview.${k}`;
          chip.innerHTML = `${deltaIconSvg(k)}<span>${safeT(pKey, { val: fmtDelta(delta) })}</span>`;
          preview.append(chip);
          count++;
        }
        if (count === 0) {
          preview.setAttribute('data-ga-impact', 'low');
          preview.textContent = safeT('preview.impact.low');
        }
        btn.append(preview);
      }

      actionsEl.append(btn);
    }

    const st = G.status();
    const resEl = $('result');
    const shellEl = $('shell');
    if (st === 'playing') {
      shellEl.hidden = false;
      resEl.hidden = true;
    } else {
      $('ledger-modal').hidden = true;
      shellEl.hidden = true;
      resEl.hidden = false;
      $('result-head').textContent = safeT(`end.${st}`);

      const prof = R.ceoProfile(S);
      $('arch-name').textContent = safeT(`arch.${prof.archetype}.name`);
      $('arch-desc').textContent = safeT(`arch.${prof.archetype}.desc`);

      const causeEl = $('result-cause');
      const causeKey = S.cause === 'cash' ? 'cash'
        : S.cause === 'reputation' ? 'reputation'
        : S.cause === 'won' ? 'won' : 'readiness';
      causeEl.setAttribute('data-ga-cause', causeKey);
      causeEl.textContent = S.cause === 'won'
        ? safeT('cause.won', { qrr: S.qrr.toFixed(2), prod: S.productLevel, ai: S.aiReadiness })
        : safeT(`cause.${S.cause || 'stagnant'}`);

      $('result-grade').textContent = safeT('end.grade', { grade: prof.grade });
      $('result-stats').textContent = safeT('end.stats', {
        pPct: prof.projShare,
        sPct: prof.saasShare,
        gPct: prof.grantShare,
        quit: S.stats.resignations,
        cut: S.stats.layoffs,
        outage: S.stats.outages,
      });

      const debrief = $('result-debrief');
      debrief.innerHTML = '';
      for (const sk of prof.skills) {
        const li = document.createElement('li');
        li.className = 'skill-row';
        const lbl = document.createElement('span');
        lbl.textContent = safeT(`skill.${sk.id}`, { pct: sk.pct, a: sk.a, b: sk.b });
        const track = document.createElement('div');
        track.className = 'skill-track';
        const fill = document.createElement('div');
        fill.className = 'skill-fill';
        fill.style.width = `${sk.pct}%`;
        track.append(fill);
        li.append(lbl, track);
        debrief.append(li);
      }
    }
  }

  // ---- Draw Cozy Pixel Studio World -------------------------------------------------
  function drawSprite(key, cx, bottomY, heightPx, { flip = false, bob = 0, scaleY = 1 } = {}) {
    const im = IMG[key];
    if (!im) return;
    const h = heightPx * scaleY;
    const w = (im.width / im.height) * heightPx;
    g.save();
    g.translate(Math.round(cx), Math.round(bottomY + bob));
    if (flip) g.scale(-1, 1);
    g.drawImage(im, Math.round(-w / 2), Math.round(-h), Math.round(w), Math.round(h));
    g.restore();
  }

  function drawPixelBubble(cx, topY, text, surface, ink) {
    if (!text) return;
    g.save();
    g.font = `${TYPE_SMALL} ${FONT}`;
    const padX = 12;
    const w = Math.min(260, g.measureText(text).width + padX * 2);
    const h = 30;
    const x = Math.max(20, Math.min(WORLD.w - w - 20, cx - w / 2));
    const y = Math.max(90, topY - h - 14);
    g.fillStyle = surface;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), h);
    g.strokeStyle = ink;
    g.lineWidth = 3;
    g.strokeRect(Math.round(x), Math.round(y), Math.round(w), h);
    g.fillStyle = surface;
    g.fillRect(Math.round(cx - 5), Math.round(y + h - 1), 10, 7);
    g.fillStyle = ink;
    g.font = `${TYPE_SMALL} ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, Math.round(x + w / 2), Math.round(y + h / 2 + 1), w - padX);
    g.restore();
  }

  function drawSeatedDevAtDesk(cx, cy, deskSize, variant, stepTick, colors) {
    const { ink, surface, ground, accent, success, mid, night } = colors;
    const u = Math.max(2, Math.round(deskSize / 32));
    const bob = (!CALM && !FAST && (stepTick + variant) % 4 === 0) ? -u : 0;
    const armShift = (!CALM && !FAST && (stepTick + variant) % 2 === 0) ? -u : 0;

    // 1. Draw wooden dual-monitor desk first on the left side of the slot
    const deskX = cx - u * 4;
    drawSprite('prop-desk', deskX, cy, deskSize);

    // 2. Seated developer sits in swivel chair at front-right of desk facing screens (completely visible)
    const px = cx + u * 7;
    const seatY = cy - u * 7;
    const py = seatY + bob;
    const shirts = [success, accent, mid, night];
    const hairs = [night, ground, ink, accent];
    const shirt = shirts[variant % shirts.length];
    const hair = hairs[(variant + 1) % hairs.length];

    g.save();
    g.strokeStyle = ink;
    g.lineWidth = Math.max(2, Math.round(u * 0.8));

    // Chair pedestal & base
    g.fillStyle = ink;
    g.fillRect(px + u * 1, cy - u * 6, u * 2, u * 5);
    g.fillRect(px - u * 2, cy - u * 2, u * 8, u * 2);

    // Legs sitting left under desk
    g.fillStyle = night;
    g.fillRect(px - u * 5, seatY - u * 2, u * 7, u * 3);
    g.strokeRect(px - u * 5, seatY - u * 2, u * 7, u * 3);
    g.fillRect(px - u * 5, seatY + u * 1, u * 3, u * 5);
    g.strokeRect(px - u * 5, seatY + u * 1, u * 3, u * 5);

    // Swivel chair cushion & backrest (on right behind developer's back)
    g.fillStyle = mid;
    g.fillRect(px + u * 3, py - u * 10, u * 4, u * 10);
    g.strokeRect(px + u * 3, py - u * 10, u * 4, u * 10);

    // Hoodie / sweater torso
    g.fillStyle = shirt;
    g.fillRect(px - u * 3, py - u * 9, u * 7, u * 9);
    g.strokeRect(px - u * 3, py - u * 9, u * 7, u * 9);

    // Head facing left toward the glowing monitors
    const hy = py - u * 17;
    g.fillStyle = surface;
    g.fillRect(px - u * 3, hy, u * 7, u * 7);
    g.strokeRect(px - u * 3, hy, u * 7, u * 7);

    // Cozy hair / bangs / back of hair
    g.fillStyle = hair;
    g.fillRect(px - u * 3, hy - u * 2, u * 8, u * 3);
    g.fillRect(px + u * 2, hy, u * 3, u * 6);

    // Eyes & accessory looking left
    g.fillStyle = ink;
    g.fillRect(px - u * 2, hy + u * 3, u, u * 2);
    g.fillRect(px, hy + u * 3, u, u * 2);
    if (variant % 3 === 0) {
      g.fillStyle = accent;
      g.fillRect(px - u * 1, hy - u * 3, u * 4, u * 2);
      g.fillRect(px + u * 1, hy + u * 1, u * 3, u * 4);
    } else if (variant % 3 === 1) {
      g.fillStyle = ink;
      g.fillRect(px - u * 3, hy + u * 2, u * 4, u);
    }

    // Arm & typing hand reaching left onto keyboard
    g.fillStyle = shirt;
    g.fillRect(px - u * 7, py - u * 6 + armShift, u * 5, u * 3);
    g.strokeRect(px - u * 7, py - u * 6 + armShift, u * 5, u * 3);
    g.fillStyle = surface;
    g.fillRect(px - u * 9, py - u * 6 + armShift, u * 2, u * 2);
    g.strokeRect(px - u * 9, py - u * 6 + armShift, u * 2, u * 2);
    g.restore();
  }

  function drawStudio(now) {
    const S = K.S;
    const sky = role('sky');
    const surface = role('surface');
    const ink = role('ink');
    const accent = role('accent');
    const danger = role('danger');
    const success = role('success');
    const mid = role('mid');
    const night = role('night');
    const ground = role('ground');

    const stepTick = CALM ? 0 : Math.floor(now / 125);
    const shakeX = (!CALM && !FAST && now < shakeUntil) ? ((stepTick % 2) ? 4 : -4) : 0;

    g.fillStyle = night;
    g.fillRect(0, 0, cam.W, cam.H);

    g.save();
    g.imageSmoothingEnabled = false;
    g.translate(cam.ox + shakeX, cam.oy);
    g.scale(cam.s, cam.s);

    if (IMG.studio) {
      g.drawImage(IMG.studio, 0, 0, WORLD.w, WORLD.h);
    } else {
      g.fillStyle = sky;
      g.fillRect(0, 0, WORLD.w, 480);
      g.fillStyle = ground;
      g.fillRect(0, 480, WORLD.w, WORLD.h - 480);
    }

    // Dynamic Window Atmosphere (2022-2026)
    const dispQ = Math.min(S.quarter, S.quarters);
    const isWinter = S.news === 'rate-hike-2022' || S.news === 'efficiency-2023';
    const aiWave = dispQ >= 9 ? Math.min(1, (dispQ - 8) / 8) : 0;
    g.save();
    g.beginPath();
    g.moveTo(432, 412);
    g.lineTo(432, 160);
    g.quadraticCurveTo(672, 65, 912, 160);
    g.lineTo(912, 412);
    g.closePath();
    g.clip();
    if (aiWave > 0.05) {
      g.fillStyle = night;
      g.globalAlpha = 0.22 + aiWave * 0.25;
      g.fillRect(425, 70, 495, 350);
      g.globalAlpha = 0.85;
      g.fillStyle = S.aiReadiness >= 50 ? success : danger;
      for (let px = 445; px < 900; px += 18) {
        const py = 185 + Math.round(Math.sin(px / 48 + stepTick * 0.25) * 22);
        g.fillRect(px, py, 10, 6);
      }
    } else if (isWinter) {
      g.fillStyle = mid;
      g.globalAlpha = 0.25;
      g.fillRect(425, 70, 495, 350);
      if (!CALM) {
        g.fillStyle = surface;
        g.globalAlpha = 0.45;
        for (let i = 0; i < 16; i++) {
          const rx = 440 + ((i * 53 + stepTick * 11) % 460);
          const ry = 95 + ((i * 37 + stepTick * 23) % 300);
          g.fillRect(rx, ry, 4, 14);
        }
      }
    } else {
      g.fillStyle = surface;
      g.globalAlpha = 0.45;
      for (let c = 0; c < 3; c++) {
        const cx = 460 + ((c * 165 + (CALM ? 0 : stepTick * 3)) % 420);
        const cy = 135 + (c % 2) * 32;
        g.fillRect(cx, cy, 52, 12);
        g.fillRect(cx + 12, cy - 8, 28, 8);
      }
    }
    g.restore();

    // Left Wall Chalkboard Live Financial Chart + Morale readout
    const H = S.history;
    const bx = (q) => 92 + (q / S.quarters) * 260;
    const by = (val) => 330 - Math.min(16, Math.max(0, val)) * 8.5;
    const drawCurve = (key, color, w) => {
      g.strokeStyle = color;
      g.lineWidth = w;
      g.beginPath();
      H.forEach((pt, idx) => {
        const px = Math.round(bx(pt.q)), py = Math.round(by(pt[key]));
        if (idx === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      });
      g.stroke();
      const last = H[H.length - 1];
      g.fillStyle = color;
      g.fillRect(Math.round(bx(last.q) - 4), Math.round(by(last[key]) - 4), 8, 8);
    };
    drawCurve('burn', danger, 3);
    drawCurve('qrr', ground, 4);
    drawCurve('cash', surface, 4);
    g.font = `${TYPE_SMALL} ${FONT}`;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillStyle = surface;
    g.fillText(`${safeT('canvas.cash')} ${S.cash.toFixed(1)}`, 92, 178);
    g.fillStyle = ground;
    g.fillText(`${safeT('canvas.qrr')} ${S.qrr.toFixed(1)}`, 185, 178);
    g.fillStyle = surface;
    g.fillText(`${safeT('canvas.burn')} ${R.burnOf(S).toFixed(1)}`, 270, 178);
    g.fillStyle = S.morale < 35 ? danger : ground;
    g.fillText(`${safeT('canvas.morale')} ${S.morale}%`, 210, 348);
    g.fillStyle = surface;
    g.fillText(safeT('canvas.team', { n: S.team }), 325, 348);
    if (S.lastPnl) {
      g.fillStyle = surface;
      g.fillText(`Q${S.lastPnl.qOfYear}: ${fmtDelta(S.lastPnl.netCash)}M`, 92, 348);
    }

    const squash = (!CALM && !FAST && now < reactUntil) ? 1.07 : 1;
    const burn = R.burnOf(S);
    const devColors = { ink, surface, ground, accent, success, mid, night };

    if (cam.phone) {
      const phoneDesks = [
        [555, 515, 78],
        [768, 515, 78],
        [612, 476, 72],
        [732, 476, 72],
      ];
      const shownPhone = Math.min(4, S.team);
      for (let i = 0; i < shownPhone; i++) {
        const [dx, dy, ds] = phoneDesks[i];
        drawSeatedDevAtDesk(dx, dy, ds, i, stepTick, devColors);
      }

      drawSprite('prop-kanban', 515, 535, 95);
      drawSprite('prop-ai-core', 595, 575, 86, { bob: S.aiReadiness >= 50 && !CALM ? (stepTick % 2 ? -2 : 0) : 0 });
      drawSprite('prop-server', 755, 535, 110);
      drawSprite('prop-vault', 835, 580, 92);

      const ctoPose = G.status() === 'won' ? 'cto-hype'
        : (G.status() === 'lost' || S.cash <= burn || S.techDebt >= 65 || S.morale < 35) ? 'cto-stress'
        : S.lastAction === 'adopt-ai' || S.aiReadiness >= 60 ? 'cto-ai'
        : S.lastAction === 'build-product' ? 'cto-hype' : 'cto-calm';
      const bizPose = (S.cash <= burn || G.status() === 'lost' || S.incident === 'ar-delay' || S.incident === 'scope-creep') ? 'biz-worry' : 'biz-pitch';
      const mentorPose = (G.status() === 'won' || S.qrr >= burn) ? 'mentor-cheer' : 'mentor-calm';

      drawSprite(bizPose, 540, 625, 138, { bob: (stepTick % 4 < 2) ? 0 : -2, scaleY: squash });
      drawSprite(ctoPose, 672, 635, 152, { bob: (stepTick % 4 < 2) ? -2 : 0, scaleY: squash });
      drawSprite(mentorPose, 800, 625, 138, { bob: (stepTick % 4 < 2) ? 0 : -2 });
      g.fillStyle = ground;
      g.fillRect(465, 625, 415, 22);
      g.strokeStyle = ink;
      g.lineWidth = 3;
      g.strokeRect(465, 625, 415, 22);
    } else {
      drawSprite('prop-kanban', 155, 545, 130);
      drawSprite('prop-ai-core', 310, 585, 118, { bob: S.aiReadiness >= 50 && !CALM ? (stepTick % 2 ? -3 : 0) : 0 });

      // 8 workstation slots ordered by clear sightlines between foreground leads
      const desks = [
        [550, 516, 94],
        [768, 516, 94],
        [485, 462, 84],
        [855, 462, 84],
        [608, 462, 84],
        [734, 462, 84],
        [412, 476, 84],
        [912, 476, 84],
      ];
      const shown = Math.min(desks.length, S.team);
      for (let i = 0; i < shown; i++) {
        const [dx, dy, ds] = desks[i];
        drawSeatedDevAtDesk(dx, dy, ds, i, stepTick, devColors);
      }

      drawSprite('prop-server', 1005, 530, 155);
      drawSprite('prop-grant', 1155, 520, 110);
      drawSprite('prop-vault', 1175, 625, 124);

      const drawWorldTag = (cx, y, txt, bg) => {
        g.save();
        g.font = `${TYPE_SMALL} ${FONT}`;
        const w = Math.min(185, g.measureText(txt).width + 14);
        const x = Math.round(cx - w / 2);
        g.fillStyle = bg;
        g.fillRect(x, y - 18, w, 20);
        g.strokeStyle = ink;
        g.lineWidth = 2;
        g.strokeRect(x, y - 18, w, 20);
        g.fillStyle = surface;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(txt, cx, y - 8, w - 8);
        g.restore();
      };
      if (S.team > desks.length) drawWorldTag(672, 368, `+${S.team - desks.length}`, night);
      const latestProj = (S.portfolio?.projects || []).slice().reverse().find((p) => p.status !== 'done');
      if (latestProj) drawWorldTag(155, 425, safeT(`proj.${latestProj.nameIdx}`), accent);
      if (S.productLevel >= 1) drawWorldTag(1005, 405, safeT('port.saasV', { v: S.productLevel }), success);
      if (S.activeGrant) drawWorldTag(1155, 392, `${safeT(`grant.${S.activeGrant.nameIdx ?? 0}`)} (${S.activeGrant.quartersLeft}Q)`, night);

      for (let lvl = 0; lvl < 4; lvl++) {
        g.fillStyle = S.productLevel > lvl ? success : mid;
        g.fillRect(986, 482 - lvl * 18, 38, 8);
      }
      if (S.activeGrant) {
        for (let p = 0; p < 2; p++) {
          const filled = (2 - S.activeGrant.quartersLeft) > p;
          g.fillStyle = filled ? success : accent;
          g.fillRect(1132 + p * 26, 405, 18, 12);
          g.strokeStyle = ink;
          g.lineWidth = 2;
          g.strokeRect(1132 + p * 26, 405, 18, 12);
        }
      }
      if (S.arNext + S.arDelayed > 0) {
        const arcCount = Math.min(4, Math.ceil(S.arNext + S.arDelayed));
        for (let c = 0; c < arcCount; c++) {
          const tArc = ((stepTick * 0.08 + c * 0.25) % 1);
          const cx = 180 + tArc * 980;
          const cy = 500 - Math.sin(tArc * Math.PI) * 110;
          g.fillStyle = S.arDelayed > 0 ? danger : accent;
          g.fillRect(Math.round(cx), Math.round(cy), 10, 10);
          g.strokeStyle = ink;
          g.lineWidth = 2;
          g.strokeRect(Math.round(cx), Math.round(cy), 10, 10);
        }
      }

      const ctoPose = G.status() === 'won' ? 'cto-hype'
        : (G.status() === 'lost' || S.cash <= burn || S.techDebt >= 65 || S.morale < 35) ? 'cto-stress'
        : S.lastAction === 'adopt-ai' || S.aiReadiness >= 60 ? 'cto-ai'
        : S.lastAction === 'build-product' ? 'cto-hype' : 'cto-calm';
      const bizPose = (S.cash <= burn || G.status() === 'lost' || S.incident === 'ar-delay' || S.incident === 'scope-creep') ? 'biz-worry' : 'biz-pitch';
      const mentorPose = (G.status() === 'won' || S.qrr >= burn) ? 'mentor-cheer' : 'mentor-calm';

      drawSprite(bizPose, 435, 625, 178, { bob: (stepTick % 4 < 2) ? 0 : -3, scaleY: squash });
      drawSprite(ctoPose, 672, 635, 192, { bob: (stepTick % 4 < 2) ? -3 : 0, scaleY: squash });
      drawSprite(mentorPose, 905, 625, 178, { bob: (stepTick % 4 < 2) ? 0 : -3 });
      g.fillStyle = ground;
      g.fillRect(320, 622, 700, 26);
      g.fillStyle = surface;
      g.fillRect(320, 622, 700, 6);
      g.strokeStyle = ink;
      g.lineWidth = 3;
      g.strokeRect(320, 622, 700, 26);
    }

    if (bark.text && now < bark.until) {
      const bxPos = cam.phone
        ? (bark.actor === 'biz' ? 545 : bark.actor === 'mentor' ? 795 : 672)
        : (bark.actor === 'biz' ? 435 : bark.actor === 'mentor' ? 905 : 672);
      drawPixelBubble(bxPos, cam.phone ? 470 : 430, bark.text, surface, ink);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const age = (now - p.born) / p.life;
      if (age >= 1) { particles.splice(i, 1); continue; }
      const px = p.x + p.vx * (now - p.born) * 0.06;
      const py = p.y + p.vy * (now - p.born) * 0.06 + 0.00018 * (now - p.born) ** 2;
      g.fillStyle = p.color;
      g.globalAlpha = 1 - age * 0.7;
      g.fillRect(Math.round(px), Math.round(py), p.size, p.size);
    }
    g.globalAlpha = 1;

    const st = G.status();
    if (st === 'won') {
      g.save();
      g.globalAlpha = 0.22;
      g.fillStyle = success;
      g.fillRect(0, 0, WORLD.w, WORLD.h);
      g.globalAlpha = 0.95;
      g.fillStyle = accent;
      g.strokeStyle = ink;
      g.lineWidth = 6;
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const r = i % 2 === 0 ? 120 : 56;
        const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
        const px = 672 + Math.cos(a) * r;
        const py = 260 + Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.closePath();
      g.fill();
      g.stroke();
      g.restore();
    } else if (st === 'lost') {
      g.save();
      g.globalAlpha = 0.48;
      g.fillStyle = night;
      g.fillRect(0, 0, WORLD.w, WORLD.h);
      g.globalAlpha = 0.95;
      g.strokeStyle = danger;
      g.lineWidth = 22;
      g.lineCap = 'square';
      g.beginPath();
      g.moveTo(520, 170);
      g.lineTo(824, 430);
      g.moveTo(824, 170);
      g.lineTo(520, 430);
      g.stroke();
      g.restore();
    }

    g.restore();
  }

  // ---- Input Handling ---------------------------------------------------------------
  document.body.addEventListener('pointerdown', (e) => {
    window.GAAudio?.unlock();
    const btn = e.target.closest('[data-ga-action]');
    if (btn) {
      btn.setAttribute('aria-pressed', 'true');
      reactUntil = FAST ? 0 : performance.now() + 260;
    }
  });

  document.body.addEventListener('click', (e) => {
    window.GAAudio?.unlock();
    if (e.target.closest('#ledger-btn') || e.target.closest('#ticker')) {
      const m = $('ledger-modal');
      m.hidden = !m.hidden;
      if (!m.hidden) renderLedger();
      window.GAAudio?.play('click');
      return;
    }
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      ledgerTab = tabBtn.dataset.tab;
      renderLedger();
      window.GAAudio?.play('click');
      return;
    }
    const filterBtn = e.target.closest('[data-log-filter]');
    if (filterBtn) {
      logFilter = filterBtn.dataset.logFilter;
      renderLedger();
      window.GAAudio?.play('click');
      return;
    }
    if (e.target.closest('#ledger-close') || e.target === $('ledger-modal')) {
      $('ledger-modal').hidden = true;
      window.GAAudio?.play('click');
      return;
    }
    if (e.target.closest('#sound')) {
      window.GAAudio?.toggle();
      renderSoundBtn();
      if (window.GAAudio?.on) window.GAAudio?.play('click');
      return;
    }
    const langLink = e.target.closest('[data-ga-locale-switch]');
    if (langLink) {
      e.preventDefault();
      const next = document.documentElement.lang === 'th' ? 'en' : 'th';
      window.GAI18nSwitch(next);
      return;
    }
    if (e.target.closest('[data-ga-restart]')) {
      G.reset(Number(params.get('seed')) || 1);
      bark = { actor: 'cto', text: safeT('bark.open'), until: performance.now() + 2200 };
      layout();
      return;
    }
    const actBtn = e.target.closest('[data-ga-action]');
    if (actBtn) {
      const id = actBtn.getAttribute('data-ga-action');
      if (G.step(id)) triggerReaction(id);
    }
  });

  window.GAI18nOnSwitch((newT) => {
    t = newT;
    layout();
    if (!$('ledger-modal').hidden) renderLedger();
  });

  K.on((ev) => {
    if (ev === 'reset' && !FAST) {
      bark = { actor: 'cto', text: safeT('bark.open'), until: performance.now() + 2200 };
    }
    layout();
  });

  addEventListener('resize', () => {
    resize();
    layout();
  });

  function frame(now) {
    drawStudio(now);
    requestAnimationFrame(frame);
  }

  resize();
  layout();
  requestAnimationFrame(frame);
})();
