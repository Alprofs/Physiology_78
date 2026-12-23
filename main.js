// ==========================================================================
// Physiology Master - Organic-style rework
// Two sections per unit: Revision & Solving (MCQ | Written Essay)
// ==========================================================================
let currentLang = 'en';
let currentLecData = null;
let currentEssayLec = null;
let essayView = 'essay';

let activeQuestionSet = [];
let currentRoundQuestions = [];
let currentIndex = 0;
let currentRound = 1;
let quizSource = [];

// Gated explanation path state
let currentPathLec = null;
let currentPartIndex = -1;
let gatedMode = false;
let gatedPart = -1;
let gatedQuizActive = false;

const uiStrings = {
    ar: {
        pill: "مراجعة الفيسيولوجي",
        subtitle: "مصطلحات وشرح وأسئلة، محاضرة بمحاضرة",
        revBtn: "الشرح",
        solveBtn: "الأسئلة",
        revTitle: "الشرح",
        termsBtn: "المصطلحات",
        termsTitle: "المصطلحات",
        searchPh: "ابحث عن مصطلح…",
        termsUnit: "مصطلح",
        partsUnit: "جزء",
        qUnit: "سؤال",
        termQBt: "أسئلة المصطلحات",
        partQBt: "أسئلة الأجزاء",
        essayQBt: "الأسئلة المقالية",
        sheetQBt: "أسئلة شيت الدكتورة",
        sheetMatchBt: "تطابق شيت الدكتورة",
        sheetAnswerKey: "الإجابة",
        essayBlockTitle: "إجابات الأسئلة المقالية",
        modelAnswer: "الإجابة النموذجية",
        tapReveal: "اضغط لإظهار الإجابة",
        keyFact: "معلومة مهمة",
        round: "الجولة",
        retesting: "إعادة الأخطاء",
        prev: "السابق",
        next: "التالي",
        finish: "إنهاء",
        finishRound: "إنهاء الجولة",
        mcqMode: "اختيار من متعدد",
        writtenMode: "مقالي",
        mcqBadge: "وضع MCQ",
        writtenBadge: "وضع المقالي",
        curtain: "اسحب الستارة لإظهار الإجابة",
        winTitle: "أحسنت! 🎉",
        winMsgPerfect: "كل الإجابات صح 100%! 🏆",
        winMsgWritten: "راجعت كل الأسئلة المقالية في الوحدة! 🏆",
        backToMenu: "القائمة الرئيسية",
        noQuestions: "لا توجد أسئلة متاحة لهذه الوحدة بعد.",
        pathTitle: "مسار الشرح",
        qUnitMany: "أسئلة",
        pathProgressPrefix: "خلصت",
        pathProgressMid: "من",
        startPartBtn: "ابدأ أسئلة الجزء",
        lockedHint: "خلص الجزء اللي قبله الأول",
        doneBadge: "خلصت",
        partLabelPrefix: "الجزء",
        partLabelMid: "من",
        reviewPart: "راجع الجزء",
        retryQuestions: "أعد الأسئلة",
        nextPart: "الجزء التالي",
        backToPath: "رجوع للمسار",
        passTitle: "تمام! الجزء خلص 🎉",
        passMsg: "كل الإجابات صح. الجزء اللي بعده اتفتح.",
        passMsgLast: "ده آخر جزء في المحاضرة. خلصت الشرح كله 🏆",
        failTitle: "لسه محتاج تراجع",
        failMsgPrefix: "غلطت في",
        failMsgMid: "من",
        failMsgSuffix: "راجع الجزء ده تاني، وبعدها أعد الأسئلة."
    },
    en: {
        pill: "Physiology Practice",
        subtitle: "Terms, explanation and questions, lecture by lecture",
        revBtn: "Explanation",
        solveBtn: "Questions",
        revTitle: "Explanation",
        termsBtn: "Terms",
        termsTitle: "Terms",
        searchPh: "Search a term…",
        termsUnit: "terms",
        partsUnit: "parts",
        qUnit: "questions",
        termQBt: "Term questions",
        partQBt: "Part questions",
        essayQBt: "Written questions",
        sheetQBt: "Sheet questions",
        sheetMatchBt: "Sheet matching",
        sheetAnswerKey: "Answers",
        essayBlockTitle: "Written Essay - Model Answers",
        modelAnswer: "Model Answer",
        tapReveal: "Tap to reveal",
        keyFact: "Key Fact",
        round: "Round",
        retesting: "Retesting",
        prev: "Prev",
        next: "Next",
        finish: "Finish",
        finishRound: "Finish Round",
        mcqMode: "MCQ",
        writtenMode: "Written Essay",
        mcqBadge: "MCQ Mode",
        writtenBadge: "Written Mode",
        curtain: "Tap to Pull Curtain & Reveal Answer",
        winTitle: "Practice Mastered! 🎉",
        winMsgPerfect: "All questions completed with 100% accuracy! 🏆",
        winMsgWritten: "You've reviewed all written questions in this unit! 🏆",
        backToMenu: "Back to Menu",
        noQuestions: "No questions available for this unit yet.",
        pathTitle: "Explanation path",
        qUnitMany: "questions",
        pathProgressPrefix: "Cleared",
        pathProgressMid: "of",
        startPartBtn: "Start this part's questions",
        lockedHint: "Locked until the part before is cleared",
        doneBadge: "Cleared",
        partLabelPrefix: "Part",
        partLabelMid: "of",
        reviewPart: "Review the part",
        retryQuestions: "Retry the questions",
        nextPart: "Next part",
        backToPath: "Back to the path",
        passTitle: "Part cleared! 🎉",
        passMsg: "Every answer was right. The next part is unlocked.",
        passMsgLast: "That was the last part. You finished the whole explanation 🏆",
        failTitle: "Another pass needed",
        failMsgPrefix: "You missed",
        failMsgMid: "of",
        failMsgSuffix: "Go over this part again, then retry the questions."
    }
};

