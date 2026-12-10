// ISO/IEC 29110 PM Quest rules. Pure deterministic JS: no DOM, no Math.random.
// One week = 2 PM action points. The team builds in the background each week.
// The ISO 29110 Basic Profile PM process decides outcomes:
//   PM.1 Planning  : no accepted Project Plan -> the team builds slowly; risks stay hidden.
//   PM.2 Execution : change requests must be analysed and agreed; backups protect the repository.
//   PM.3 Control   : untracked work hides defects; late defects cost twice as much to fix.
//   PM.4 Closure   : the customer validates on delivery; open defects cost trust.
(() => {
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const AP = 2;

  // Level data. vel = units/week with accepted plan; velPlan = plan written but not agreed; velNone = no plan.
  const LEVELS = [
    { id: 'plan', iso: 'PM.1', icon: '🗺️', weeks: 6, scope: 9, vel: 2, velPlan: 1.3, velNone: 1, defect: 0,
      trust: 60, minTrust: 50, cards: ['plan', 'review', 'deliver'] },
    { id: 'track', iso: 'PM.3', icon: '🔍', weeks: 7, scope: 10, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.35,
      trust: 60, minTrust: 50, cards: ['plan', 'review', 'track', 'fix', 'deliver'] },
    { id: 'change', iso: 'PM.2', icon: '🔁', weeks: 8, scope: 12, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.25,
      trust: 60, minTrust: 50, cards: ['plan', 'review', 'track', 'fix', 'meet', 'cr', 'deliver'],
      crs: [{ week: 2, size: 4, extra: 2, kind: 'feature' }, { week: 4, size: 2, extra: 1, kind: 'report' }] },
    { id: 'risk', iso: 'PM.1+PM.2', icon: '🛡️', weeks: 10, scope: 14, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.25,
      trust: 60, minTrust: 50, cards: ['plan', 'review', 'track', 'fix', 'meet', 'cr', 'mitigate', 'backup', 'deliver'],
      crs: [{ week: 4, size: 2, extra: 1, kind: 'report' }],
      risks: [{ id: 'leave', week: 3, p: 0.85 }, { id: 'disk', week: 6, p: 0.85 }] },
    { id: 'close', iso: 'PM.4', icon: '🏁', weeks: 10, scope: 15, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.3,
      trust: 55, minTrust: 65, decay: true,
      cards: ['plan', 'review', 'track', 'fix', 'meet', 'cr', 'mitigate', 'backup', 'deliver'],
      crs: [{ week: 3, size: 3, extra: 2, kind: 'feature' }, { week: 6, size: 1, extra: 1, kind: 'report' }],
      risks: [{ id: 'leave', week: 5, p: 0.85 }, { id: 'disk', week: 7, p: 0.85 }] },
    // Real event, 11 Nov 2026: United Airlines restricts unauthorized AI agents from booking/purchasing flights.
    { id: 'united', iso: 'PM.2+PM.3', icon: '✈️', real: true, weeks: 9, scope: 14, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.25,
      trust: 60, minTrust: 60, decay: true,
      cards: ['plan', 'review', 'track', 'fix', 'meet', 'cr', 'mitigate', 'backup', 'deliver'],
      news: { week: 3, id: 'united' },
      crs: [{ week: 3, size: -2, extra: 0, kind: 'rescope', blocking: true }],
      risks: [{ id: 'disk', week: 6, p: 0.85 }] },
    // Real event, Nov 2026: AI agents that review, fix and approve code changes under a team policy file
    // (the vendor warns they may miss bugs or security issues).
    { id: 'aiship', iso: 'PM.3+SI', icon: '🤖', real: true, weeks: 8, scope: 16, vel: 2, velPlan: 1.3, velNone: 1, defect: 0.2,
      trust: 60, minTrust: 60, decay: true, ai: { vel: 3.4, defect: 0.5, seen: 0.34, policyVel: 2.8, policyDefect: 0.15 },
      cards: ['plan', 'review', 'policy', 'track', 'fix', 'meet', 'backup', 'deliver'],
      news: { week: 1, id: 'aiship' },
      risks: [{ id: 'disk', week: 5, p: 0.85 }] },
  ];

  function fresh(t, levelIndex) {
    const L = LEVELS[clamp(levelIndex | 0, 0, LEVELS.length - 1)];
    return {
      level: LEVELS.indexOf(L),
      week: 1,
      weeks: L.weeks,
      ap: AP,
      scope: L.scope,
      done: 0,
      acc: 0,
      planned: false,
      agreed: false,
      hidden: [],      // ages of undiscovered defects
      known: [],       // weights of discovered defects (1 normal, 2 deep)
      sinceTrack: 0,
      sinceMeet: 0,
      trust: L.trust,
      backup: 0,
      risks: (L.risks || []).map((r) => ({ ...r, mitigated: false, hit: false })),
      crQueue: (L.crs || []).map((c, i) => ({ ...c, n: i + 1 })),
      cr: null,        // pending change request
      creep: 0,        // informal scope creep units absorbed
      blocked: false,  // united: blocked feature still in scope
      newsSeen: null,
      leave: 0,
      policy: false,
      usedThisWeek: {},
      artifacts: [],
      report: null,    // last week report for the view
      result: null,
      outcome: 'playing',
    };
  }

  const L = (S) => LEVELS[S.level];
  const has = (S, card) => L(S).cards.includes(card);
  const defectCount = (S) => S.hidden.length + S.known.length;
  const fixLoad = (S) => S.known.reduce((a, w) => a + w, 0);

  function velocity(S) {
    const lv = L(S);
    let v = S.agreed ? lv.vel : S.planned ? lv.velPlan : lv.velNone;
    if (lv.ai) v = S.policy ? (S.agreed ? lv.ai.policyVel : lv.ai.policyVel * 0.65) : (S.agreed ? lv.ai.vel : lv.ai.vel * 0.65);
    if (S.leave > 0) v *= 0.5;
    if (S.blocked) v -= 1; // building a feature the airline no longer allows: wasted effort
    return Math.max(0, v);
  }
  function defectRate(S) {
    const lv = L(S);
    let d = lv.ai ? (S.policy ? lv.ai.policyDefect : lv.ai.defect) : lv.defect;
    if (S.creep > 0) d += 0.1;
    return d;
  }

  function addArtifact(S, id) { if (!S.artifacts.includes(id)) S.artifacts.push(id); }

  function actions(S) {
    if (S.outcome !== 'playing') return [];
    const out = [];
    const used = S.usedThisWeek;
    const add = (id, card, extra) => { if (has(S, card)) out.push({ id, card, ...(extra || {}) }); };
    if (!S.planned) add('plan', 'plan');
    if (S.planned && !S.agreed) add('review', 'review');
    if (S.agreed && L(S).ai && !S.policy) add('policy', 'policy');
    if (!used.track && S.planned) add('track', 'track');
    if (S.known.length > 0) add('fix', 'fix');
    if (!used.meet) add('meet', 'meet');
    if (S.cr && !S.cr.analyzed) add('cr-analyze', 'cr');
    if (S.cr) { add('cr-accept', 'cr'); add('cr-reject', 'cr'); }
    for (const r of S.risks) {
      if (S.planned && !r.mitigated && !r.hit && r.id !== 'disk') add('mitigate:' + r.id, 'mitigate', { risk: r.id });
    }
    if (!used.backup && S.done > S.backup) add('backup', 'backup');
    if (S.done >= S.scope) add('deliver', 'deliver');
    out.push({ id: 'end-week', card: 'end' });
    return out;
  }

  function apply(S, act, t) {
    const id = act.id;
    S.report = null;
    if (id === 'end-week') { endWeek(S, t); return; }
    S.ap -= 1;
    switch (id) {
      case 'plan': S.planned = true; addArtifact(S, 'plan'); break;
      case 'review': S.agreed = true; S.trust = clamp(S.trust + 5, 0, 100); addArtifact(S, 'plan-ok'); break;
      case 'policy': S.policy = true; addArtifact(S, 'policy'); break;
      case 'track': {
        S.usedThisWeek.track = true;
        S.sinceTrack = 0;
        addArtifact(S, 'status');
        // Under the AI-approves-everything mode, the agents mark most changes "approved": tracking sees only part.
        const lv = L(S);
        const seen = lv.ai && !S.policy ? Math.floor(S.hidden.length * lv.ai.seen) : S.hidden.length;
        const found = S.hidden.splice(0, seen);
        for (const age of found) S.known.push(age >= 3 ? 2 : 1);
        S.lastFound = found.length;
        break;
      }
      case 'fix': {
        let pts = 3;
        S.known.sort((a, b) => a - b);
        while (S.known.length && pts >= S.known[0]) { pts -= S.known.shift(); }
        if (S.known.length && pts > 0) S.known[0] -= pts; // partial progress on a deep defect
        addArtifact(S, 'correction');
        break;
      }
      case 'meet': S.usedThisWeek.meet = true; S.sinceMeet = 0; S.trust = clamp(S.trust + 8, 0, 100); addArtifact(S, 'meeting'); break;
      case 'cr-analyze': S.cr.analyzed = true; addArtifact(S, 'cr'); break;
      case 'cr-accept': {
        const c = S.cr;
        S.scope = Math.max(1, S.scope + c.size);
        if (c.analyzed) { S.weeks += c.extra; S.trust = clamp(S.trust + 6, 0, 100); }
        else S.trust = clamp(S.trust + 2, 0, 100);
        if (c.blocking) S.blocked = false;
        S.done = Math.min(S.done, S.scope);
        addArtifact(S, 'cr');
        S.cr = null;
        break;
      }
      case 'cr-reject': {
        S.trust = clamp(S.trust - (S.cr.analyzed ? 4 : 12), 0, 100);
        S.cr = null;
        break;
      }
      case 'backup': S.usedThisWeek.backup = true; S.backup = S.done; addArtifact(S, 'repo'); break;
      case 'deliver': deliver(S); return;
      default:
        if (id.startsWith('mitigate:')) {
          const r = S.risks.find((x) => x.id === act.risk);
          if (r) r.mitigated = true;
          addArtifact(S, 'risk');
        }
    }
    if (S.ap <= 0 && S.outcome === 'playing') endWeek(S, t);
  }

  function endWeek(S, t) {
    const lv = L(S);
    const rep = { week: S.week, built: 0, newDefects: 0, events: [] };
    // 1. Build.
    S.acc += velocity(S);
    let units = Math.floor(S.acc + 1e-9);
    S.acc -= units;
    units = Math.min(units, Math.max(0, S.scope - S.done));
    for (let i = 0; i < units; i++) if (t.chance(defectRate(S))) { S.hidden.push(0); rep.newDefects++; }
    S.done += units;
    rep.built = units;
    if (S.blocked) rep.events.push({ id: 'blocked-waste' });
    // 2. Defects age; old ones get deep (cost of late fixing doubles).
    S.hidden = S.hidden.map((a) => a + 1);
    // 3. Control & communication decay.
    S.sinceTrack += 1;
    S.sinceMeet += 1;
    if (lv.decay && S.sinceMeet >= 3) { S.trust = clamp(S.trust - 6, 0, 100); rep.events.push({ id: 'silent' }); }
    if (S.leave > 0) S.leave -= 1;
    // 4. Risks.
    for (const r of S.risks) {
      if (r.hit || r.week !== S.week) continue;
      if (r.id === 'disk') {
        if (t.chance(r.p)) {
          r.hit = true;
          const lost = S.done - S.backup;
          S.done = S.backup;
          rep.events.push({ id: 'disk', lost });
        }
      } else if (!r.mitigated && t.chance(r.p)) {
        r.hit = true;
        if (r.id === 'leave') { S.leave = 3; rep.events.push({ id: 'leave' }); }
      } else if (r.mitigated) {
        r.hit = true;
        rep.events.push({ id: r.id + '-safe' });
      }
    }
    // 5. Unhandled change request: the team absorbs it informally (scope creep, no extra time).
    if (S.cr) {
      S.cr.age += 1;
      if (S.cr.age >= 2 && !S.cr.blocking) {
        S.scope += S.cr.size;
        S.creep += S.cr.size;
        S.trust = clamp(S.trust - 3, 0, 100);
        rep.events.push({ id: 'creep', size: S.cr.size });
        S.cr = null;
      }
    }
    S.week += 1;
    // 6. News and new change requests arrive.
    if (lv.news && lv.news.week === S.week) {
      S.newsSeen = lv.news.id;
      if (lv.news.id === 'united') S.blocked = true;
      rep.events.push({ id: 'news-' + lv.news.id });
    }
    while (S.crQueue.length && S.crQueue[0].week === S.week && !S.cr) {
      const c = S.crQueue.shift();
      S.cr = { ...c, analyzed: false, age: 0 };
      rep.events.push({ id: 'cr-new', kind: c.kind });
    }
    if (S.crQueue.length && S.crQueue[0].week < S.week && !S.cr) {
      const c = S.crQueue.shift();
      S.cr = { ...c, analyzed: false, age: 0 };
      rep.events.push({ id: 'cr-new', kind: c.kind });
    }
    S.ap = AP;
    S.usedThisWeek = {};
    S.report = rep;
    if (S.week > S.weeks) {
      S.outcome = 'lost';
      S.result = { reason: 'late', stars: 0, defects: defectCount(S), trust: S.trust };
    }
  }

  function deliver(S) {
    const lv = L(S);
    const defects = defectCount(S);
    let penalty = defects * 10;
    const violation = S.blocked || (S.cr && S.cr.blocking);
    if (violation) penalty += 40;
    S.trust = clamp(S.trust - penalty, 0, 100);
    addArtifact(S, 'accept');
    const ok = S.trust >= lv.minTrust && !violation;
    const spare = S.weeks - S.week;
    let stars = 0;
    if (ok) stars = S.trust >= lv.minTrust + 15 && spare >= 1 ? 3 : (S.trust >= lv.minTrust + 8 || spare >= 1) ? 2 : 1;
    S.outcome = ok ? 'won' : 'lost';
    S.result = { reason: ok ? 'accepted' : violation ? 'violation' : 'trust', stars, defects, trust: S.trust, spare };
  }

  function status(S) { return S.outcome; }
  function progress(S) {
    if (S.outcome === 'won') return 1;
    return clamp(0.8 * (S.done / S.scope) + 0.2 * (S.trust / 100), 0, 0.99);
  }
  function phase(S) { return S.planned ? (S.agreed ? 'execute' : 'review') : 'plan'; }
  function tags(S, a) { return [a.card]; }

  function observe(S) {
    return {
      level: S.level, week: S.week, weeks: S.weeks, ap: S.ap, scope: S.scope, done: S.done,
      planned: S.planned, agreed: S.agreed, policy: S.policy,
      knownDefects: S.known.length, sinceTrack: S.sinceTrack, sinceMeet: S.sinceMeet, trust: S.trust,
      backup: S.backup, cr: S.cr ? { size: S.cr.analyzed ? S.cr.size : null, extra: S.cr.analyzed ? S.cr.extra : null, kind: S.cr.kind, age: S.cr.age } : null,
      risks: S.planned ? S.risks.map((r) => ({ id: r.id, week: r.week, mitigated: r.mitigated, hit: r.hit })) : [],
      news: S.newsSeen, leave: S.leave,
    };
  }

  window.GAME_RULES = {
    LEVELS,
    AP,
    init(seed, t) { return fresh(t, 0); },
    fresh,
    actions,
    apply,
    status,
    progress,
    phase,
    tags,
    velocity,
    defectCount,
    fixLoad,
    env: {
      observe,
      task({ difficulty }, random) { return { level: difficulty | 0, draw: random() }; },
      setup(S, { spec }) { Object.assign(S, fresh(null, spec.level)); },
      verify(S) {
        return { success: S.outcome === 'won', outcome: S.outcome, score: S.result ? S.result.stars : 0 };
      },
    },
  };
})();
