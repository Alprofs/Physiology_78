/* Physiology 7 & 8 — terms table, term questions, lecture part by part */

let currentLang = 'en';
let currentLecId = null;
const termState = {}; // lecId -> { order, pos, answered, wrong, score, finished }
const AR_FONT = "'Almarai', 'Poppins', sans-serif";

const STR = {
  en: {
    pill: 'Physiology — quiz prep',
    brand: 'Physiology 7 & 8',
    sub: 'Terms first, then questions on the terms, then the lecture part by part',
    terms: 'terms',
    parts: 'parts',
    stage1: '1 · Terms table',
    stage2: '2 · Term questions',
    stage3: '3 · Lecture part by part',
    termsTitle: 'Terms table',
    termsSub: 'The English term with its Arabic meaning. Search to find one fast.',
    thTerm: 'English term',
    thAr: 'Arabic meaning',
    search: 'Search a term…',
    shown: 'shown',
    tqTitle: 'Questions on the terms',
    tqSub: 'The term is in English, the choices are in Arabic.',
    next: 'Next',
    showScore: 'Show score',
    scoreTitle: 'Score',
    correctWord: 'Correct',
    wrongWord: 'Not quite',
    theAnswer: 'The right answer:',
    retryWrong: 'Retry the wrong ones',
    restart: 'Start again',
    partLabel: 'Part',
    qOnPart: 'Questions on this part',
    essayTitle: 'Written questions and model answers',
    essaySub: 'Extra: the written questions with their model answers.',
    model: 'Model answer',
    back: 'Back',
    choose: 'Choose a lecture'
  },
  ar: {
    pill: 'مراجعة الفيسيولوجي',
    brand: 'فيسيولوجي 7 و8',
    sub: 'المصطلحات الأول، بعدها أسئلة عليها، وبعد كده المحاضرة جزء جزء',
    terms: 'مصطلح',
    parts: 'جزء',
    stage1: '1 · جدول المصطلحات',
    stage2: '2 · أسئلة المصطلحات',
    stage3: '3 · المحاضرة جزء جزء',
    termsTitle: 'جدول المصطلحات',
    termsSub: 'المصطلح بالإنجليزي ومعناه بالعربي. ابحث لو عايز توصل لواحد بسرعة.',
    thTerm: 'المصطلح بالإنجليزي',
    thAr: 'المعنى بالعربي',
    search: 'ابحث عن مصطلح…',
    shown: 'ظاهر',
    tqTitle: 'أسئلة على المصطلحات',
    tqSub: 'المصطلح بالإنجليزي والاختيارات بالعربي.',
    next: 'التالي',
    showScore: 'النتيجة',
    scoreTitle: 'نتيجتك',
    correctWord: 'صح',
    wrongWord: 'مش صح',
    theAnswer: 'الإجابة الصح:',
    retryWrong: 'أعد الأسئلة الغلط',
    restart: 'من الأول',
    partLabel: 'جزء',
    qOnPart: 'أسئلة على الجزء ده',
    essayTitle: 'الأسئلة المقالية وإجاباتها',
    essaySub: 'زيادة: الأسئلة المقالية مع الإجابة النموذجية.',
    model: 'الإجابة النموذجية',
    back: 'رجوع',
    choose: 'اختار محاضرة'
  }
};

function t(k) { return STR[currentLang][k]; }
function el(id) { return document.getElementById(id); }

function formatText(str) {
  if (!str) return '';
  return String(str)
    .replace(/\*\*(.*?)\*\*/g, '<span class="hl-correct">$1</span>')
    .replace(/\*(.*?)\*/g, '<span class="hl-pink">$1</span>');
}

const COLORS = ['#1CB0F6', '#58CC02', '#FF9600', '#CE82FF', '#FF4B4B'];

/* ---------------------------------------------------------------- home */
function renderHome() {
  el('home-pill').textContent = t('pill');
  el('brand-title').textContent = t('brand');
  el('brand-sub').textContent = t('sub');
  const grid = el('home-grid');
  grid.innerHTML = '';
  allLectures.forEach(lec => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'duo-card duo-card-blue';
    card.innerHTML = `
      <div class="card-icon-bubble"><div class="svg-icon">
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v3H2V6a2 2 0 0 1 2-2zm-2 7h20v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7zm4 3v2h5v-2H6z"/></svg>
      </div></div>
      <div class="card-content">
        <h2>${lec.title[currentLang]}</h2>
        <p>${lec.terms.length} ${t('terms')} · ${lec.parts.length} ${t('parts')}</p>
      </div>
      <span class="card-arrow"><svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg></span>`;
    card.addEventListener('click', () => openLecture(lec.id));
    grid.appendChild(card);
  });
}