const AR_FONT = "'Almarai', 'Poppins', sans-serif";

function formatText(str) {
    if (!str) return '';
    return str
        .replace(/\*\*(.*?)\*\*/g, '<span class="hl-correct">$1</span>')
        .replace(/\*(.*?)\*/g, '<span class="hl-pink">$1</span>');
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ==========================================================================
// Language
// ==========================================================================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    const root = document.getElementById('html-root');
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    root.lang = currentLang;
    document.getElementById('lang-fab-label').innerText = currentLang === 'ar' ? 'EN' : 'AR';
    document.body.style.fontFamily = currentLang === 'ar' ? AR_FONT : '';

    const activeScreen = document.querySelector('.screen.active');
    const activeId = activeScreen ? activeScreen.id : 'home-screen';
    if (activeId === 'menu-screen') {
        renderMenu();
    } else if (activeId === 'terms-screen') {
        renderTerms();
    } else if (activeId === 'qmenu-screen') {
        renderQuestionsMenu();
    } else if (activeId === 'essay-screen') {
        if (essayView === 'sheetMatch') { renderSheetMatch(); } else { renderEssay(); }
    } else if (activeId === 'revision-screen') {
        renderRevision();
    } else if (activeId === 'part-screen') {
        renderPart();
    } else if (activeId === 'quiz-screen') {
        updateSolvingUI();
        loadQuestion();
    } else {
        renderHome();
    }
}

// ==========================================================================
// Navigation
// ==========================================================================
function navigateToScreen(screenId, pushHistory = true) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    if (pushHistory) {
        history.pushState({ screen: screenId }, '', `#${screenId}`);
    }
}

window.addEventListener('popstate', (event) => {
    const screen = event.state && event.state.screen;
    if (screen === 'revision-screen' && currentPathLec) {
        navigateToScreen('revision-screen', false);
        renderRevision();
    } else if (screen === 'part-screen' && currentPathLec) {
        navigateToScreen('part-screen', false);
        renderPart();
    } else if (screen === 'quiz-screen' && currentLecData) {
        navigateToScreen('quiz-screen', false);
    } else if (screen === 'terms-screen' && currentLecData) {
        navigateToScreen('terms-screen', false);
        renderTerms();
    } else if (screen === 'qmenu-screen' && currentLecData) {
        navigateToScreen('qmenu-screen', false);
        renderQuestionsMenu();
    } else if (screen === 'essay-screen' && currentLecData) {
        navigateToScreen('essay-screen', false);
        renderEssay();
    } else if (screen === 'menu-screen' && currentLecData) {
        navigateToScreen('menu-screen', false);
        renderMenu();
    } else {
        goHome(false);
    }
});

function goHome(pushHistory = true) {
    currentRoundQuestions = [];
    navigateToScreen('home-screen', pushHistory);
    const winOverlay = document.getElementById('win-overlay');
    if (winOverlay) winOverlay.style.display = 'none';
    renderHome();
}

function closeWinOverlay() {
    const winOverlay = document.getElementById('win-overlay');
    if (winOverlay) winOverlay.style.display = 'none';
    goHome();
}

// ==========================================================================
// Home: one card per lecture -> a menu with three modes
// ==========================================================================
const TERMS_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:30px;height:30px;display:block;margin:auto"><path d="M4 5h7M4 12h7M4 19h7"/><path d="M17 3l4 4-4 4"/><path d="M21 7H14"/><path d="M17 11v10"/></svg>';
const REV_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:30px;height:30px;display:block;margin:auto"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
const SOLVE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:30px;height:30px;display:block;margin:auto"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';
const CARD_COLORS = ['duo-card-blue', 'duo-card-green', 'duo-card-orange', 'duo-card-purple'];

