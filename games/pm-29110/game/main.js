// PM Quest 29110 view: DOM + emoji flat art. Rules live in rules.js; this file only renders and routes input.
(() => {
  const R = window.GAME_RULES;
  const T = window.TXT;
  const K = window.GAKernel(R, (resetState) => (seed, opts) =>
    resetState(seed, (S) => Object.assign(S, R.fresh(null, (opts && opts.level) || 0))));
  const G = K.api;
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const SAVE = 'pm29110-stars';
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  G.reset(Number(params.get('seed')) || 1, { level: 0 });
  window.__GA__ = G;

  let stars = [];
  try { stars = JSON.parse(localStorage.getItem(SAVE) || '[]'); } catch { stars = []; }
  const saveStars = () => { try { localStorage.setItem(SAVE, JSON.stringify(stars)); } catch { /* private mode */ } };
  const unlocked = (i) => params.has('all') || i === 0 || (stars[i - 1] || 0) > 0;
  let current = 0;

  // ---------- Map ----------
  function renderMap() {
    const path = $('path');
    path.replaceChildren();
    R.LEVELS.forEach((lv, i) => {
      const tx = T.levels[i];
      const open = unlocked(i);
      const node = el('button', `node ${open ? '' : 'locked'} ${lv.real ? 'real' : ''} p-${procClass(lv.iso)}`);
      node.type = 'button';
      node.disabled = !open;
      const st = stars[i] || 0;
      node.innerHTML = `
        <span class="n-num">${i + 1}</span>
        <span class="n-ico">${open ? lv.icon : '🔒'}</span>
        <span class="n-name">${tx.name}</span>
        <span class="n-iso">${lv.iso}</span>
        ${lv.real ? '<span class="n-real">📰 เหตุการณ์จริง 2026</span>' : ''}
        <span class="n-stars">${'★'.repeat(st)}<i>${'★'.repeat(3 - st)}</i></span>`;
      node.addEventListener('click', () => openBrief(i));
      path.append(node);
    });
  }
  function procClass(iso) {
    const m = /PM\.(\d)/.exec(iso);
    return m ? 'pm' + m[1] : 'pm3';
  }
  function show(screen) {
    $('map').hidden = screen !== 'map';
    $('play').hidden = screen !== 'play';
    if (screen === 'map') renderMap();
  }

  // ---------- Modal ----------
  function modal(html, buttons, layout) {
    const body = $('modal-body');
    body.innerHTML = html;
    const row = el('div', 'm-btns' + (layout === 'col' ? ' col' : ''));
    for (const b of buttons) {
      const btn = el('button', 'm-btn ' + (b.cls || ''), b.label);
      btn.type = 'button';
      btn.addEventListener('click', () => { closeModal(); b.go && b.go(); });
      row.append(btn);
    }
    body.append(row);
    $('modal').hidden = false;
    row.querySelector('button')?.focus();
  }
  function closeModal() { $('modal').hidden = true; }

  function openBrief(i) {
    const lv = R.LEVELS[i];
    const tx = T.levels[i];
    const prev = i > 0 ? R.LEVELS[i - 1].cards : [];
    const fresh = lv.cards.filter((c) => !prev.includes(c) && T.cards[c]);
    const extras = [];
    if (lv.cards.includes('cr') && !prev.includes('cr')) extras.push('<span class="mini pm2">🔁 CR</span>');
    if (lv.cards.includes('mitigate') && !prev.includes('mitigate')) extras.push('<span class="mini pm1">🛡️ ป้องกันความเสี่ยง</span>');
    modal(`
      <div class="brief p-${procClass(lv.iso)}">
        <div class="b-ico">${lv.icon}</div>
        <div class="b-lvl">ด่าน ${i + 1} <span class="chip">${lv.iso}</span></div>
        <h2>${tx.name}</h2>
        <div class="b-proj">${tx.project}</div>
        ${tx.real ? `<div class="real-banner">📰 <b>เหตุการณ์จริง</b> ${tx.real}</div>` : ''}
        <div class="b-row">🎯 ${tx.goal}</div>
        <div class="b-row">💡 ${tx.learn}</div>
        <div class="b-stats">
          <span>⏱ ${lv.weeks} สัปดาห์</span><span>📦 ${lv.scope} งาน</span><span>❤️ ≥ ${lv.minTrust}</span><span>⚡ ${R.AP}/สัปดาห์</span><span>💰 ${lv.weeks * R.BURN + (lv.margin ?? 25)}k</span>
          ${lv.events ? `<span class="surprise">🎲 เหตุไม่คาดฝัน ×${lv.events}</span>` : ''}
        </div>
        ${fresh.length || extras.length ? `<div class="b-new"><span>✨ การ์ดใหม่</span>${fresh.map((c) => `<span class="mini ${T.cards[c].p}">${T.cards[c].ico} ${T.cards[c].name}</span>`).join('')}${extras.join('')}</div>` : ''}
      </div>`,
    [{ label: '▶ เริ่ม', cls: 'go', go: () => start(i) }, { label: '🗺️', cls: 'ghost' }]);
  }

  function start(i) {
    current = i;
    G.reset((Date.now() >>> 0) ^ (i * 7919), { level: i });
    const lv = R.LEVELS[i];
    if (lv.news && lv.news.week === 1) K.S.newsSeen = lv.news.id;
    show('play');
    render();
  }

  // ---------- Play rendering ----------
  let hoverTip = '';
  function render() {
    const S = K.S;
    const lv = R.LEVELS[S.level];
    const tx = T.levels[S.level];
    const legal = G.legalActions();
    const can = (id) => legal.some((a) => a.id === id);

    $('lvl-icon').textContent = lv.icon;
    $('lvl-name').textContent = tx.name;
    $('lvl-iso').textContent = lv.iso;

    // Timeline
    const tl = $('timeline');
    tl.replaceChildren();
    for (let w = 1; w <= S.weeks; w++) {
      const d = el('span', 'wk' + (w < S.week ? ' past' : w === S.week ? ' now' : '') + (w > lv.weeks ? ' extra' : ''), w === S.weeks ? '🏁' : String(w));
      tl.append(d);
    }
    // Budget
    const runway = Math.floor(S.budget / R.BURN);
    const bp = $('budget');
    bp.textContent = `💰 ${S.budget}k`;
    bp.className = 'budget-pill' + (runway < S.weeks - S.week + 1 ? ' low' : '');
    bp.title = `งบเหลือพอ ${runway} สัปดาห์ • ใช้สัปดาห์ละ ${R.BURN}k`;
    // AP
    $('ap').innerHTML = Array.from({ length: R.AP }, (_, k) => `<span class="pip ${k < S.ap ? 'on' : ''}">⚡</span>`).join('');

    // Work
    const fogged = lv.cards.includes('track') && S.sinceTrack >= 2 && S.outcome === 'playing';
    $('v-work').textContent = `${fogged ? '~' : ''}${S.done}/${S.scope}`;
    $('b-work').style.width = `${Math.min(100, (S.done / S.scope) * 100)}%`;
    const showBackup = lv.cards.includes('backup');
    $('b-backup').hidden = !showBackup || S.backup <= 0;
    $('b-backup').style.left = `${Math.min(100, (S.backup / S.scope) * 100)}%`;
    $('s-work').innerHTML = S.blocked ? '<span class="bad">⛔ ทีมยังทำฟีเจอร์ต้องห้าม</span>'
      : S.creep > 0 ? `<span class="bad">🌱 งานงอก +${S.creep}</span>`
      : showBackup ? `💾 สำรองไว้ ${S.backup}` : '';

    // Bugs
    const bugs = $('bugs');
    bugs.replaceChildren();
    const deep = S.known.filter((w) => w >= 2).length;
    $('v-bug').textContent = String(S.known.length);
    if (!lv.cards.includes('track')) bugs.innerHTML = '<span class="muted">—</span>';
    else if (!S.known.length) bugs.innerHTML = '<span class="muted">✨ ยังไม่พบ</span>';
    else S.known.forEach((w) => bugs.append(el('span', 'bug' + (w >= 2 ? ' deep' : ''), w >= 2 ? '🪲' : '🐞')));
    if (deep) bugs.append(el('span', 'bug-note', `🪲 = บั๊กเก่า แก้ยาก`));
    $('fog').hidden = !fogged;
    $('fog-txt').textContent = `ไม่ได้ติดตาม ${S.sinceTrack} สัปดาห์`;

    // Trust
    const tr = S.trust;
    $('v-trust').textContent = String(tr);
    $('b-trust').style.width = `${tr}%`;
    $('b-trust').className = 'fill ' + (tr >= lv.minTrust + 10 ? 'good' : tr >= lv.minTrust ? 'mid' : 'low');
    $('b-min').style.left = `${lv.minTrust}%`;
    $('s-trust').innerHTML = `เส้นตรวจรับ ${lv.minTrust}` + (lv.decay ? ` • ☕ ${S.sinceMeet === 0 ? 'เพิ่งคุย' : S.sinceMeet + ' สัปดาห์ก่อน'}` : '');

    // Team
    const v = R.velocity(S);
    $('v-vel').textContent = `${Math.round(v * 10) / 10}/สัปดาห์`;
    const devs = ['👩‍💻', '👨‍💻', '🧑‍💻'];
    const team = $('team');
    team.replaceChildren();
    devs.forEach((d, k) => team.append(el('span', 'dev' + (S.leave > 0 && k === 2 ? ' gone' : ''), S.leave > 0 && k === 2 ? '🧳' : d)));
    if (lv.ai) team.append(el('span', 'dev ai' + (S.policy ? ' leash' : ''), S.policy ? '🤖🧑‍⚖️' : '🤖'));
    $('s-team').innerHTML = !S.planned ? '<span class="bad">🤔 ไม่มีแผน — เดาทาง</span>'
      : !S.agreed ? '<span class="warn">📝 รอลูกค้ารับแผน</span>'
      : S.leave > 0 ? '<span class="bad">🧳 ขาดคน</span>'
      : lv.ai && !S.policy ? '<span class="warn">🤖 AI อนุมัติทุกอย่าง</span>'
      : '<span class="ok">✅ เดินตามแผน</span>';
    if (S.mods.length) {
      const v2 = S.mods.reduce((a, m) => a + m.vel, 0);
      const d2 = S.mods.some((m) => m.defect > 0);
      $('s-team').innerHTML += ` <span class="modchip">🎲 ${v2 > 0 ? '🚀+' + v2 : v2 < 0 ? '🚀' + v2 : ''}${d2 ? ' 🐞↑' : ''}</span>`;
    }

    // Customer
    $('cust-face').textContent = tr >= 75 ? '😄' : tr >= lv.minTrust ? '🙂' : tr >= 40 ? '😟' : '😠';
    const bubble = $('bubble');
    bubble.replaceChildren();
    if (S.cr) {
      const c = S.cr;
      const box = el('div', 'cr-card');
      box.innerHTML = `
        <div class="cr-h">🔁 คำขอเปลี่ยนแปลง</div>
        <div class="cr-k">${T.cr[c.kind]}</div>
        <div class="cr-i">${c.analyzed
          ? `📦 ${c.size > 0 ? '+' : ''}${c.size} งาน • ⏱ ${c.extra ? '+' + c.extra + ' สัปดาห์' : 'เวลาเท่าเดิม'}`
          : '📦 ? • ⏱ ?'}</div>
        ${!c.blocking && c.age >= 1 ? '<div class="cr-w">⏳ ปล่อยไว้ ทีมจะแอบทำเอง!</div>' : ''}
        ${c.blocking ? '<div class="cr-w">⛔ ไม่ปรับ = ส่งมอบไม่ผ่าน</div>' : ''}`;
      const row = el('div', 'cr-btns');
      const mk = (id, label, tip) => {
        const b = el('button', 'mini-btn', label);
        b.type = 'button';
        b.disabled = !can(id) || S.ap <= 0;
        b.addEventListener('click', () => act(id));
        b.addEventListener('mouseenter', () => setHint(tip));
        b.addEventListener('mouseleave', () => setHint(''));
        row.append(b);
      };
      if (!c.analyzed) mk('cr-analyze', '🔎 วิเคราะห์', 'วิเคราะห์ผลกระทบ: งาน + เวลา → ต่อรองเวลาได้');
      mk('cr-accept', '✅ ตกลง', c.analyzed ? 'ตกลงพร้อมปรับแผน (ได้เวลาเพิ่ม)' : 'ตกลงทันที (ไม่ได้เวลาเพิ่ม!)');
      mk('cr-reject', '❌ ปฏิเสธ', c.analyzed ? 'ปฏิเสธพร้อมเหตุผล −4 ❤️' : 'ปฏิเสธโดยไม่ดูเลย −12 ❤️');
      box.append(row);
      bubble.append(box);
    } else if (S.newsSeen && T.news[S.newsSeen]) {
      const n = T.news[S.newsSeen];
      bubble.innerHTML = `<div class="news-mini">${n.ico} ${n.effect}</div>`;
    } else {
      bubble.innerHTML = `<div class="say">${tr >= 75 ? 'ไว้ใจทีมนี้มาก!' : tr >= lv.minTrust ? 'โอเค ไปต่อ' : 'เริ่มกังวลแล้วนะ…'}</div>`;
    }

    // Risks
    const risksBox = $('risks');
    risksBox.parentElement.hidden = !S.risks.length;
    risksBox.replaceChildren();
    if (!S.planned) risksBox.innerHTML = '<div class="muted">❓ เขียนแผนก่อน จึงจะเห็น</div>';
    else for (const r of S.risks) {
      const info = T.risks[r.id];
      const chip = el('div', 'risk' + (r.hit ? (r.mitigated ? ' safe' : ' hit') : r.mitigated ? ' safe' : ''));
      let state = '';
      if (r.id === 'disk') state = r.hit ? '💥 เกิดแล้ว' : `💾 สำรองก่อน`;
      else state = r.mitigated ? '🛡️ ป้องกันแล้ว' : r.hit ? '💥 เกิดแล้ว' : '';
      chip.innerHTML = `<span class="r-ico">${info.ico}</span><span class="r-name">${info.name}</span><span class="r-wk">สัปดาห์ ${r.week}</span><span class="r-st">${state}</span>`;
      const id = 'mitigate:' + r.id;
      if (can(id)) {
        const b = el('button', 'mini-btn', '🛡️ ป้องกัน');
        b.type = 'button';
        b.disabled = S.ap <= 0;
        b.addEventListener('click', () => act(id));
        b.addEventListener('mouseenter', () => setHint('ลดความเสี่ยงก่อนเกิด (เช่น ถ่ายทอดงานให้คนอื่น)'));
        b.addEventListener('mouseleave', () => setHint(''));
        chip.append(b);
      }
      risksBox.append(chip);
    }

    // Artifacts
    const art = $('artifacts');
    art.replaceChildren();
    if (!S.artifacts.length) art.innerHTML = '<span class="muted">ยังว่าง</span>';
    for (const a of S.artifacts) {
      const [ico, name] = T.artifacts[a];
      const chip = el('span', 'art', `${ico}<small>${name}</small>`);
      art.append(chip);
    }

    // Hand
    const hand = $('hand');
    hand.replaceChildren();
    for (const c of lv.cards) {
      const info = T.cards[c];
      if (!info) continue;
      const ids = { plan: 'plan', review: 'review', policy: 'policy', track: 'track', fix: 'fix', meet: 'meet', backup: 'backup', deliver: 'deliver' };
      const id = ids[c];
      const doneCard = (c === 'plan' && S.planned) || (c === 'review' && S.agreed) || (c === 'policy' && S.policy);
      const ok = can(id) && S.outcome === 'playing';
      const card = el('button', `pcard ${info.p}${ok ? '' : ' off'}${doneCard ? ' used' : ''}`);
      card.type = 'button';
      card.disabled = !ok;
      card.innerHTML = `<span class="c-iso">${info.iso}</span><span class="c-ico">${doneCard ? '✅' : info.ico}</span><span class="c-name">${info.name}</span>`;
      card.title = info.tip;
      card.addEventListener('click', () => act(id));
      card.addEventListener('mouseenter', () => setHint(`${info.ico} ${info.tip}`));
      card.addEventListener('focus', () => setHint(`${info.ico} ${info.tip}`));
      card.addEventListener('mouseleave', () => setHint(''));
      hand.append(card);
    }
    $('endweek').disabled = S.outcome !== 'playing';
    setHint(hoverTip);
  }

  function setHint(text) {
    hoverTip = text;
    const S = K.S;
    $('hint').textContent = text || `⚡ ${S.ap} แต้มในสัปดาห์นี้ • ทีมสร้างงานเองทุกสัปดาห์`;
  }

  // ---------- Input ----------
  function act(id) {
    const before = K.S.week;
    if (!G.step(id)) return;
    hoverTip = '';
    const S = K.S;
    render();
    const steps = [];
    if (id.startsWith('ev:')) steps.push((next) => answerModal(next));
    if (S.week !== before && S.report) {
      weekToast(S.report);
      const newsEv = S.report.events.find((e) => e.id.startsWith('news-'));
      if (newsEv) steps.push((next) => setTimeout(() => news(newsEv.id.slice(5), next), 300));
    }
    if (S.event && S.outcome === 'playing') steps.push(() => setTimeout(eventModal, 350));
    if (S.outcome !== 'playing') steps.push(() => setTimeout(result, 450));
    const go = (i) => { if (i < steps.length) steps[i](() => go(i + 1)); };
    go(0);
  }

  function chipsHtml(list) { return list.map((c) => `<span class="echip${c.startsWith('🎲') ? ' dice' : ''}">${c}</span>`).join(''); }

  function eventModal() {
    const S = K.S;
    if (!S.event) return;
    const e = T.events[S.event.id];
    const opts = R.EVENTS[S.event.id].opts;
    modal(`
      <div class="evbox">
        <div class="ev-tag">⚡ เรื่องไม่คาดฝัน • สัปดาห์ ${S.week}</div>
        <div class="b-ico">${e.ico}</div>
        <h2>${e.title}</h2>
        <div class="ev-sub">${e.sub}</div>
        <div class="ev-ask">ต้องตัดสินใจตอนนี้ — คุณจะ…</div>
      </div>`,
    opts.map((o) => ({
      label: `<b>${e.opts[o.id].label}</b><span class="echips">${chipsHtml(e.opts[o.id].chips)}</span>`,
      cls: 'ev-opt',
      go: () => act('ev:' + o.id),
    })), 'col');
  }

  function answerModal(next) {
    const S = K.S;
    const a = S.lastAnswer;
    if (!a) return next();
    const e = T.events[a.ev];
    const o = e.opts[a.opt];
    let out = '';
    if (a.luck === true && o.good) out = `<div class="luck good">🎲 ✅ ${o.good}</div>`;
    else if (a.luck === false && o.bad) out = `<div class="luck bad">🎲 ❌ ${o.bad}${a.lost ? ` (📦 −${a.lost})` : ''}</div>`;
    else out = `<div class="luck">${chipsHtml(o.chips)}</div>`;
    modal(`
      <div class="evbox">
        <div class="b-ico">${e.ico}</div>
        <div class="ev-chosen">คุณเลือก: <b>${o.label}</b></div>
        ${out}
        <div class="iso-tip">💡 <b>ISO 29110</b> ${e.iso}</div>
      </div>`, [{ label: 'ไปต่อ ▶', cls: 'go', go: next }]);
  }

  function weekToast(rep) {
    const chips = [`<span class="tc">📅 จบสัปดาห์ ${rep.week}</span>`, `<span class="tc good">+${rep.built} 📦</span>`];
    for (const e of rep.events) {
      if (e.id === 'silent') chips.push('<span class="tc bad">😟 ลูกค้าไม่ได้ข่าว −6 ❤️</span>');
      else if (e.id === 'disk') chips.push(e.lost > 0 ? `<span class="tc bad">💥 ดิสก์พัง! งานหาย ${e.lost}</span>` : '<span class="tc good">💥 ดิสก์พัง แต่สำรองไว้ครบ ✅</span>');
      else if (e.id === 'leave') chips.push('<span class="tc bad">🧳 คนลาออก! ทีมช้าลง 3 สัปดาห์</span>');
      else if (e.id === 'leave-safe') chips.push('<span class="tc good">🛡️ คนลาออก แต่ถ่ายทอดงานไว้แล้ว</span>');
      else if (e.id === 'creep') chips.push(`<span class="tc bad">🌱 ทีมแอบทำ CR เอง: งาน +${e.size} ไม่ได้เวลาเพิ่ม!</span>`);
      else if (e.id === 'cr-new') chips.push('<span class="tc warn">🔁 ลูกค้าส่ง CR มา</span>');
      else if (e.id === 'slip') chips.push('<span class="tc warn">📉 งานยากกว่าที่ประเมิน −1 📦</span>');
      else if (e.id === 'surprise') chips.push('<span class="tc warn">⚡ มีเรื่องด่วน!</span>');
      else if (e.id === 'blocked-waste') chips.push('<span class="tc bad">⛔ เสียแรงกับฟีเจอร์ต้องห้าม −1</span>');
    }
    const t = $('toast');
    t.innerHTML = chips.join('');
    t.classList.remove('show');
    void t.offsetWidth;
    t.classList.add('show');
  }

  function news(id, next) {
    const n = T.news[id];
    modal(`<div class="newsbox"><div class="b-ico">${n.ico}</div><div class="real-banner">📰 <b>เหตุการณ์จริง</b> ${n.title}</div>
      <h2>${n.body}</h2><div class="b-row big">${n.effect}</div></div>`, [{ label: 'รับทราบ', cls: 'go', go: next }]);
  }

  function lessonFor(S) {
    const lv = R.LEVELS[S.level];
    const r = S.result;
    const tips = [];
    if (r.reason === 'budget') tips.push('💰 งบหมด — ทางเลือกที่ “ใช้เงินแก้” สะสมเร็ว ลองแลกด้วยเวลา/ขอบเขตผ่าน CR');
    if (r.reason === 'violation') tips.push('✂️ เมื่อกติกาภายนอกเปลี่ยน ต้องยื่น CR ปรับขอบเขต ก่อนส่งมอบ');
    if (!S.agreed) tips.push('🤝 ให้ลูกค้ารับแผนก่อน ทีมจึงเต็มสปีด');
    if (S.creep > 0) tips.push('🔎 CR ที่ปล่อยไว้กลายเป็นงานงอก — วิเคราะห์แล้วตกลงเวลาเพิ่ม');
    if (S.risks.some((x) => x.id === 'disk' && x.hit) && r.reason === 'late') tips.push('💾 สำรองคลังโครงการก่อนดิสก์พัง');
    if (S.risks.some((x) => x.id === 'leave' && x.hit && !x.mitigated)) tips.push('🛡️ ป้องกันความเสี่ยงคนลาออกตั้งแต่ต้น');
    if (r.reason !== 'late' && r.defects > 0) tips.push('📊 ติดตามบ่อยๆ แล้ว 🔧 แก้ให้หมดก่อนส่ง');
    if (lv.ai && !S.policy) tips.push('🧑‍⚖️ ตั้งนโยบายอนุมัติ: AI ผ่านงานทั่วไป คนรีวิวงานเสี่ยง');
    if (lv.decay && r.reason === 'trust') tips.push('☕ ประชุมลูกค้าอย่างน้อยทุก 2 สัปดาห์');
    if (!tips.length) tips.push(r.reason === 'late' ? '⚡ ใช้แต้มกับสิ่งที่ทำให้งานเดิน และอย่าปล่อยบั๊กสะสม' : '❤️ รักษาความเชื่อใจให้สูงกว่าเส้นตรวจรับ');
    return tips.slice(0, 2);
  }

  function result() {
    const S = K.S;
    const r = S.result;
    const lv = R.LEVELS[S.level];
    const tx = T.levels[S.level];
    const won = S.outcome === 'won';
    if (won && r.stars > (stars[S.level] || 0)) { stars[S.level] = r.stars; saveStars(); }
    const head = won ? '🏅 ลูกค้าตรวจรับแล้ว!' : r.reason === 'late' ? '⏰ เลยกำหนดส่ง' : r.reason === 'budget' ? '💸 งบโครงการหมด' : r.reason === 'violation' ? '⛔ ผิดกติกาสายการบิน' : '😠 ลูกค้าไม่ตรวจรับ';
    const recap = S.history.map((h) => {
      const e = T.events[h.ev];
      const o = e.opts[h.opt];
      const luck = h.luck === true ? '<span class="rk good">🎲✅</span>' : h.luck === false ? '<span class="rk bad">🎲❌</span>' : '';
      return `<div class="recap-row"><span class="rc-ico">${e.ico}</span><div class="rc-body"><div><b>สัปดาห์ ${h.week}</b> ${e.title}</div>
        <div class="rc-pick">➜ ${o.label} ${luck}</div><div class="rc-iso">💡 ${e.iso}</div></div></div>`;
    }).join('');
    const found = r.reason === 'late' ? '' : `<span>${r.defects ? `🐞 ลูกค้าเจอบั๊ก ${r.defects}` : '✨ ไม่มีบั๊ก'}</span>`;
    const arts = S.artifacts.map((a) => `<span class="art">${T.artifacts[a][0]}<small>${T.artifacts[a][1]}</small></span>`).join('');
    const next = S.level + 1 < R.LEVELS.length;
    const buttons = [{ label: '🔁 เล่นใหม่', cls: won ? 'ghost' : 'go', go: () => openBrief(S.level) }];
    if (won && next) buttons.unshift({ label: '▶ ด่านต่อไป', cls: 'go', go: () => { show('map'); openBrief(S.level + 1); } });
    buttons.push({ label: '🗺️', cls: 'ghost', go: () => show('map') });
    modal(`
      <div class="res ${won ? 'win' : 'lose'}">
        <div class="stars">${'★'.repeat(r.stars)}<i>${'★'.repeat(3 - r.stars)}</i></div>
        <h2>${head}</h2>
        <div class="b-stats"><span>❤️ ${r.trust}/${lv.minTrust}</span>${found}<span>💰 ${S.budget}k</span><span>📦 ${S.done}/${S.scope}</span><span>⏱ ${Math.min(S.week, S.weeks)}/${S.weeks}</span></div>
        <div class="lesson">${won ? `💡 ${tx.win}` : lessonFor(S).map((x) => `<div>${x}</div>`).join('')}</div>
        ${recap ? `<div class="side-h">🧭 เรื่องไม่คาดฝัน & วิธีรับมือของเรา</div><div class="recap">${recap}</div>` : ''}
        <div class="side-h">📁 เอกสารที่สร้าง (Work Products)</div>
        <div class="artifacts">${arts || '<span class="muted">—</span>'}</div>
      </div>`, buttons);
  }

  // ---------- Wiring ----------
  $('endweek').addEventListener('click', () => act('end-week'));
  $('back').addEventListener('click', () => show('map'));
  document.addEventListener('keydown', (e) => {
    if (!$('modal').hidden || $('play').hidden) return;
    if (e.key === 'Enter' && document.activeElement === document.body) act('end-week');
  });
  show('map');
  if (params.has('level')) openBrief(Math.max(0, Math.min(R.LEVELS.length - 1, Number(params.get('level')) - 1)));
})();