/* ------------------------------------------------------------- lecture */
function openLecture(id) {
  currentLecId = id;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  el('lecture-screen').classList.add('active');
  el('lecture-body').scrollTop = 0;
  renderLecture();
}

function goHome() {
  currentLecId = null;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  el('home-screen').classList.add('active');
  renderHome();
}

function renderLecture() {
  const lec = allLectures.find(l => l.id === currentLecId);
  if (!lec) return;
  el('lec-title').textContent = lec.title[currentLang];

  const nav = el('stage-nav');
  nav.innerHTML = `
    <button type="button" class="stage-chip" data-goto="stage-terms">${t('stage1')}</button>
    <button type="button" class="stage-chip" data-goto="stage-tq">${t('stage2')}</button>
    <button type="button" class="stage-chip" data-goto="stage-parts">${t('stage3')}</button>`;
  nav.querySelectorAll('.stage-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = el(btn.dataset.goto);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const body = el('lecture-body');
  body.innerHTML = '';
  body.appendChild(termsBlock(lec));
  body.appendChild(termQuizBlock(lec));
  body.appendChild(partsBlock(lec));
  renderTermQuiz(lec);
}

/* ---------------------------------------------------- stage 1: the table */
function termsBlock(lec) {
  const wrap = document.createElement('section');
  wrap.id = 'stage-terms';
  wrap.className = 'block';
  const rows = lec.terms.map((tm, i) => `
    <tr data-row="${i}" data-find="${(tm.en + ' ' + tm.ar).toLowerCase().replace(/"/g, '')}">
      <td class="td-en">${tm.en}</td>
      <td class="td-ar">${tm.ar}</td>
    </tr>`).join('');
  wrap.innerHTML = `
    <div class="block-head"><span class="block-num">1</span><h3>${t('termsTitle')}</h3></div>
    <p class="block-sub">${t('termsSub')}</p>
    <input type="search" class="term-search" id="term-search" placeholder="${t('search')}" autocomplete="off">
    <div class="terms-scroll">
      <table class="terms-table">
        <thead><tr><th>${t('thTerm')}</th><th>${t('thAr')}</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="terms-count"><span id="terms-shown">${lec.terms.length}</span> / ${lec.terms.length} ${t('shown')}</div>`;
  setTimeout(() => {
    const input = el('term-search');
    if (!input) return;
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      let n = 0;
      wrap.querySelectorAll('tbody tr').forEach(tr => {
        const hit = !q || tr.dataset.find.includes(q);
        tr.style.display = hit ? '' : 'none';
        if (hit) n++;
      });
      el('terms-shown').textContent = n;
    });
  }, 0);
  return wrap;
}

/* ------------------------------------------- stage 2: questions on terms */
function termQuizBlock(lec) {
  const wrap = document.createElement('section');
  wrap.id = 'stage-tq';
  wrap.className = 'block';
  wrap.innerHTML = `
    <div class="block-head"><span class="block-num">2</span><h3>${t('tqTitle')}</h3></div>
    <p class="block-sub">${t('tqSub')}</p>
    <div id="tq-host"></div>`;
  return wrap;
}

function ensureTermState(lec) {
  if (!termState[lec.id]) {
    termState[lec.id] = {
      order: lec.termQuiz.map((_, i) => i),
      pos: 0, answered: false, picked: -1, wrong: [], score: 0, finished: false
    };
  }
  return termState[lec.id];
}