function renderHome() {
    const S = uiStrings[currentLang];
    const grid = document.getElementById('home-grid');
    document.getElementById('home-pill').innerText = S.pill;
    document.getElementById('home-subtitle').innerText = S.subtitle;
    grid.innerHTML = '';

    allLectures.forEach((lec, i) => {
        grid.appendChild(createModeCard(
            lec.title[currentLang],
            `${lec.terms.length} ${S.termsUnit} · ${lec.revision.length} ${S.partsUnit} · ${lec.quiz.length + (lec.sheetQuiz ? lec.sheetQuiz.length : 0)} ${S.qUnitMany}`,
            REV_ICON,
            CARD_COLORS[i % CARD_COLORS.length],
            `openMenu('${lec.id}')`
        ));
    });
}

function createModeCard(title, subtitle, iconSvg, colorClass, onclickCode) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `duo-card ${colorClass}`;
    btn.setAttribute('onclick', onclickCode);
    btn.innerHTML = `
        <div class="card-icon-bubble"><div class="svg-icon">${iconSvg}</div></div>
        <div class="card-content"><h2>${title}</h2><p>${subtitle}</p></div>
        <span class="card-arrow"><svg viewBox="0 0 24 24" class="svg-arrow"><path fill="currentColor" d="M8.59 16.59L13.17 12L8.59 7.41L10 6l6 6l-6 6l-1.41-1.41z"/></svg></span>`;
    return btn;
}

// ==========================================================================
// Lecture menu: three separate modes
// ==========================================================================
function openMenu(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    navigateToScreen('menu-screen', pushHistory);
    renderMenu();
}

function backToMenu(pushHistory = true) {
    if (!currentLecData) { goHome(pushHistory); return; }
    navigateToScreen('menu-screen', pushHistory);
    renderMenu();
}

function renderMenu() {
    if (!currentLecData) return;
    const S = uiStrings[currentLang];
    document.getElementById('menu-title').innerText = currentLecData.title[currentLang];
    const grid = document.getElementById('menu-grid');
    grid.innerHTML = '';
    grid.appendChild(createModeCard(S.termsBtn, `${currentLecData.terms.length} ${S.termsUnit}`, TERMS_ICON, 'duo-card-blue', `openTerms('${currentLecData.id}')`));
    const pathState = loadPath(currentLecData.id);
    const revSub = pathState.passed.length
        ? `${S.pathProgressPrefix} ${pathState.passed.length} ${S.pathProgressMid} ${currentLecData.revision.length}`
        : `${currentLecData.revision.length} ${S.partsUnit}`;
    grid.appendChild(createModeCard(S.revBtn, revSub, REV_ICON, 'duo-card-green', `openRevision('${currentLecData.id}')`));
    const totalQs = currentLecData.quiz.length + (currentLecData.sheetQuiz ? currentLecData.sheetQuiz.length : 0);
    grid.appendChild(createModeCard(S.solveBtn, `${totalQs} ${S.qUnitMany}`, SOLVE_ICON, 'duo-card-orange', `openQuestionsMenu('${currentLecData.id}')`));
}

// ==========================================================================
// Terms screen: the table, on its own
// ==========================================================================
function openTerms(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    navigateToScreen('terms-screen', pushHistory);
    renderTerms();
}

function renderTerms() {
    if (!currentLecData) return;
    const S = uiStrings[currentLang];
    document.getElementById('terms-title').innerText = `${S.termsTitle} - ${currentLecData.title[currentLang]}`;
    document.getElementById('terms-head-en').innerText = currentLang === 'ar' ? 'المصطلح بالإنجليزي' : 'English term';
    document.getElementById('terms-head-ar').innerText = currentLang === 'ar' ? 'المعنى بالعربي' : 'Arabic meaning';
    const search = document.getElementById('terms-search');
    search.placeholder = S.searchPh;
    search.value = '';
    document.getElementById('terms-body').innerHTML = currentLecData.terms
        .map(t => `<tr><td class="term-en">${t.en}</td><td class="term-ar">${t.ar}</td></tr>`)
        .join('');
    document.getElementById('terms-count').innerText = `${currentLecData.terms.length} ${S.termsUnit}`;
}

function filterTerms() {
    const q = document.getElementById('terms-search').value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('#terms-body tr').forEach(tr => {
        const hit = !q || tr.innerText.toLowerCase().indexOf(q) !== -1;
        tr.style.display = hit ? '' : 'none';
        if (hit) shown++;
    });
    const S = uiStrings[currentLang];
    document.getElementById('terms-count').innerText = `${shown} / ${currentLecData.terms.length} ${S.termsUnit}`;
}

