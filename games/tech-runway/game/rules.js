// Runway 2026 rules (v2 Realism Update). Pure deterministic JS: no DOM, no Math.random, no Date.
// 20 quarters from Q1 2022 to Q4 2026. Each quarter has two decisions:
// Stage 1 ('ops'): project work, build SaaS, gov grant, AI workflow, SaaS sales, or rest & refactor.
// Stage 2 ('mgmt'): hire, cut team, bridge credit, repay/refactor, or close quarter.
// Incorporates itemized burn (payroll, ops, cloud, LLM token compute, loan interest), team morale,
// work/staff uncertainty (scope creep, AR delays, talent poaching, burnout resignations, AI Slop bugs,
// LLM velocity breakthroughs, viral SaaS), and CEO identity/K1-K5 telemetry.
(() => {
  const TOTAL_QUARTERS = 20;
  const r2 = (x) => Math.round(x * 100) / 100;
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

  const LADDER = {
    0: { quarters: TOTAL_QUARTERS, startCash: 16.5, targetQrrRatio: 0.30, targetAi: 12, targetProduct: 1, squeeze: 0.25 },
    1: { quarters: TOTAL_QUARTERS, startCash: 6.4, targetQrrRatio: 0.80, targetAi: 60, targetProduct: 2, squeeze: 1.00 },
    2: { quarters: TOTAL_QUARTERS, startCash: 5.4, targetQrrRatio: 0.95, targetAi: 70, targetProduct: 2, squeeze: 1.15 },
  };

  // Real-world inspired 2022-2026 macro arc (10 two-quarter chapters across 20 quarters).
  const MACRO_ARC = [
    { news: 'boom-2022', baseProjMult: 1.16, aiDisruption: 0.00, churnPressure: 0.02, grantBonus: 0.0, interest: 0.025 },
    { news: 'boom-2022', baseProjMult: 1.12, aiDisruption: 0.00, churnPressure: 0.02, grantBonus: 0.0, interest: 0.028 },
    { news: 'rate-hike-2022', baseProjMult: 0.94, aiDisruption: 0.00, churnPressure: 0.04, grantBonus: 0.0, interest: 0.045 },
    { news: 'rate-hike-2022', baseProjMult: 0.90, aiDisruption: 0.00, churnPressure: 0.04, grantBonus: 0.0, interest: 0.048 },
    { news: 'chatgpt-2023', baseProjMult: 1.00, aiDisruption: 0.08, churnPressure: 0.03, grantBonus: 0.3, interest: 0.045 },
    { news: 'chatgpt-2023', baseProjMult: 0.98, aiDisruption: 0.12, churnPressure: 0.04, grantBonus: 0.4, interest: 0.045 },
    { news: 'efficiency-2023', baseProjMult: 0.92, aiDisruption: 0.18, churnPressure: 0.05, grantBonus: 0.2, interest: 0.040 },
    { news: 'efficiency-2023', baseProjMult: 0.90, aiDisruption: 0.22, churnPressure: 0.05, grantBonus: 0.2, interest: 0.040 },
    { news: 'copilot-squeeze-2024', baseProjMult: 0.72, aiDisruption: 0.36, churnPressure: 0.08, grantBonus: 0.4, interest: 0.038 },
    { news: 'copilot-squeeze-2024', baseProjMult: 0.68, aiDisruption: 0.44, churnPressure: 0.10, grantBonus: 0.4, interest: 0.038 },
    { news: 'ai-wrappers-2024', baseProjMult: 0.64, aiDisruption: 0.54, churnPressure: 0.12, grantBonus: 0.5, interest: 0.036 },
    { news: 'ai-wrappers-2024', baseProjMult: 0.60, aiDisruption: 0.62, churnPressure: 0.13, grantBonus: 0.5, interest: 0.036 },
    { news: 'agentic-wave-2025', baseProjMult: 0.52, aiDisruption: 0.75, churnPressure: 0.15, grantBonus: 0.7, interest: 0.034 },
    { news: 'agentic-wave-2025', baseProjMult: 0.50, aiDisruption: 0.80, churnPressure: 0.16, grantBonus: 0.7, interest: 0.034 },
    { news: 'gov-ai-fund-2025', baseProjMult: 0.52, aiDisruption: 0.82, churnPressure: 0.14, grantBonus: 1.4, interest: 0.032 },
    { news: 'gov-ai-fund-2025', baseProjMult: 0.50, aiDisruption: 0.86, churnPressure: 0.15, grantBonus: 1.4, interest: 0.032 },
    { news: 'consolidation-2026', baseProjMult: 0.48, aiDisruption: 0.92, churnPressure: 0.17, grantBonus: 0.6, interest: 0.030 },
    { news: 'consolidation-2026', baseProjMult: 0.48, aiDisruption: 0.95, churnPressure: 0.17, grantBonus: 0.6, interest: 0.030 },
    { news: 'reckoning-2026', baseProjMult: 0.46, aiDisruption: 0.98, churnPressure: 0.17, grantBonus: 0.4, interest: 0.030 },
    { news: 'reckoning-2026', baseProjMult: 0.45, aiDisruption: 1.00, churnPressure: 0.17, grantBonus: 0.4, interest: 0.030 },
  ];

  function buildSchedule(t, cfg) {
    return MACRO_ARC.map((row, idx) => {
      const jitter = 0.93 + t.rand() * 0.14;
      const roll = t.rand();
      const aiScaled = r2(row.aiDisruption * cfg.squeeze);
      return {
        q: idx + 1,
        news: row.news,
        projMult: r2(row.baseProjMult * jitter),
        aiDisruption: aiScaled,
        churnPressure: r2(row.churnPressure * cfg.squeeze),
        grantBonus: row.grantBonus,
        interest: row.interest,
        roll: r2(roll),
      };
    });
  }

  function currentEv(S) {
    const idx = Math.min(S.quarters - 1, Math.max(0, S.quarter - 1));
    return S.schedule[idx];
  }

  function yearOf(q) {
    return 2022 + Math.floor((Math.min(q, TOTAL_QUARTERS) - 1) / 4);
  }

  function qOfYearOf(q) {
    return ((Math.min(q, TOTAL_QUARTERS) - 1) % 4) + 1;
  }

  // Itemized company costs per quarter
  function costBreakdown(S) {
    const ev = currentEv(S);
    const payroll = r2(0.32 * S.team);
    const ops = 0.28;
    const cloud = r2(S.productLevel * 0.12);
    const aiCompute = r2((S.aiReadiness >= 30 ? 0.08 : 0) + (S.aiReadiness / 100) * (0.08 + S.productLevel * 0.07));
    const interest = r2(S.debt * ev.interest);
    const burn = r2(payroll + ops + cloud + aiCompute);
    return { payroll, ops, cloud, aiCompute, interest, burn, totalOut: r2(burn + interest) };
  }

  function burnOf(S) {
    return costBreakdown(S).burn;
  }

  function runwayOf(S) {
    const b = burnOf(S);
    const netBurn = b - S.qrr * 0.82;
    if (netBurn <= 0.15) return 20;
    return r2(clamp(S.cash / netBurn, 0, 20));
  }

  function readinessOf(S) {
    const b = burnOf(S);
    const pRatio = Math.min(1, S.productLevel / Math.max(1, S.targetProduct));
    const aRatio = Math.min(1, S.aiReadiness / Math.max(1, S.targetAi));
    const qTarget = Math.max(0.1, S.targetQrrRatio * b);
    const qRatio = Math.min(1, S.qrr / qTarget);
    const repOk = S.reputation >= 40;
    if (pRatio >= 1 && aRatio >= 1 && qRatio >= 1 && repOk) return 100;
    const raw = Math.round(pRatio * 30 + aRatio * 35 + qRatio * 35);
    return Math.min(repOk ? 99 : 95, raw);
  }

  function projectFeeOf(S) {
    const ev = currentEv(S);
    const repFactor = 0.74 + (S.reputation / 100) * 0.42;
    const debtPenalty = clamp(1 - S.techDebt * 0.0036, 0.62, 1.0);
    const moraleFactor = S.morale < 40 ? 0.85 : 1.0;
    let aiFactor = 1.0;
    if (ev.aiDisruption > 0) {
      if (S.aiReadiness < 50) {
        aiFactor = clamp(1 - ev.aiDisruption * ((50 - S.aiReadiness) / 50) * 0.55, 0.42, 1.0);
      } else {
        aiFactor = 1 + ev.aiDisruption * ((S.aiReadiness - 50) / 50) * 0.55;
      }
    }
    const base = (0.76 + S.team * 0.25) * ev.projMult * repFactor * debtPenalty * moraleFactor * aiFactor;
    return r2(clamp(base, 0.55, 6.5));
  }

  // LLM coding velocity: lean teams ship much faster with high AI readiness, at the cost of extra AI Slop debt
  function aiVelocityMult(S) {
    let mult = 1.0;
    if (S.team >= 6) mult += 0.35;
    if (S.aiReadiness >= 50) mult += 0.50;
    if (S.aiReadiness >= 75) mult += 0.30;
    if (S.morale < 35) mult -= 0.25;
    if (S.techDebt >= 65) mult -= 0.20;
    return r2(clamp(mult, 0.55, 2.15));
  }

  function productProgressGain(S) {
    const base = S.team <= 2 ? 0.78 : 1.0;
    return r2(Math.max(0.55, base * aiVelocityMult(S)));
  }

  function productUpgradeQrr(newLevel) {
    return [0, 0.95, 1.10, 1.20, 1.40][newLevel] || 1.0;
  }

  function salesBoostOf(S) {
    const aiBonus = S.aiReadiness >= 50 ? 0.32 : 0.0;
    return r2(0.58 + S.productLevel * 0.25 + aiBonus);
  }

  function pushLog(S, type, kind, amount, meta) {
    S.logs.push({
      q: Math.min(S.quarter, S.quarters),
      year: S.year,
      qOfYear: S.qOfYear,
      type,
      kind,
      amount: amount === null || amount === undefined ? null : r2(amount),
      meta: meta || {},
    });
    if (S.logs.length > 80) S.logs.shift();
  }

  function fresh(t, difficulty) {
    const cfg = LADDER[difficulty] ?? LADDER[1];
    const schedule = buildSchedule(t, cfg);
    const S = {
      difficulty,
      quarters: cfg.quarters,
      quarter: 1,
      year: 2022,
      qOfYear: 1,
      stage: 'ops',
      cash: cfg.startCash,
      qrr: 0.0,
      arNext: 0.0,
      arDelayed: 0.0,
      debt: 0.0,
      team: 4,
      productLevel: 0,
      productProgress: 0.0,
      aiReadiness: 10,
      reputation: 68,
      techDebt: 12,
      morale: 74,
      activeGrant: null,
      grantCooldown: 0,
      salesShield: false,
      lastOpsAction: null,
      targetProduct: cfg.targetProduct,
      targetAi: cfg.targetAi,
      targetQrrRatio: cfg.targetQrrRatio,
      schedule,
      news: schedule[0].news,
      incident: 'none',
      outcome: null,
      cause: null,
      lastPnl: null,
      lastAction: null,
      events: [],
      logs: [],
      portfolio: { projects: [], grants: [] },
      history: [{ q: 0, cash: cfg.startCash, qrr: 0, burn: 1.52, ai: 10, rep: 68, morale: 74 }],
      stats: {
        projects: 0, builds: 0, grants: 0, grantsPassed: 0, grantsFailed: 0,
        aiUpgrades: 0, sales: 0, hires: 0, layoffs: 0, credits: 0, refactors: 0, rests: 0,
        outages: 0, resignations: 0, scopeCreeps: 0, arDelays: 0, aiSlopBugs: 0,
        peakTeam: 4, minCash: cfg.startCash,
        revProject: 0, revSaas: 0, revGrant: 0, totalBurn: 0, totalInterest: 0,
        follow: { K1: 0, K2: 0, K3: 0, K4: 0, K5: 0 },
        violate: { K1: 0, K2: 0, K3: 0, K4: 0, K5: 0 },
      },
    };
    const costs = costBreakdown(S);
    S.burn = costs.burn;
    S.aiInfraCost = costs.aiCompute;
    S.readiness = readinessOf(S);
    return S;
  }

  function actions(S) {
    if (S.stage === 'ops') {
      const list = [{ id: 'take-project' }];
      if (S.productLevel < 4) list.push({ id: 'build-product' });
      if (!S.activeGrant && S.grantCooldown === 0) list.push({ id: 'apply-grant' });
      if (S.aiReadiness < 100) list.push({ id: 'adopt-ai' });
      if (S.productLevel >= 1) list.push({ id: 'focus-sales' });
      list.push({ id: 'hold-ops', idle: true });
      return list;
    }
    const list = [];
    if (S.team < 12) list.push({ id: 'hire-team' });
    if (S.team > 2) list.push({ id: 'trim-costs' });
    if (S.debt < 6.0) list.push({ id: 'bridge-credit' });
    if (S.debt > 0 || S.techDebt >= 15) list.push({ id: 'repay-debt' });
    list.push({ id: 'keep-steady', idle: true });
    return list;
  }

  function applyOps(S, id) {
    const ev = currentEv(S);
    S.lastOpsAction = id;
    if (id === 'take-project') {
      const fee = projectFeeOf(S);
      const deposit = r2(fee * 0.42);
      const milestone = r2(fee - deposit);
      S.cash = r2(S.cash + deposit);
      S.arNext = r2(S.arNext + milestone);
      S.techDebt = clamp(S.techDebt + 8, 0, 100);
      S.morale = clamp(S.morale - 4, 0, 100); // client deadline crunch
      S.stats.projects += 1;
      S.stats.revProject = r2(S.stats.revProject + deposit);
      const nameIdx = (S.stats.projects - 1) % 6;
      S.portfolio.projects.push({ nameIdx, q: S.quarter, year: S.year, qOfYear: S.qOfYear, fee, deposit, milestone, status: 'active' });
      if (S.portfolio.projects.length > 8) S.portfolio.projects.shift();
      pushLog(S, 'in', 'project-dep', deposit, { nameIdx });
      S.events.push({ kind: 'project', deposit, milestone });
    } else if (id === 'build-product') {
      S.cash = r2(S.cash - 0.35);
      S.productProgress = r2(S.productProgress + productProgressGain(S));
      if (S.year >= 2023) S.aiReadiness = clamp(S.aiReadiness + 4, 0, 100);
      // LLM coding produces fast features, plus extra 'AI Slop' tech debt if shipping fast with AI
      const slop = S.aiReadiness >= 50 ? 4 : 0;
      S.techDebt = clamp(S.techDebt + 5 + slop, 0, 100);
      S.morale = clamp(S.morale + 3, 0, 100);
      S.stats.builds += 1;
      pushLog(S, 'out', 'build-cost', -0.35, { nextV: Math.min(4, S.productLevel + 1) });
      if (S.productProgress >= 2.0 && S.productLevel < 4) {
        S.productLevel += 1;
        S.productProgress = S.productLevel >= 4 ? 0 : clamp(r2(S.productProgress - 2.0), 0, 1.99);
        const boost = productUpgradeQrr(S.productLevel);
        S.qrr = r2(S.qrr + boost);
        S.reputation = clamp(S.reputation + 5, 0, 100); // launching real product builds reputation
        S.morale = clamp(S.morale + 5, 0, 100);
        pushLog(S, 'event', 'product-up', null, { level: S.productLevel, boost });
        S.events.push({ kind: 'product-up', level: S.productLevel, boost });
      } else {
        S.events.push({ kind: 'build', progress: S.productProgress });
      }
    } else if (id === 'apply-grant') {
      const amount = r2(3.0 + (ev.grantBonus || 0));
      S.cash = r2(S.cash - 0.35);
      S.stats.grants += 1;
      const nameIdx = (S.stats.grants - 1) % 4;
      S.activeGrant = { quartersLeft: 2, amount, nameIdx };
      S.portfolio.grants.push({ nameIdx, q: S.quarter, year: S.year, qOfYear: S.qOfYear, amount, quartersLeft: 2, status: 'pending' });
      if (S.portfolio.grants.length > 6) S.portfolio.grants.shift();
      pushLog(S, 'out', 'grant-file', -0.35, { nameIdx, amount });
      S.events.push({ kind: 'grant-filed', amount });
    } else if (id === 'adopt-ai') {
      S.cash = r2(S.cash - 0.80);
      S.aiReadiness = clamp(S.aiReadiness + 25, 0, 100);
      S.techDebt = clamp(S.techDebt - 4, 0, 100);
      S.morale = clamp(S.morale + 4, 0, 100); // devs excited by modern AI tooling
      S.stats.aiUpgrades += 1;
      pushLog(S, 'out', 'ai-cost', -0.80, { ai: S.aiReadiness });
      S.events.push({ kind: 'ai', aiReadiness: S.aiReadiness });
    } else if (id === 'focus-sales') {
      const boost = salesBoostOf(S);
      S.cash = r2(S.cash - 0.55);
      S.qrr = r2(S.qrr + boost);
      S.salesShield = true;
      S.stats.sales += 1;
      pushLog(S, 'out', 'sales-cost', -0.55, { boost });
      S.events.push({ kind: 'sales', boost });
    } else {
      S.techDebt = clamp(S.techDebt - 10, 0, 100);
      S.morale = clamp(S.morale + 10, 0, 100); // team rest & code cleanup
      S.stats.rests += 1;
      pushLog(S, 'event', 'hold-ops', null, { morale: S.morale });
      S.events.push({ kind: 'hold' });
    }
    S.stats.minCash = Math.min(S.stats.minCash, S.cash);
    if (S.cash <= 0) {
      S.outcome = 'lost';
      S.cause = 'cash';
    } else {
      S.stage = 'mgmt';
    }
  }

  function closeQuarter(S) {
    const ev = currentEv(S);
    let arDueNow = r2(S.arNext + S.arDelayed);
    S.arNext = 0;
    S.arDelayed = 0;

    // Resolve quarterly incident (deterministic from current state & current quarter's ev.roll)
    let incident = 'none';
    if (arDueNow > 0 && S.quarter >= 3 && S.quarter <= 8 && ev.roll < 0.38) {
      const delayed = r2(arDueNow * 0.35);
      arDueNow = r2(arDueNow - delayed);
      S.arDelayed = delayed;
      S.stats.arDelays += 1;
      incident = 'ar-delay';
    } else if (S.lastOpsAction === 'take-project' && ev.roll >= 0.62 && ev.roll < 0.88) {
      S.techDebt = clamp(S.techDebt + 8, 0, 100);
      S.morale = clamp(S.morale - 6, 0, 100);
      S.stats.scopeCreeps += 1;
      incident = 'scope-creep';
    } else if (S.quarter >= 9 && S.aiReadiness >= 40 && S.techDebt >= 55 && ev.roll < 0.45) {
      S.cash = r2(S.cash - 0.40);
      S.reputation = clamp(S.reputation - 5, 0, 100);
      S.morale = clamp(S.morale - 5, 0, 100);
      S.stats.aiSlopBugs += 1;
      incident = 'ai-slop-bug';
    } else if (S.quarter <= 8 && S.team >= 4 && ev.roll >= 0.88) {
      S.morale = clamp(S.morale - 10, 0, 100);
      incident = 'talent-poach';
    } else if (S.productLevel >= 2 && S.aiReadiness >= 55 && S.morale >= 55 && ev.roll >= 0.72) {
      S.qrr = r2(S.qrr + 0.35);
      S.reputation = clamp(S.reputation + 3, 0, 100);
      incident = 'viral-saas';
    } else if (S.quarter === 10 || S.quarter === 13) {
      incident = 'llm-breakthrough';
    }

    // Earned reputation on clean project delivery (not on signing!)
    if (S.lastOpsAction === 'take-project' && S.techDebt < 70 && incident !== 'scope-creep') {
      S.reputation = clamp(S.reputation + 3, 0, 100);
    }

    // Check burnout resignation
    if (S.morale <= 22 && S.team > 2) {
      S.team -= 1;
      S.morale = clamp(S.morale + 14, 0, 100);
      S.reputation = clamp(S.reputation - 4, 0, 100);
      S.stats.resignations += 1;
      incident = 'burnout-quit';
    }

    S.incident = incident;
    if (incident !== 'none') {
      S.events.push({ kind: 'incident', incident });
      pushLog(S, 'event', 'incident', incident === 'ai-slop-bug' ? -0.40 : null, { inc: incident });
    }

    for (const pr of S.portfolio.projects) {
      if (pr.status === 'active' || pr.status === 'delayed') {
        pr.status = incident === 'ar-delay' ? 'delayed' : 'done';
      }
    }

    let grantCollected = 0;
    let grantAuditFailed = false;
    if (S.activeGrant) {
      S.activeGrant.quartersLeft -= 1;
      const latestGrant = S.portfolio.grants[S.portfolio.grants.length - 1];
      if (latestGrant && latestGrant.status === 'pending') latestGrant.quartersLeft = Math.max(0, S.activeGrant.quartersLeft);
      if (S.activeGrant.quartersLeft <= 0) {
        if (S.reputation >= 45 && S.techDebt < 70) {
          grantCollected = S.activeGrant.amount;
          S.reputation = clamp(S.reputation + 4, 0, 100);
          S.stats.grantsPassed += 1;
          if (latestGrant) latestGrant.status = 'paid';
          pushLog(S, 'in', 'grant-paid', grantCollected, { nameIdx: S.activeGrant.nameIdx ?? 0 });
          S.events.push({ kind: 'grant-paid', amount: grantCollected });
        } else {
          grantAuditFailed = true;
          S.reputation = clamp(S.reputation - 10, 0, 100);
          S.stats.grantsFailed += 1;
          if (latestGrant) latestGrant.status = 'failed';
          pushLog(S, 'event', 'grant-fail', null, { nameIdx: S.activeGrant.nameIdx ?? 0 });
          S.events.push({ kind: 'grant-failed' });
        }
        S.activeGrant = null;
        S.grantCooldown = 2;
      }
    } else if (S.grantCooldown > 0) {
      S.grantCooldown -= 1;
    }

    const saasIncome = r2(S.qrr * 0.82);
    const costs = costBreakdown(S);
    const netCash = r2(arDueNow + grantCollected + saasIncome - costs.totalOut);
    S.cash = r2(S.cash + netCash);

    if (arDueNow > 0) pushLog(S, 'in', 'project-ar', arDueNow, {});
    if (saasIncome > 0) pushLog(S, 'in', 'saas-rev', saasIncome, { lvl: S.productLevel });
    pushLog(S, 'out', 'q-burn', -costs.burn, { aiCompute: costs.aiCompute });
    if (costs.interest > 0) pushLog(S, 'out', 'q-interest', -costs.interest, { debt: S.debt });

    S.stats.revProject = r2(S.stats.revProject + arDueNow);
    S.stats.revSaas = r2(S.stats.revSaas + saasIncome);
    S.stats.revGrant = r2(S.stats.revGrant + grantCollected);
    S.stats.totalBurn = r2(S.stats.totalBurn + costs.burn);
    S.stats.totalInterest = r2(S.stats.totalInterest + costs.interest);
    S.stats.minCash = Math.min(S.stats.minCash, S.cash);

    // SaaS retention / organic expansion
    let qrrDelta = 0;
    if (S.productLevel >= 1) {
      const aiPenalty = ev.aiDisruption > 0 && S.aiReadiness < 50
        ? ev.churnPressure * ((50 - S.aiReadiness) / 50) * 1.12
        : 0;
      const aiRetention = S.aiReadiness >= 60 ? 0.45 : 0.72;
      const baseChurn = ev.churnPressure * (S.salesShield ? 0.30 : aiRetention);
      const organic = S.aiReadiness >= 55 && S.productLevel >= 2 ? 0.06 : S.salesShield ? 0.03 : 0.0;
      const rate = organic - baseChurn - aiPenalty;
      qrrDelta = r2(S.qrr * rate);
      S.qrr = r2(Math.max(0, S.qrr + qrrDelta));
    }
    S.salesShield = false;

    if (S.techDebt >= 75) {
      S.reputation = clamp(S.reputation - 8, 0, 100);
      S.morale = clamp(S.morale - 6, 0, 100);
      S.qrr = r2(S.qrr * 0.90);
      S.stats.outages += 1;
      pushLog(S, 'event', 'outage', null, { td: S.techDebt });
      S.events.push({ kind: 'outage' });
    }

    S.lastPnl = {
      quarter: S.quarter,
      year: S.year,
      qOfYear: S.qOfYear,
      arCollected: arDueNow,
      grantCollected,
      grantAuditFailed,
      saasIncome,
      burn: costs.burn,
      interest: costs.interest,
      aiCompute: costs.aiCompute,
      netCash,
      qrrDelta,
    };

    S.history.push({
      q: S.quarter,
      cash: S.cash,
      qrr: S.qrr,
      burn: costs.burn,
      ai: S.aiReadiness,
      rep: S.reputation,
      morale: S.morale,
    });

    if (S.cash <= 0) {
      S.outcome = 'lost';
      S.cause = 'cash';
    } else if (S.reputation <= 0) {
      S.outcome = 'lost';
      S.cause = 'reputation';
    } else if (S.quarter >= S.quarters) {
      S.quarter = S.quarters + 1; // 21, marks end of Q4 2026 for deadline clock
      if (readinessOf(S) >= 100) {
        S.outcome = 'won';
        S.cause = 'won';
      } else {
        S.outcome = 'lost';
        S.cause = 'stagnant';
      }
      return;
    }

    if (!S.outcome) {
      S.quarter += 1;
      S.year = yearOf(S.quarter);
      S.qOfYear = qOfYearOf(S.quarter);
      S.stage = 'ops';
      S.news = currentEv(S).news;
    }
  }

  function applyMgmt(S, id) {
    if (id === 'hire-team') {
      S.cash = r2(S.cash - 0.45);
      S.team = Math.min(12, S.team + 2);
      S.morale = clamp(S.morale + 6, 0, 100);
      S.stats.hires += 1;
      S.stats.peakTeam = Math.max(S.stats.peakTeam, S.team);
      pushLog(S, 'out', 'hire-cost', -0.45, { team: S.team });
      S.events.push({ kind: 'hire', team: S.team });
    } else if (id === 'trim-costs') {
      S.team = Math.max(2, S.team - 1);
      S.cash = r2(S.cash - 0.35);
      S.techDebt = clamp(S.techDebt + 4, 0, 100);
      S.reputation = clamp(S.reputation - 6, 0, 100);
      S.morale = clamp(S.morale - 14, 0, 100);
      S.stats.layoffs += 1;
      pushLog(S, 'out', 'trim-cost', -0.35, { team: S.team });
      S.events.push({ kind: 'trim', team: S.team });
    } else if (id === 'bridge-credit') {
      S.cash = r2(S.cash + 2.5);
      S.debt = r2(S.debt + 2.5);
      S.stats.credits += 1;
      pushLog(S, 'in', 'loan-in', 2.5, { debt: S.debt });
      S.events.push({ kind: 'credit', debt: S.debt });
    } else if (id === 'repay-debt') {
      if (S.debt > 0 && S.cash >= 1.6) {
        const paid = r2(Math.min(1.5, S.debt));
        S.cash = r2(S.cash - paid);
        S.debt = r2(S.debt - paid);
        S.techDebt = clamp(S.techDebt - 6, 0, 100);
        S.reputation = clamp(S.reputation + 1, 0, 100);
        pushLog(S, 'out', 'repay-out', -paid, { debt: S.debt });
        S.events.push({ kind: 'repaid', paid });
      } else {
        S.cash = r2(S.cash - 0.20);
        S.techDebt = clamp(S.techDebt - 24, 0, 100);
        S.morale = clamp(S.morale + 6, 0, 100);
        S.reputation = clamp(S.reputation + 2, 0, 100);
        S.stats.refactors += 1;
        pushLog(S, 'out', 'refactor-out', -0.20, { td: S.techDebt });
        S.events.push({ kind: 'refactor' });
      }
    } else {
      S.events.push({ kind: 'steady' });
    }
    S.stats.minCash = Math.min(S.stats.minCash, S.cash);
    if (S.cash <= 0) {
      S.outcome = 'lost';
      S.cause = 'cash';
    } else if (S.reputation <= 0) {
      S.outcome = 'lost';
      S.cause = 'reputation';
    } else {
      closeQuarter(S);
    }
  }

  function tags(S, a) {
    const list = [`content:${phase(S)}`];
    const b = burnOf(S);
    const id = a.id;
    const ev = currentEv(S);
    const tightCash = S.cash < b * 1.15;

    if (tightCash) {
      if (['take-project', 'trim-costs', 'bridge-credit'].includes(id)) list.push('K1:follow');
      else if (['build-product', 'adopt-ai', 'focus-sales', 'hire-team', 'apply-grant'].includes(id)) list.push('K1:violate');
      else if (id === 'repay-debt' && S.debt > 0 && S.cash >= 1.6) list.push('K1:violate');
      else if (id === 'keep-steady' && S.cash + S.arNext + S.arDelayed + S.qrr * 0.82 < b + 0.3) list.push('K1:violate');
    } else if (S.cash >= b * 1.6 && S.stage === 'mgmt' && S.debt > 0 && id === 'repay-debt') {
      list.push('K1:follow');
    }

    if (S.stage === 'ops') {
      const qTarget = S.targetQrrRatio * b;
      if (S.qrr < qTarget && !tightCash) {
        if (id === 'build-product' || (id === 'focus-sales' && S.productLevel >= 1)) list.push('K2:follow');
        else if (id === 'take-project' && S.cash >= b * 2.4 && S.productLevel < S.targetProduct) list.push('K2:violate');
      }
    }

    if (id === 'apply-grant') {
      const compliant = S.reputation >= 45 && S.techDebt < 70;
      if (S.cash >= b * 1.35 && compliant) list.push('K3:follow');
      else list.push('K3:violate');
    }

    if (id === 'hire-team') {
      if (S.qrr >= 0.70 * b && S.cash >= b * 2.2) list.push('K4:follow');
      else list.push('K4:violate');
    } else if (id === 'trim-costs') {
      if (S.cash < b * 1.35 && S.qrr < b) list.push('K4:follow');
      else if (S.cash >= b * 2.5 && S.qrr >= b) list.push('K4:violate');
    }

    if (S.stage === 'ops') {
      if (id === 'adopt-ai' && S.quarter >= 5 && S.aiReadiness < S.targetAi + 15) {
        list.push('K5:follow');
      } else if (ev.aiDisruption >= 0.35 && S.aiReadiness < 50 && S.cash >= b * 1.4 && ['take-project', 'hold-ops'].includes(id)) {
        list.push('K5:violate');
      }
    }

    return list;
  }

  function apply(S, a) {
    S.events = [];
    S.lastAction = a.id;
    const actTags = tags(S, a);
    for (const tag of actTags) {
      const [rule, kind] = tag.split(':');
      if ((kind === 'follow' || kind === 'violate') && Object.hasOwn(S.stats[kind], rule)) {
        S.stats[kind][rule] += 1;
      }
    }
    if (S.stage === 'ops') applyOps(S, a.id);
    else applyMgmt(S, a.id);
    const costs = costBreakdown(S);
    S.burn = costs.burn;
    S.aiInfraCost = costs.aiCompute;
    S.readiness = readinessOf(S);
  }

  function status(S) {
    return S.outcome || 'playing';
  }

  function progress(S) {
    const timePart = (Math.min(S.quarter, S.quarters) - 1) / S.quarters;
    return clamp(0.45 * timePart + 0.55 * (readinessOf(S) / 100), 0, 1);
  }

  function phase(S) {
    return `era-${yearOf(Math.min(S.quarter, S.quarters))}`;
  }

  function observe(S) {
    const ev = currentEv(S);
    const costs = costBreakdown(S);
    return {
      quarter: S.quarter,
      quarters: S.quarters,
      year: S.year,
      qOfYear: S.qOfYear,
      stage: S.stage,
      cash: S.cash,
      burn: costs.burn,
      aiInfraCost: costs.aiCompute,
      runway: runwayOf(S),
      qrr: S.qrr,
      arNext: S.arNext,
      arDelayed: S.arDelayed,
      debt: S.debt,
      team: S.team,
      productLevel: S.productLevel,
      productProgress: S.productProgress,
      aiReadiness: S.aiReadiness,
      reputation: S.reputation,
      techDebt: S.techDebt,
      morale: S.morale,
      readiness: readinessOf(S),
      grantLeft: S.activeGrant ? S.activeGrant.quartersLeft : 0,
      grantAmount: S.activeGrant ? S.activeGrant.amount : 0,
      grantCooldown: S.grantCooldown,
      news: S.news,
      incident: S.incident,
      aiDisruption: ev.aiDisruption,
      targetProduct: S.targetProduct,
      targetAi: S.targetAi,
      targetQrrRatio: S.targetQrrRatio,
    };
  }

  function preview(S, actionId) {
    const act = actions(S).find((x) => x.id === actionId);
    if (!act) return null;
    const before = {
      cash: S.cash,
      qrr: S.qrr,
      aiReadiness: S.aiReadiness,
      reputation: S.reputation,
      readiness: readinessOf(S),
    };
    const sim = JSON.parse(JSON.stringify(S));
    apply(sim, act);
    const after = {
      cash: sim.cash,
      qrr: sim.qrr,
      aiReadiness: sim.aiReadiness,
      reputation: sim.reputation,
      readiness: readinessOf(sim),
    };
    return {
      cash: r2(after.cash - before.cash),
      qrr: r2(after.qrr - before.qrr),
      aiReadiness: r2(after.aiReadiness - before.aiReadiness),
      reputation: r2(after.reputation - before.reputation),
      readiness: r2(after.readiness - before.readiness),
      projFee: actionId === 'take-project' ? projectFeeOf(S) : 0,
      grantPotential: actionId === 'apply-grant' ? r2(3.0 + (currentEv(S).grantBonus || 0)) : 0,
      nextBurn: burnOf(sim),
    };
  }

  // Personalized CEO Identity & K1-K5 Skill Reflection computed from actual run telemetry
  function ceoProfile(S) {
    const st = S.stats;
    const won = S.outcome === 'won';
    const totalRev = Math.max(0.1, st.revProject + st.revSaas + st.revGrant);
    const saasShare = Math.round((st.revSaas / totalRev) * 100);
    const projShare = Math.round((st.revProject / totalRev) * 100);
    const grantShare = Math.max(0, 100 - saasShare - projShare);

    let archetype = 'balanced-operator';
    if (!won && S.cause === 'cash') archetype = 'runway-crash';
    else if (!won && S.cause === 'reputation') archetype = 'trust-erosion';
    else if (!won) archetype = 'ai-disrupted';
    else if (S.aiReadiness >= 80 && S.team <= 5 && st.revSaas >= st.revProject) archetype = 'ai-native-founder';
    else if (st.grantsPassed >= 2 && st.revGrant >= 6) archetype = 'grant-strategist';
    else if (st.layoffs >= 2 || S.morale < 45) archetype = 'ruthless-cutter';
    else if (saasShare >= 50 && S.cash >= 6) archetype = 'saas-architect';
    else if (projShare >= 45) archetype = 'hybrid-transformer';

    const scoreRule = (k, fallback) => {
      const f = st.follow[k] || 0;
      const v = st.violate[k] || 0;
      if (f + v === 0) return fallback;
      return Math.round(clamp(40 + ((f - v * 1.2) / (f + v)) * 60, 15, 100));
    };

    const skills = [
      { id: 'K1', pct: won ? Math.max(70, scoreRule('K1', 82)) : scoreRule('K1', S.cash > 0 ? 60 : 25), a: st.minCash.toFixed(1), b: st.credits },
      { id: 'K2', pct: scoreRule('K2', clamp(Math.round(saasShare * 1.2 + S.productLevel * 12), 20, 100)), a: saasShare, b: S.productLevel },
      { id: 'K3', pct: st.grants === 0 ? 50 : scoreRule('K3', st.grantsFailed ? 40 : 88), a: st.grantsPassed, b: st.grants },
      { id: 'K4', pct: scoreRule('K4', clamp(85 - st.layoffs * 15 - st.resignations * 15, 20, 95)), a: st.peakTeam, b: st.layoffs + st.resignations },
      { id: 'K5', pct: scoreRule('K5', clamp(S.aiReadiness - st.aiSlopBugs * 12, 15, 100)), a: S.aiReadiness, b: st.aiSlopBugs },
    ];

    const grade = won
      ? (S.cash >= 6 && S.aiReadiness >= 75 && S.reputation >= 75 && st.resignations === 0 ? 'S' : S.cash >= 3 ? 'A' : 'B')
      : (readinessOf(S) >= 70 ? 'C' : 'D');

    return { archetype, grade, saasShare, projShare, grantShare, skills };
  }

  window.GAME_RULES = {
    init(seed, t) { return fresh(t, 1); },
    actions,
    apply,
    status,
    progress,
    tags,
    phase,
    costBreakdown,
    burnOf,
    runwayOf,
    readinessOf,
    projectFeeOf,
    aiVelocityMult,
    preview,
    ceoProfile,
    env: {
      observe,
      task({ difficulty }, random) {
        return { difficulty, draws: Array.from({ length: 48 }, () => r2(random())) };
      },
      setup(S, { spec }) {
        let i = 0;
        const rand = () => spec.draws[i++ % spec.draws.length];
        Object.assign(S, fresh({ rand, int: (lo, hi) => lo + Math.floor(rand() * (hi - lo + 1)) }, spec.difficulty));
      },
      verify(S) {
        const outcome = status(S);
        return {
          success: outcome === 'won',
          outcome,
          score: r2(S.cash + S.qrr * 2 + S.aiReadiness * 0.1 + S.reputation * 0.1),
          readiness: readinessOf(S),
        };
      },
      counterfactual(S) {
        const variants = [
          { ...S, seed: (S.seed ^ 1) >>> 0 },
          { ...S, _rng: (S._rng ^ 1) >>> 0 },
        ];
        if (S.quarter < S.quarters) {
          variants.push({
            ...S,
            schedule: S.schedule.map((item, idx) => idx < S.quarter
              ? item
              : { ...item, projMult: r2(item.projMult * (idx % 2 ? 1.1 : 0.9)), roll: r2(1 - item.roll) }),
          });
        }
        return variants;
      },
    },
  };
})();