function renderTermQuiz(lec) {
  const host = el('tq-host');
  if (!host) return;
  const st = ensureTermState(lec);

  if (st.finished) {
    const total = st.order.length;
    const pct = Math.round((st.score / Math.max(total, 1)) * 100);
    host.innerHTML = `
      <div class="tq-card tq-done">
        <div class="tq-done-emoji">${pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : '💪'}</div>
        <h4>${t('scoreTitle')}: ${st.score} / ${total}</h4>
        <p>${pct}%</p>
        <div class="tq-done-actions">
          ${st.wrong.length ? `<button type="button" class="duo-btn duo-btn-primary" data-act="tq-retry">${t('retryWrong')} (${st.wrong.length})</button>` : ''}
          <button type="button" class="duo-btn duo-btn-secondary" data-act="tq-restart">${t('restart')}</button>
        </div>
      </div>`;
    return;
  }

  const qi = st.order[st.pos];
  const item = lec.termQuiz[qi];
  const pct = Math.round((st.pos / st.order.length) * 100);
  const opts = item.opts.map((o, i) =>
    `<button type="button" class="option-btn" data-opt="${i}"><span class="opt-letter">${'ABCD'[i] || i + 1}</span><span class="opt-txt">${o}</span></button>`).join('');

  host.innerHTML = `
    <div class="tq-card">
      <div class="tq-top">
        <span class="tq-count">${st.pos + 1} / ${st.order.length}</span>
        <div class="progress-outer"><div class="progress-inner" style="width:${pct}%"><span class="progress-shine"></span></div></div>
      </div>
      <div class="question-text">${item.q[currentLang]}</div>
      <div class="options-grid">${opts}</div>
      <div class="pq-fb" id="tq-fb"></div>
      <div class="tq-foot">
        <button type="button" class="duo-btn duo-btn-primary" id="tq-next" disabled>
          ${st.pos === st.order.length - 1 ? t('showScore') : t('next')}
        </button>
      </div>
    </div>`;

  host.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (st.answered) return;
      st.answered = true;
      const pick = +btn.dataset.opt;
      st.picked = pick;
      const ok = pick === item.correct;
      if (ok) st.score++; else st.wrong.push(qi);
      host.querySelectorAll('.option-btn').forEach(b => {
        const i = +b.dataset.opt;
        b.disabled = true;
        if (i === item.correct) b.classList.add('correct');
        else if (i === pick) b.classList.add('wrong');
      });
      const fb = el('tq-fb');
      fb.classList.add('show', ok ? 'fb-ok' : 'fb-no');
      fb.innerHTML = `<div class="pq-fb-head">${ok ? '✓ ' + t('correctWord') : '✕ ' + t('wrongWord')}</div>
        ${ok ? '' : `<div class="pq-fb-line">${t('theAnswer')} <b>${item.opts[item.correct]}</b></div>`}`;
      el('tq-next').disabled = false;
    });
  });

  el('tq-next').addEventListener('click', () => {
    if (!st.answered) return;
    st.answered = false;
    st.picked = -1;
    if (st.pos === st.order.length - 1) { st.finished = true; if (st.score / st.order.length >= 0.9) celebrate(); }
    else st.pos++;
    renderTermQuiz(lec);
  });
}

function termQuizAction(lec, act) {
  const st = ensureTermState(lec);
  if (act === 'tq-retry') {
    const wrong = [...st.wrong];
    termState[lec.id] = { order: wrong, pos: 0, answered: false, picked: -1, wrong: [], score: 0, finished: false };
  } else {
    termState[lec.id] = null;
    ensureTermState(lec);
  }
  renderTermQuiz(lec);
}

/* -------------------------------------- stage 3: lecture part by part */
function branchHTML(b, color) {
  const lang = currentLang;
  if (b.type === 'info') {
    return `<div class="rev-info-box" style="border-inline-start:5px solid ${color}">
      <div class="rev-node-title" style="color:${color}">${b.nodeTitle[lang]}</div>
      <div class="rev-node-content">${formatText(b.content[lang])}</div></div>`;
  }
  if (b.type === 'image') {
    return `<div class="rev-info-box" style="border-inline-start:5px solid ${color}">
      <div class="rev-node-title" style="color:${color}">${b.nodeTitle[lang]}</div>
      <img class="rev-img" src="${b.src}" alt="${b.nodeTitle.en}" loading="lazy"></div>`;
  }
  if (b.type === 'flip' || b.type === 'reveal') {
    return `<div class="rev-flip-card" style="border-color:${color}" data-flip>
      <div class="rev-flip-header" style="color:${color}"><span>${b.nodeTitle[lang]}</span><span class="rev-flip-icon" style="background:${color}">▾</span></div>
      <div class="rev-flip-body">${formatText(b.content[lang])}</div></div>`;
  }
  if (b.type === 'compare') {
    return `<div class="rev-compare">
      <div class="rev-compare-col" style="background:#EBF8FF">
        <div class="rev-compare-head" style="color:#1899D6">${b.val1Title[lang]}</div>
        <div class="rev-compare-body">${formatText(b.val1[lang])}</div></div>
      <div class="rev-compare-col" style="background:#FFF0F0">
        <div class="rev-compare-head" style="color:#EA2B2B">${b.val2Title[lang]}</div>
        <div class="rev-compare-body">${formatText(b.val2[lang])}</div></div></div>`;
  }
  if (b.type === 'steps') {
    const steps = b.steps.map((s, i) => `<div class="rev-step">
      <div class="rev-step-num" style="background:${color}">${i + 1}</div>
      <div class="rev-step-text">${formatText(s[lang])}</div></div>`).join('');
    return `<div class="rev-info-box" style="border-inline-start:5px solid ${color}">
      <div class="rev-node-title" style="color:${color}">${b.nodeTitle[lang]}</div>
      <div class="rev-steps">${steps}</div></div>`;
  }
  if (b.type === 'tree') {
    const leafs = b.leafs.map(l => `<div class="rev-chip" style="color:${color};border-color:${color}">${formatText(l[lang])}</div>`).join('');
    return `<div class="rev-info-box" style="border-inline-start:5px solid ${color}">
      <div class="rev-node-title" style="color:${color}">${b.nodeTitle[lang]}</div>
      <div class="rev-chips">${leafs}</div></div>`;
  }
  return '';
}