// ==========================================================================
// Revision screen (mind-map cards + essay model answers at the bottom)
// ==========================================================================
function openRevision(lecId, pushHistory = true) {
    currentPathLec = allLectures.find(l => l.id === lecId);
    if (!currentPathLec) return;
    currentEssayLec = currentPathLec;
    navigateToScreen('revision-screen', pushHistory);
    renderRevision();
}

// Renders the branches of one part (info / image / flip / compare / steps / tree)
function partBranchesHTML(node, primaryColor) {
    let branchesHTML = '';

    node.branches.forEach((b) => {
            if (b.type === 'info') {
                branchesHTML += `
                    <div class="rev-info-box" style="border-inline-start: 5px solid ${primaryColor};">
                        <div class="rev-node-title" style="color: ${primaryColor};">${b.nodeTitle[currentLang]}</div>
                        <div class="rev-node-content">${formatText(b.content[currentLang])}</div>
                    </div>`;
            } else if (b.type === 'image') {
                branchesHTML += `
                    <div class="rev-info-box" style="border-inline-start: 5px solid ${primaryColor};">
                        <div class="rev-node-title" style="color: ${primaryColor};">${b.nodeTitle[currentLang]}</div>
                        <img class="rev-img" src="${b.src}" alt="${b.nodeTitle['en']}" loading="lazy">
                    </div>`;
            } else if (b.type === 'flip' || b.type === 'reveal') {
                branchesHTML += `
                    <div class="rev-flip-card" style="border-color: ${primaryColor};" onclick="this.classList.toggle('open')">
                        <div class="rev-flip-header" style="color: ${primaryColor};">
                            <span>${b.nodeTitle[currentLang]}</span>
                            <span class="rev-flip-icon" style="background: ${primaryColor};">▾</span>
                        </div>
                        <div class="rev-flip-body">${formatText(b.content[currentLang])}</div>
                    </div>`;
            } else if (b.type === 'compare') {
                branchesHTML += `
                    <div class="rev-compare">
                        <div class="rev-compare-col" style="background: #EBF8FF;">
                            <div class="rev-compare-head" style="color: #1899D6;">${b.val1Title[currentLang]}</div>
                            <div class="rev-compare-body">${formatText(b.val1[currentLang])}</div>
                        </div>
                        <div class="rev-compare-col" style="background: #FFF0F0;">
                            <div class="rev-compare-head" style="color: #EA2B2B;">${b.val2Title[currentLang]}</div>
                            <div class="rev-compare-body">${formatText(b.val2[currentLang])}</div>
                        </div>
                    </div>`;
            } else if (b.type === 'steps') {
                let stepsHTML = b.steps.map((step, idx) => `
                    <div class="rev-step">
                        <div class="rev-step-num" style="background: ${primaryColor};">${idx + 1}</div>
                        <div class="rev-step-text">${formatText(step[currentLang])}</div>
                    </div>`).join('');
                branchesHTML += `
                    <div class="rev-info-box" style="border-inline-start: 5px solid ${primaryColor};">
                        <div class="rev-node-title" style="color: ${primaryColor};">${b.nodeTitle[currentLang]}</div>
                        <div class="rev-steps">${stepsHTML}</div>
                    </div>`;
            } else if (b.type === 'tree') {
                let leafsHTML = b.leafs.map(leaf => `
                    <div class="rev-chip" style="color: ${primaryColor}; border-color: ${primaryColor};">${formatText(leaf[currentLang])}</div>`).join('');
                branchesHTML += `
                    <div class="rev-info-box" style="border-inline-start: 5px solid ${primaryColor};">
                        <div class="rev-node-title" style="color: ${primaryColor};">${b.nodeTitle[currentLang]}</div>
                        <div class="rev-chips">${leafsHTML}</div>
                    </div>`;
            }
        });

    return branchesHTML;
}

// ---- Gated path: storage + helpers ----
function pathKey(lecId) { return 'phys78_path_' + lecId; }

function loadPath(lecId) {
    try {
        const raw = localStorage.getItem(pathKey(lecId));
        if (raw) {
            const obj = JSON.parse(raw);
            if (obj && Array.isArray(obj.passed)) return obj;
        }
    } catch (e) { }
    return { passed: [] };
}

function savePath(lecId, state) {
    try { localStorage.setItem(pathKey(lecId), JSON.stringify(state)); } catch (e) { }
}

function pathUnlockedCount(lec, state) {
    let n = 0;
    while (n < lec.revision.length && state.passed.indexOf(n) !== -1) n++;
    return Math.min(lec.revision.length, n + 1);
}

function partQuestions(lec, idx) {
    return lec.quiz.filter(q => q.part === idx);
}

// The Explanation screen is now the path: one card per part, locked until earned
function renderRevision() {
    const lec = currentPathLec;
    if (!lec) return;
    const S = uiStrings[currentLang];
    document.getElementById('rev-title').innerText = `${S.pathTitle} - ${lec.title[currentLang]}`;
    const board = document.getElementById('revision-board');
    const state = loadPath(lec.id);
    const total = lec.revision.length;
    const done = state.passed.length;
    const unlocked = pathUnlockedCount(lec, state);
    const pct = total ? Math.round((done / total) * 100) : 0;

    let html = `
        <div class="path-progress-card">
            <div class="path-progress-top">
                <span>${S.pathProgressPrefix} ${done} ${S.pathProgressMid} ${total}</span>
                <span class="path-progress-pct">${pct}%</span>
            </div>
            <div class="path-bar-outer"><div class="path-bar-inner" style="width: ${pct}%"></div></div>
        </div>`;

    lec.revision.forEach((node, idx) => {
        const qn = partQuestions(lec, idx).length;
        const isDone = state.passed.indexOf(idx) !== -1;
        const isOpen = idx < unlocked;
        const color = isDone ? '#58CC02' : (isOpen ? '#1CB0F6' : '#CFCFCF');
        const cls = isDone ? 'path-card done' : (isOpen ? 'path-card open' : 'path-card locked');
        const icon = isDone ? '\u2713' : (isOpen ? '\u25B6' : '\uD83D\uDD12');
        const sub = isDone ? `${S.doneBadge} \u00b7 ${qn} ${S.qUnitMany}`
            : (isOpen ? `${qn} ${S.qUnitMany}` : S.lockedHint);
        html += `
            <button type="button" class="${cls}" style="--pc: ${color};" ${isOpen ? `onclick="openPart(${idx})"` : 'disabled'}>
                <span class="path-num" style="background: ${color};">${icon}</span>
                <span class="path-text">
                    <span class="path-title">${node.title[currentLang]}</span>
                    <span class="path-sub">${S.partLabelPrefix} ${idx + 1} \u00b7 ${sub}</span>
                </span>
                ${isOpen ? '<span class="path-arrow">\u203a</span>' : ''}
            </button>`;
    });

    board.innerHTML = html;
    const openCard = board.querySelector('.path-card.open');
    if (openCard) openCard.scrollIntoView({ block: 'nearest' });
}

function openPart(idx, pushHistory = true) {
    const lec = currentPathLec;
    if (!lec) return;
    const state = loadPath(lec.id);
    if (idx >= pathUnlockedCount(lec, state)) return;
    currentPartIndex = idx;
    navigateToScreen('part-screen', pushHistory);
    renderPart();
}

function renderPart() {
    const lec = currentPathLec;
    if (!lec || currentPartIndex < 0) return;
    const S = uiStrings[currentLang];
    const node = lec.revision[currentPartIndex];
    const colors = ['#1CB0F6', '#58CC02', '#FF9600', '#CE82FF', '#FF4B4B'];
    const color = colors[currentPartIndex % colors.length];
    document.getElementById('part-title').innerText = `${S.partLabelPrefix} ${currentPartIndex + 1} ${S.partLabelMid} ${lec.revision.length}`;
    document.getElementById('part-board').innerHTML = `
        <div class="rev-section-card" style="border-color: ${color}; box-shadow: 0 4px 0 ${color};">
            <div class="rev-section-title" style="background: ${color};">${node.title[currentLang]}</div>
            <div class="rev-section-body">${partBranchesHTML(node, color)}</div>
        </div>`;
    const qn = partQuestions(lec, currentPartIndex).length;
    document.getElementById('part-start-btn').innerText = `${S.startPartBtn} (${qn} ${S.qUnitMany})`;
}

function startPartQuizGated() {
    const lec = currentPathLec;
    if (!lec) return;
    const qs = partQuestions(lec, currentPartIndex);
    if (!qs.length) { alert(uiStrings[currentLang].noQuestions); return; }
    gatedPart = currentPartIndex;
    gatedQuizActive = true;
    runQuiz(qs, true, true);
}

// ==========================================================================
// Questions screen: three groups, each with its own flow
// ==========================================================================
function openQuestionsMenu(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    navigateToScreen('qmenu-screen', pushHistory);
    renderQuestionsMenu();
}