function partsBlock(lec) {
  const wrap = document.createElement('section');
  wrap.id = 'stage-parts';
  wrap.className = 'block';
  const lang = currentLang;

  let html = `<div class="block-head"><span class="block-num">3</span><h3>${t('stage3').replace(/^3 · /, '')}</h3></div>`;

  lec.parts.forEach((part, pi) => {
    const color = COLORS[pi % COLORS.length];
    const content = part.branches.map(b => branchHTML(b, color)).join('');
    const qs = part.questions.map((q, qi) => {
      const opts = q.opts[lang].map((o, i) =>
        `<button type="button" class="option-btn" data-opt="${i}"><span class="opt-letter">${'ABCD'[i] || i + 1}</span><span class="opt-txt">${o}</span></button>`).join('');
      return `<div class="pq" data-correct="${q.correct}">
        <div class="pq-stem"><span class="pq-num">Q${qi + 1}</span> <span>${formatText(q.q[lang])}</span></div>
        <div class="options-grid">${opts}</div>
        <div class="pq-fb" data-hint="${(q.hint ? q.hint[lang] : '').replace(/"/g, '&quot;')}"></div>
      </div>`;
    }).join('');

    html += `<div class="part-card">
      <div class="part-head" style="background:${color}">
        <span class="part-num">${t('partLabel')} ${pi + 1}</span>
        <h4>${part.title[lang]}</h4>
      </div>
      <div class="part-body">${content}</div>
      <div class="part-qs">
        <div class="part-qs-title">${t('qOnPart')} · ${part.questions.length}</div>
        ${qs}
      </div>
    </div>`;
  });

  if (lec.essay && lec.essay.length) {
    const items = lec.essay.map((item, i) => `
      <div class="rev-flip-card essay-card" style="border-color:#1CB0F6" data-flip>
        <div class="rev-flip-header" style="color:#1899D6">
          <span><span class="essay-q-num">Q${i + 1}</span> ${formatText(item.q[lang])}</span>
          <span class="rev-flip-icon" style="background:#1CB0F6">▾</span>
        </div>
        <div class="rev-flip-body">${formatText(item.a[lang])}</div>
      </div>`).join('');
    html += `<div class="block-head essay-head"><h3>${t('essayTitle')}</h3></div>
      <p class="block-sub">${t('essaySub')}</p>${items}`;
  }

  wrap.innerHTML = html;
  return wrap;
}

/* ------------------------------------------------------------- events */
document.addEventListener('click', (e) => {
  const flip = e.target.closest('[data-flip]');
  if (flip && !e.target.closest('.option-btn')) { flip.classList.toggle('open'); return; }

  const actBtn = e.target.closest('[data-act]');
  if (actBtn) {
    const lec = allLectures.find(l => l.id === currentLecId);
    if (lec && actBtn.dataset.act.startsWith('tq-')) termQuizAction(lec, actBtn.dataset.act);
    return;
  }

  const opt = e.target.closest('.pq .option-btn');
  if (opt) {
    const pq = opt.closest('.pq');
    if (pq.dataset.done) return;
    pq.dataset.done = '1';
    const correct = +pq.dataset.correct;
    const pick = +opt.dataset.opt;
    const ok = pick === correct;
    pq.querySelectorAll('.option-btn').forEach(b => {
      const i = +b.dataset.opt;
      b.disabled = true;
      if (i === correct) b.classList.add('correct');
      else if (i === pick) b.classList.add('wrong');
    });
    const fb = pq.querySelector('.pq-fb');
    const hint = formatText(fb.dataset.hint || '');
    fb.classList.add('show', ok ? 'fb-ok' : 'fb-no');
    fb.innerHTML = `<div class="pq-fb-head">${ok ? '✓ ' + t('correctWord') : '✕ ' + t('wrongWord')}</div>
      ${hint ? `<div class="pq-fb-line">${hint}</div>` : ''}`;
  }
});

/* -------------------------------------------------------------- misc */
function celebrate() {
  if (typeof confetti === 'function') {
    confetti({ particleCount: 28, spread: 55, startVelocity: 32, origin: { y: 0.7 }, ticks: 90 });
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  const root = el('html-root');
  root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  root.lang = currentLang;
  el('lang-fab-label').textContent = currentLang === 'ar' ? 'EN' : 'AR';
  document.body.style.fontFamily = currentLang === 'ar' ? AR_FONT : '';
  if (currentLecId) renderLecture(); else renderHome();
}

el('back-btn').addEventListener('click', goHome);
el('lang-fab').addEventListener('click', toggleLanguage);
renderHome();