function renderQuestionsMenu() {
    if (!currentLecData) return;
    const S = uiStrings[currentLang];
    document.getElementById('qmenu-title').innerText = `${S.solveBtn} - ${currentLecData.title[currentLang]}`;
    const grid = document.getElementById('qmenu-grid');
    grid.innerHTML = '';
    grid.appendChild(createModeCard(S.termQBt, `${currentLecData.termQuiz.length} ${S.qUnitMany}`, TERMS_ICON, 'duo-card-blue', `startTermQuiz('${currentLecData.id}')`));
    grid.appendChild(createModeCard(S.partQBt, `${currentLecData.quiz.length} ${S.qUnitMany}`, SOLVE_ICON, 'duo-card-green', `startPartQuiz('${currentLecData.id}')`));
    grid.appendChild(createModeCard(S.essayQBt, `${currentLecData.essay.length} ${S.qUnitMany}`, REV_ICON, 'duo-card-purple', `openEssay('${currentLecData.id}')`));
    if (currentLecData.sheetQuiz && currentLecData.sheetQuiz.length) {
        grid.appendChild(createModeCard(S.sheetQBt, `${currentLecData.sheetQuiz.length} ${S.qUnitMany}`, SOLVE_ICON, 'duo-card-orange', `startSheetQuiz('${currentLecData.id}')`));
    }
    if (currentLecData.sheetMatch && currentLecData.sheetMatch.length) {
        grid.appendChild(createModeCard(S.sheetMatchBt, `${currentLecData.sheetMatch.length} ${S.qUnitMany}`, REV_ICON, 'duo-card-blue', `openSheetMatch('${currentLecData.id}')`));
    }
}

function startSheetQuiz(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData || !currentLecData.sheetQuiz) return;
    runQuiz(currentLecData.sheetQuiz, pushHistory);
}

function openSheetMatch(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData || !currentLecData.sheetMatch) return;
    essayView = 'sheetMatch';
    navigateToScreen('essay-screen', pushHistory);
    renderSheetMatch();
}

function renderSheetMatch() {
    if (!currentLecData) return;
    const S = uiStrings[currentLang];
    document.getElementById('essay-title').innerText = `${S.sheetMatchBt} - ${currentLecData.title[currentLang]}`;
    const board = document.getElementById('essay-board');
    board.innerHTML = '';
    const palette = ['#1CB0F6', '#58CC02', '#FF9600', '#CE82FF'];
    currentLecData.sheetMatch.forEach((g, index) => {
        const c = palette[index % palette.length];
        const card = document.createElement('div');
        card.className = 'rev-section-card';
        card.style.borderColor = c;
        card.style.boxShadow = `0 4px 0 ${c}`;
        const colA = g.colA[currentLang].map((t, i) => `<li><b>${i + 1}.</b> ${formatText(t)}</li>`).join('');
        const colB = g.colB[currentLang].map((t, i) => `<li><b>${String.fromCharCode(65 + i)}.</b> ${formatText(t)}</li>`).join('');
        card.innerHTML = `
            <div class="rev-section-title" style="background: ${c};">${formatText(g.title[currentLang])}</div>
            <div class="rev-section-body">
                <div class="match-columns">
                    <ul class="match-list">${colA}</ul>
                    <ul class="match-list">${colB}</ul>
                </div>
                <div class="rev-flip-card" style="border-color: ${c};" onclick="this.classList.toggle('open')">
                    <div class="rev-flip-header" style="color: ${c};">
                        <span class="rev-eye-label"><svg viewBox="0 0 24 24" class="rev-eye" aria-hidden="true"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5s5 2.24 5 5s-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3s3-1.34 3-3s-1.34-3-3-3z"/></svg>${S.sheetAnswerKey}</span>
                        <span class="rev-flip-icon" style="background: ${c};">▾</span>
                    </div>
                    <div class="rev-flip-body">${g.answer}</div>
                </div>
            </div>`;
        board.appendChild(card);
    });
}

function startTermQuiz(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    runQuiz(currentLecData.termQuiz, pushHistory);
}

function startPartQuiz(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    runQuiz(currentLecData.quiz, pushHistory);
}

function runQuiz(questions, pushHistory = true, gated = false) {
    if (!questions || questions.length === 0) {
        alert(uiStrings[currentLang].noQuestions);
        return;
    }
    gatedMode = gated;
    quizSource = questions;
    currentRound = 1;
    activeQuestionSet = shuffleArray(quizSource);
    prepareRound(activeQuestionSet);
    navigateToScreen('quiz-screen', pushHistory);
    updateSolvingUI();
    loadQuestion();
}

function openEssay(lecId, pushHistory = true) {
    currentLecData = allLectures.find(l => l.id === lecId);
    if (!currentLecData) return;
    essayView = 'essay';
    navigateToScreen('essay-screen', pushHistory);
    renderEssay();
}

function renderEssay() {
    if (!currentLecData) return;
    const S = uiStrings[currentLang];
    document.getElementById('essay-title').innerText = `${S.essayQBt} - ${currentLecData.title[currentLang]}`;
    const board = document.getElementById('essay-board');
    board.innerHTML = '';
    currentLecData.essay.forEach((item, index) => {
        const color = CARD_COLORS[index % CARD_COLORS.length].replace('duo-card-', '');
        const palette = { blue: '#1CB0F6', green: '#58CC02', orange: '#FF9600', purple: '#CE82FF' };
        const c = palette[color] || '#1CB0F6';
        const card = document.createElement('div');
        card.className = 'rev-section-card';
        card.style.borderColor = c;
        card.style.boxShadow = `0 4px 0 ${c}`;
        card.innerHTML = `
            <div class="rev-section-title" style="background: ${c};"><span class="essay-q-num">Q${index + 1}</span> ${formatText(item.q[currentLang])}</div>
            <div class="rev-section-body">
                <div class="rev-flip-card" style="border-color: ${c};" onclick="this.classList.toggle('open')">
                    <div class="rev-flip-header" style="color: ${c};">
                        <span class="rev-eye-label"><svg viewBox="0 0 24 24" class="rev-eye" aria-hidden="true"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5s5 2.24 5 5s-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3s3-1.34 3-3s-1.34-3-3-3z"/></svg>${S.modelAnswer}</span>
                        <span class="rev-flip-icon" style="background: ${c};">▾</span>
                    </div>
                    <div class="rev-flip-body">${formatText(item.a[currentLang])}</div>
                </div>
            </div>`;
        board.appendChild(card);
    });
}

// ==========================================================================
// Solving screen: MCQ | Written Essay
// ==========================================================================
function startSolving(lecId, pushHistory = true) {
    openQuestionsMenu(lecId, pushHistory);
}

function startMcqRound() {
    runQuiz(currentLecData.quiz);
}

function updateSolvingUI() {
    const S = uiStrings[currentLang];
    document.getElementById('round-info').innerText = gatedMode
        ? `${S.partLabelPrefix} ${gatedPart + 1} ${S.partLabelMid} ${currentPathLec ? currentPathLec.revision.length : ''}`
        : `${S.round} ${currentRound}`;
    document.getElementById('prev-label').innerText = S.prev;
    document.getElementById('hint-title').innerText = S.keyFact;
}

function prepareRound(questionsArray) {
    currentRoundQuestions = questionsArray.map(q => {
        let clonedQ = JSON.parse(JSON.stringify(q));
        const numOptions = clonedQ.opts && clonedQ.opts.en ? clonedQ.opts.en.length : 0;
        const baseIndices = Array.from({ length: numOptions }, (_, i) => i);
        clonedQ.shuffledIndices = shuffleArray(baseIndices);
        clonedQ.userAnswerIndex = null;
        return clonedQ;
    });
    currentIndex = 0;
}

function loadQuestion() {
    if (!currentRoundQuestions || currentRoundQuestions.length === 0) return;

    const qData = currentRoundQuestions[currentIndex];
    const total = currentRoundQuestions.length;
    const S = uiStrings[currentLang];

    document.getElementById('counter').innerText = `${currentIndex + 1} / ${total}`;
    const barEl = document.getElementById('bar');
    setTimeout(() => { barEl.style.width = `${((currentIndex + 1) / total) * 100}%`; }, 40);

    document.getElementById('q-txt').innerHTML = formatText(qData.q[currentLang]);

    const optBox = document.getElementById('opt-box');
    const hintBox = document.getElementById('hint-box');
    const hintContent = document.getElementById('hint-content');

    optBox.style.display = 'grid';
    optBox.innerHTML = '';

    qData.shuffledIndices.forEach(originalIdx => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.innerHTML = formatText(qData.opts[currentLang][originalIdx]);

        if (qData.userAnswerIndex === null) {
            btn.onclick = () => selectOption(btn, originalIdx, qData);
        } else {
            btn.disabled = true;
            if (originalIdx === qData.correct) {
                btn.classList.add('correct');
            } else if (originalIdx === qData.userAnswerIndex) {
                btn.classList.add('wrong');
            }
        }
        optBox.appendChild(btn);
    });

    const hintData = qData.hint || qData.explanation;
    if (qData.userAnswerIndex !== null && hintData) {
        const hintContentData = typeof hintData === 'object' ? hintData[currentLang] : hintData;
        hintContent.innerHTML = formatText(hintContentData);
        hintBox.style.display = 'block';
    } else {
        hintBox.style.display = 'none';
    }

    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const nextLabel = document.getElementById('next-label');

    prevBtn.disabled = (currentIndex === 0);
    nextBtn.disabled = (qData.userAnswerIndex === null);
    nextLabel.innerText = (currentIndex === total - 1 && qData.userAnswerIndex !== null) ? S.finishRound : S.next;
}

function selectOption(selectedBtn, originalIdx, qData) {
    qData.userAnswerIndex = originalIdx;
    loadQuestion();
}

function goPrev() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
}

function goNext() {
    if (currentIndex < currentRoundQuestions.length - 1) {
        currentIndex++;
        loadQuestion();
    } else {
        evaluateRoundEnd();
    }
}

function evaluateRoundEnd() {
    if (gatedMode) { evaluateGatedEnd(); return; }

    const S = uiStrings[currentLang];
    let failedQuestions = currentRoundQuestions.filter(q => q.userAnswerIndex !== null && q.userAnswerIndex !== q.correct);

    if (failedQuestions.length > 0) {
        currentRound++;
        prepareRound(JSON.parse(JSON.stringify(failedQuestions)));
        document.getElementById('round-info').innerText = `${S.round} ${currentRound} (${S.retesting} ${failedQuestions.length})`;
        loadQuestion();
    } else {
        showWin(S.winTitle, S.winMsgPerfect, [
            { label: S.backToMenu, primary: true, fn: 'closeWinOverlay()' }
        ], true);
    }
}

function showWin(title, msg, buttons, withConfetti) {
    document.getElementById('win-title').innerText = title;
    document.getElementById('win-msg').innerText = msg;
    const actions = document.getElementById('win-actions');
    actions.innerHTML = '';
    (buttons || []).forEach(b => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'duo-btn ' + (b.primary ? 'duo-btn-primary' : 'duo-btn-secondary');
        el.innerText = b.label;
        el.setAttribute('onclick', b.fn);
        actions.appendChild(el);
    });
    document.getElementById('win-overlay').style.display = 'flex';
    if (withConfetti) confettiEffect();
}

// A part is passed only with every answer right
function evaluateGatedEnd() {
    const lec = currentPathLec;
    const S = uiStrings[currentLang];
    const total = currentRoundQuestions.length;
    const wrong = currentRoundQuestions.filter(q => q.userAnswerIndex !== q.correct).length;
    gatedMode = false;

    if (wrong > 0) {
        document.getElementById('retry-title').innerText = S.failTitle;
        document.getElementById('retry-msg').innerText = `${S.failMsgPrefix} ${wrong} ${S.failMsgMid} ${total}. ${S.failMsgSuffix}`;
        document.getElementById('retry-review-btn').innerText = S.reviewPart;
        document.getElementById('retry-again-btn').innerText = S.retryQuestions;
        document.getElementById('retry-overlay').style.display = 'flex';
        return;
    }

    gatedQuizActive = false;
    const state = loadPath(lec.id);
    if (state.passed.indexOf(gatedPart) === -1) state.passed.push(gatedPart);
    state.passed.sort((a, b) => a - b);
    savePath(lec.id, state);

    const isLast = gatedPart >= lec.revision.length - 1;
    if (isLast) {
        showWin(S.passTitle, S.passMsgLast, [
            { label: S.backToPath, primary: true, fn: 'closePathOverlay()' }
        ], true);
    } else {
        showWin(S.passTitle, S.passMsg, [
            { label: S.nextPart, primary: true, fn: 'nextPart()' },
            { label: S.backToPath, primary: false, fn: 'closePathOverlay()' }
        ], true);
    }
}

function closeOverlay() {
    document.getElementById('win-overlay').style.display = 'none';
    document.getElementById('retry-overlay').style.display = 'none';
}

function closePathOverlay() {
    closeOverlay();
    if (currentPathLec) openRevision(currentPathLec.id);
}

function nextPart() {
    closeOverlay();
    openPart(gatedPart + 1);
}

function reviewPartAgain() {
    closeOverlay();
    openPart(gatedPart);
}

function retryPartQuiz() {
    closeOverlay();
    const lec = currentPathLec;
    if (!lec || gatedPart < 0) return;
    currentPartIndex = gatedPart;
    gatedQuizActive = true;
    runQuiz(partQuestions(lec, gatedPart), true, true);
}

function exitQuiz() {
    if (gatedQuizActive && currentPathLec) {
        gatedQuizActive = false;
        gatedMode = false;
        openRevision(currentPathLec.id);
        return;
    }
    backToMenu();
}

function confettiEffect() {
    if (typeof confetti === 'function') {
        confetti({ particleCount: 180, spread: 90, origin: { y: 0.6 } });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    history.replaceState({ screen: 'home-screen' }, '', '');
    renderHome();
    const termsSearch = document.getElementById('terms-search');
    if (termsSearch) termsSearch.addEventListener('input', filterTerms);
    const an = document.querySelector('.author-name');
    if (an) an.addEventListener('click', () => {
        an.classList.remove('flash-triggered');
        void an.offsetWidth;
        an.classList.add('flash-triggered');
        setTimeout(() => an.classList.remove('flash-triggered'), 1100);
    });
});
