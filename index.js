const STORE_KEY = 'plearn_sets_V2';

function loadSets() {
  let result;
  try { 
    const raw = localStorage.getItem(STORE_KEY);
    result = raw ? JSON.parse(raw) : null;
  }
  catch (err) { 
    result = null;
  }
  return result || [];
}

function saveSets(sets) {
  localStorage.setItem(STORE_KEY, JSON.stringify(sets));
}

let sets = loadSets();
let activeSetId = null;
let editingSetId = null;

// flashcard state
let fcDeck = [];
let fcIdx = 0;
let fcFlipped = false;
let fcKnow = 0;
let fcAgain = 0;
let fcMissed = [];

// quiz state
let qPool = [];
let qIdx = 0;
let qCorrect = 0;
let qAnswered = false;

// match state
let matchPairs = [];
let matchSelected = null;
let matchMatched = 0;
let matchErrors = 0;
let matchTimerInterval = null;
let matchStartTime = null;
let matchActive = false;

const seedSets = [
  {
    id: 'seed-amgov-exam1',
    title: 'American Government - Exam #1',
    created: Date.now(),
    cards: [
      { id: 'c1', term: 'Key functions in politics in society', def: 'Resolving conflicts; Allocating resources (who gets what, when, and how)' },
      { id: 'c2', term: 'Authority', def: 'The power to rule.' },
      { id: 'c3', term: 'Legitimacy', def: 'The acceptance of that power by the people.' },
      { id: 'c4', term: 'Virginia Plan', def: 'A proposal for a population-based government.' },
      { id: 'c5', term: '1st Continental Congress', def: 'Colonies petitioned the King and protested British actions.' },
      { id: 'c6', term: '2nd Continental Congress', def: 'Established the Continental Army and led the independence effort.' },
      { id: 'c7', term: 'Political differences between Thomas Hobbes and John Locke', def: 'Hobbes: Emphasized order and a strong government to prevent chaos; order > liberty. Locke: Emphasized natural rights and liberty; government exists to protect the rights of the people.' },
      { id: 'c8', term: 'Concept of authority in government', def: 'The legitimate right to exercise power.' },
      { id: 'c9', term: 'Key characteristic of direct democracy', def: 'Citizens vote directly on laws and policies.' },
      { id: 'c10', term: 'Benefits of federalism during US founding period', def: 'It balanced national unity with state independence, allowing for both a strong central government and state autonomy.' },
      { id: 'c11', term: 'Unitary system', def: 'A system where all governmental power is held by the national government.' },
      { id: 'c12', term: 'Balance of liberty & equality in a democratic society', def: 'Protecting individual freedoms while ensuring equal rights and opportunities for all citizens.' },
      { id: 'c13', term: 'Fundamental concept establishing legitimacy of the new American nation', def: 'Popular Sovereignty: the idea that government authority comes from the consent of the people.' },
      { id: 'c14', term: 'Concept of liberty', def: 'Freedom to act without undue government constraint.' },
      { id: 'c15', term: 'Social contract theory', def: 'The idea that people consent to be governed in exchange for the protection of their rights.' },
      { id: 'c16', term: 'Mayflower compacts', def: 'An early self-governing agreement signed by the Pilgrims establishing a civil body politic.' },
      { id: 'c17', term: 'Concept of legitimacy', def: 'Public acceptance of a government\'s right to rule.' },
      { id: 'c18', term: 'Police power', def: 'The authority of states to enact laws to protect the health, safety, and welfare of their citizens.' },
      { id: 'c19', term: 'Historical event demonstrating excessive focus on order threatening liberty', def: 'British crackdowns (e.g., Intolerable Acts) on the American colonies prior to the Revolution.' },
      { id: 'c20', term: 'Bicameral system', def: 'A legislature with two separate chambers or houses (e.g., the House and Senate).' },
      { id: 'c21', term: 'New Jersey plan', def: 'A proposal for equal state representation in Congress (unicameral legislature).' },
      { id: 'c22', term: 'Electoral College and presidential selection', def: 'An indirect system where state-appointed electors, based on state population, vote to determine the President and Vice-President.' },
      { id: 'c23', term: 'Federal system of government', def: 'A system where power is divided and shared between a national government and state governments.' },
      { id: 'c24', term: 'Madison\'s system of checks & balances', def: 'Each branch of government (legislative, executive, judicial) has powers that can limit the powers of the other branches.' },
      { id: 'c25', term: 'State relationship with local government', def: 'A unitary system (local governments derive their power from the state).' },
      { id: 'c26', term: 'Purpose of establishing federalism', def: 'To balance national authority with state autonomy and prevent tyranny.' },
      { id: 'c27', term: 'Anti-federalists reason for demanding the bill of rights', def: 'To protect individual liberties from potential federal government overreach.' },
      { id: 'c28', term: 'Judicial Review', def: 'Federal courts power to determine if actions by other branches of government align with the constitution.' },
      { id: 'c29', term: 'Commerce clause in Article 1 section 8', def: 'Grants Congress the power to regulate interstate commerce; it has been used to significantly expand federal authority.' },
      { id: 'c30', term: 'Difficulty of constitutional amendment process', def: 'It requires a broad national consensus (supermajorities in Congress and among the states).' },
      { id: 'c31', term: 'President\'s role in the legislative process', def: 'The President can sign legislation into law or veto it.' },
      { id: 'c32', term: 'Interstate compact and Congress approval', def: 'Agreements between states; Congress must approve them if they affect national power or alter the political balance.' },
      { id: 'c33', term: 'National guard and federalism principle', def: 'Dual sovereignty; state or federal command.' },
      { id: 'c34', term: 'Emergency response during natural disaster problems', def: 'Overlap, confusion, and coordination failures.' },
      { id: 'c35', term: 'Potential conflict between state and National authority', def: 'Marijuana legalization vs. federal law.' },
      { id: 'c36', term: 'Concurrent power shared between federal and state governments', def: 'The power to tax.' },
      { id: 'c37', term: 'Court case using the necessary and proper clause', def: 'McCulloch v. Maryland.' },
      { id: 'c38', term: 'Civil war amendments impact on balance of power', def: 'They expanded federal power by granting the national government authority to enforce rights and limit state actions (e.g., 14th Amendment).' },
      { id: 'c39', term: 'Difference between dual federalism and cooperative federalism', def: 'Dual Federalism: National and state governments operate in separate spheres (layer cake). Cooperative Federalism: National and state governments work together on policies (marble cake).' },
      { id: 'c40', term: 'Difference between block grants and categorical grants', def: 'Categorical Grants: Federal money for specific, narrowly defined purposes. Block Grants: Federal money for broader policy areas with more state discretion.' },
      { id: 'c41', term: 'Factors influencing federal aid to states', def: 'State population and specific needs (e.g., poverty levels, infrastructure).' },
      { id: 'c42', term: 'Largest categorical grant expenditure', def: 'Medicaid.' },
      { id: 'c43', term: 'Gibbons vs Ogden in 1824', def: 'Established federal authority over interstate commerce.' },
      { id: 'c44', term: 'Purpose of the New Deal Programs', def: 'To provide economic relief and recovery during the Great Depression; it significantly increased federal power and established cooperative federalism.' },
      { id: 'c45', term: 'Dobbs decision impact on state authority over abortion rights', def: 'It returned the authority to regulate abortion to the individual states.' },
      { id: 'c46', term: 'Democratic republic balancing popular sovereignty with effective governance', def: 'Through elected representatives who make decisions on behalf of the people, coupled with mechanisms like universal suffrage to hold them accountable.' },
      { id: 'c47', term: 'Advantage of representative democracy over direct democracy', def: 'It protects minority rights from the potential \'tyranny of the majority.'},
      { id: 'c48', term: 'Feature of Constitutional democracy', def: 'Limited government power, often defined by a written constitution.' },
      { id: 'c49', term: 'Role of the electoral college in US presidential elections', def: 'State-appointed electors, allocated based on state representation in Congress, cast votes to formally elect the President and Vice-President.' },
      { id: 'c50', term: 'Locke\'s social contract theory and colonists\' response to British taxation', def: 'They viewed taxation without representation as a violation of the social contract, justifying rebellion.' },
      { id: 'c51', term: 'State\'s contribution to policy innovation in the American federal system', def: 'States act as \'laboratories of democracy,\' serving as testing grounds for new policy initiatives.' },
      { id: 'c52', term: 'Theory emphasizing public policy reflects the greatest number of citizens', def: 'Majoritarianism (or Majority Rule).' },
      { id: 'c53', term: 'Elite theory', def: 'The theory that society is ruled by a small, powerful elite rather than the masses.' },
      { id: 'c54', term: 'Hyperpluralism', def: 'A theory where many powerful interest groups compete for influence, often leading to gridlock or policies that favor narrow interests over the public good.' },
      { id: 'c55', term: 'Example illustrating tensions between liberty and order in public policy', def: 'Surveillance laws (e.g., the Patriot Act) that increase security but reduce individual privacy.' },
      { id: 'c56', term: 'Difference of the Congress of the Confederation from modern Congress', def: 'Under the Articles, each state had a single vote in Congress regardless of its size or population.' },
      { id: 'c57', term: 'States\' contribution to policy in the American federal system', def: 'By serving as testing grounds for new policy initiatives (\'laboratories of democracy\').' },
      { id: 'c58', term: 'Difference between conservatism and liberalism with economic policy', def: 'Conservatives: Generally favor free markets, limited government intervention, and lower taxes. Liberals: Generally favor government intervention in the economy to promote equality, regulation, and social welfare programs.' },
      { id: 'c59', term: 'Fundamental weakness of the national government under the Articles of Confederation', def: 'Its inability to collect taxes, leading to a lack of revenue and financial instability.' },
      { id: 'c60', term: 'Shay\'s rebellion effect on American Political Development', def: 'It exposed the weaknesses of the Articles of Confederation and spurred the movement for a stronger central government, leading to the Constitutional Convention.' },
      { id: 'c61', term: 'Declaration of Independence influence', def: 'The philosophy of natural rights and equality (\'all men are created equal\').' }
    ]
  }
];

if (sets.length === 0) {
  sets = seedSets;
  saveSets(sets);
}

// Sidebar
function renderSidebar() {
  const list = document.getElementById('set-list');
  list.innerHTML = '';
  for (let i = 0; i < sets.length; i++) {
    let s = sets[i];
    const el = document.createElement('div');
    let cls = 'set-item';
    if (s.id === activeSetId) cls += ' on';
    el.className = cls;
    let meta = s.cards.length + ' cards';
    if (s.subject) meta = meta + ' · ' + s.subject;
    el.innerHTML = `<div class="set-name">${s.title}</div><div class="set-meta">${meta}</div>`;
    el.onclick = function() { openSet(s.id); };
    list.appendChild(el);
  }
}

// views
function showView(id) {
  document.querySelectorAll('#main-content > .view').forEach(v => v.classList.remove('on'));
  document.getElementById(id).classList.add('on');
}

function showHome() {
  activeSetId = null;
  renderSidebar();
  let numSets = sets.length;
  if (numSets === 0) {
    showView('view-home');
  } else {
    let firstSet = sets[0];
    openSet(firstSet.id);
  }
}

function openSet(id) {
  activeSetId = id;
  let s = sets.find(x => x.id === id);
  if (!s) return;

  let titleEl = document.getElementById('sv-title');
  titleEl.textContent = s.title;
  
  let cardCount = s.cards.length;
  let termWord = cardCount !== 1 ? 's' : '';
  let meta = `${cardCount} term${termWord}`;
  if (s.subject) meta = meta + ` · ${s.subject}`;
  document.getElementById('sv-meta').textContent = meta;

  renderSidebar();
  showView('view-set');
  switchMode('flash');

  let deleteBtn = document.getElementById('delete-set-btn');
  deleteBtn.onclick = () => openDeleteModal(id);
}

// switch mode
function switchMode(mode) {
  const allTabs = document.querySelectorAll('.mt');
  allTabs.forEach(b => b.classList.remove('on'));
  const allViews = document.querySelectorAll('#view-set .view');
  allViews.forEach(v => v.classList.remove('on'));

  const modeMap = { flash: 'mode-flash', quiz: 'mode-quiz', match: 'mode-match', done: 'mode-done' };
  const viewName = modeMap[mode];
  document.getElementById(viewName).classList.add('on');

  const tabIdx = { flash: 0, quiz: 1, match: 2 };
  if (tabIdx[mode] !== undefined) {
    document.querySelectorAll('.mt')[tabIdx[mode]].classList.add('on');
  }

  if (mode === 'flash') fcInit();
  if (mode === 'quiz') startQuiz();
  if (mode === 'match') startMatch();
}

function fcInit(cardOverride) {
  const s = sets.find(x => x.id === activeSetId);
  if (!s || !s.cards.length) return;

  let deck;
  if (cardOverride) {
    deck = [...cardOverride];
  } else {
    let copied = [...s.cards];
    copied.sort(() => Math.random() - 0.5);
    deck = copied;
  }
  fcDeck = deck;
  fcIdx = 0;
  fcFlipped = false;
  fcKnow = 0;
  fcAgain = 0;
  fcMissed = [];
  fcRender();
}

function fcRender() {
  if (fcIdx >= fcDeck.length) { fcShowDone(); return; }
  const card = fcDeck[fcIdx];
  const s = sets.find(x => x.id === activeSetId);
  fcFlipped = false;
  
  const sideEl = document.getElementById('fc-side');
  sideEl.textContent = 'term';
  const bodyEl = document.getElementById('fc-body');
  bodyEl.className = 'fc-term-text';
  bodyEl.textContent = card.term;
  
  const cardEl = document.getElementById('fc-card');
  cardEl.style.background = '';
  
  document.getElementById('fc-tag').textContent = s ? s.subject || s.title : '';
  document.getElementById('fc-ctr').textContent = `${fcIdx + 1} / ${fcDeck.length}`;
  document.getElementById('fc-prog').style.width = `${(fcIdx / fcDeck.length) * 100}%`;
  document.getElementById('fc-know').textContent = fcKnow;
  document.getElementById('fc-again').textContent = fcAgain;
  document.getElementById('fc-hint').innerHTML = 'Click to flip · <kbd>space</kbd>';

  document.getElementById('fc-front-btns').style.display = 'flex';
  document.getElementById('fc-back-btns').style.display = 'none';

  cardEl.classList.remove('swipe-out-r', 'swipe-out-l');
  void cardEl.offsetWidth;
  cardEl.classList.add('deal-in');
}

function fcFlip() {
  if (fcIdx >= fcDeck.length) return;
  let card = fcDeck[fcIdx];
  if (!card) return;
  fcFlipped = !fcFlipped;

  let bodyEl = document.getElementById('fc-body');
  let sideEl = document.getElementById('fc-side');
  let cardEl = document.getElementById('fc-card');

  if (fcFlipped) {
    sideEl.textContent = 'definition';
    bodyEl.className = 'fc-def-text';
    bodyEl.textContent = card.def;
    cardEl.style.background = 'rgba(39,105,74,0.03)';
    document.getElementById('fc-hint').textContent = 'Know it?';
    document.getElementById('fc-front-btns').style.display = 'none';
    document.getElementById('fc-back-btns').style.display = 'flex';
  } else {
    sideEl.textContent = 'term';
    bodyEl.className = 'fc-term-text';
    bodyEl.textContent = card.term;
    cardEl.style.background = '';
    document.getElementById('fc-hint').innerHTML = 'Click to flip · <kbd>space</kbd>';
    document.getElementById('fc-front-btns').style.display = 'flex';
    document.getElementById('fc-back-btns').style.display = 'none';
  }
}

function fcMark(action) {
  let act = action;
  if (act === 'k') { 
    fcKnow++;
  }
  else { 
    fcAgain++;
    let card = fcDeck[fcIdx];
    fcMissed.push(card);
  }

  const cardEl = document.getElementById('fc-card');
  let cssClass = act === 'k' ? 'swipe-out-r' : 'swipe-out-l';
  cardEl.classList.add(cssClass);
  setTimeout(() => { 
    fcIdx++; 
    fcRender();
  }, 250);
}

function fcSkip() {
  let cardEl = document.getElementById('fc-card');
  let swipeClass = 'swipe-out-r';
  cardEl.classList.add(swipeClass);
  setTimeout(() => { 
    fcIdx++;
    fcRender();
  }, 250);
}

function fcShowDone() {
  let total = fcDeck.length;
  let pct = total ? Math.round((fcKnow / total) * 100) : 0;
  document.getElementById('done-pct').textContent = pct + '%';
  
  let msg = 'Keep grinding.';
  if (pct === 100) msg = 'Perfect round!';
  else if (pct >= 70) msg = 'Solid round.';
  document.getElementById('done-msg').textContent = msg;
  
  document.getElementById('done-sub').textContent = `${fcKnow} correct · ${fcAgain} to review · ${total} total`;
  
  let reviewBtn = document.getElementById('review-missed-btn');
  reviewBtn.style.display = fcMissed.length > 0 ? 'block' : 'none';

  let allViews = document.querySelectorAll('#view-set .view');
  allViews.forEach(v => v.classList.remove('on'));
  document.getElementById('mode-done').classList.add('on');
}

function fcRestart() {
  switchMode('flash');
}

function fcReviewMissed() {
  if (!fcMissed.length) return;
  let reviewDeck = fcMissed;
  switchMode('flash');
  setTimeout(() => fcInit(reviewDeck), 50);
}

function startQuiz() {
  const s = sets.find(x => x.id === activeSetId);
  if (!s || s.cards.length < 2) return;

  let cardsCopy = [...s.cards];
  cardsCopy.sort(() => Math.random() - 0.5);
  let maxCards = Math.min(15, s.cards.length);
  qPool = cardsCopy.slice(0, maxCards);
  qIdx = 0;
  qCorrect = 0;
  qAnswered = false;

  document.getElementById('quiz-area').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  let tag = s.subject || s.title;
  document.getElementById('q-set-tag').textContent = tag;
  renderQuestion();
}

function renderQuestion() {
  if (qIdx >= qPool.length) { showQuizResults(); return; }
  const q = qPool[qIdx];
  const s = sets.find(x => x.id === activeSetId);
  qAnswered = false;

  let questionNum = qIdx + 1;
  let qTotal = qPool.length;
  document.getElementById('q-num').textContent = `Q${questionNum} of ${qTotal}`;
  document.getElementById('q-text').textContent = q.term;

  let others = s.cards.filter(c => c.id !== q.id).sort(() => Math.random() - 0.5).slice(0, 3);
  const choices = [q, ...others].sort(() => Math.random() - 0.5);

  const opts = document.getElementById('q-opts');
  opts.innerHTML = '';
  const letters = ['A','B','C','D'];
  choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.className = 'q-opt';
    const letter = letters[i];
    btn.innerHTML = `<span class="q-opt-letter">${letter}</span>${c.def}`;
    btn.onclick = () => qPick(c.id === q.id, btn, c.id === q.id);
    opts.appendChild(btn);
  });

  document.getElementById('q-fb').className = 'q-feedback';
  document.getElementById('q-fb').textContent = '';
  document.getElementById('q-next-btn').style.display = 'none';
}

function qPick(correct, btn, _) {
  if (qAnswered) return;
  qAnswered = true;

  const opts = document.querySelectorAll('.q-opt');
  opts.forEach(b => { b.disabled = true; });

  const s = sets.find(x => x.id === activeSetId);
  const q = qPool[qIdx];
  for (let j = 0; j < opts.length; j++) {
    let b = opts[j];
    const text = b.textContent.slice(1);
    if (s.cards.find(c => c.def === text && c.id === q.id)) b.classList.add('correct');
    else if (b === btn && !correct) b.classList.add('wrong');
  }

  const feedback = document.getElementById('q-fb');
  if (correct) {
    qCorrect++;
    feedback.className = 'q-feedback ok';
    feedback.textContent = '✓ Correct!';
  } else {
    feedback.className = 'q-feedback no';
    feedback.textContent = `✗ The correct answer was: "${q.def}"`;
  }

  document.getElementById('q-next-btn').style.display = 'block';
}

function qNext() { qIdx++; renderQuestion(); }

function showQuizResults() {
  document.getElementById('quiz-area').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';
  let total = qPool.length;
  let pct = Math.round(qCorrect / total * 100);
  let score = `${qCorrect}/${total}`;
  document.getElementById('q-score').textContent = score;
  document.getElementById('q-r-correct').textContent = qCorrect;
  let wrongCount = total - qCorrect;
  document.getElementById('q-r-wrong').textContent = wrongCount;
  document.getElementById('q-r-pct').textContent = pct + '%';
}

function startMatch() {
  const s = sets.find(x => x.id === activeSetId);
  if (!s || s.cards.length < 2) return;

  clearInterval(matchTimerInterval);
  matchSelected = null;
  matchMatched = 0;
  matchErrors = 0;
  let picked = [...s.cards].sort(() => Math.random() - 0.5).slice(0, 6);
  matchPairs = picked;

  let items = [
    ...picked.map((c, i) => ({ id: 'term-' + i, pairId: i, text: c.term, type: 'term' })),
    ...picked.map((c, i) => ({ id: 'def-' + i, pairId: i, text: c.def, type: 'def' })),
  ].sort(() => Math.random() - 0.5);

  let grid = document.getElementById('match-grid');
  grid.innerHTML = '';
  for (let i = 0; i < items.length; i++) {
    let item = items[i];
    const el = document.createElement('div');
    let cls = 'match-card';
    if (item.type === 'term') cls += ' term-card';
    el.className = cls;
    el.textContent = item.text;
    el.dataset.id = item.id;
    el.dataset.pairid = item.pairId;
    el.dataset.type = item.type;
    el.onclick = function() { matchClick(el); };
    grid.appendChild(el);
  }

  document.getElementById('match-game-area').style.display = 'block';
  document.getElementById('match-done').style.display = 'none';
  document.getElementById('match-pairs').textContent = `0 / ${picked.length} matched`;
  document.getElementById('match-errors').textContent = '0 errors';
  document.getElementById('match-timer').textContent = '0.0s';
  let timerEl = document.getElementById('match-timer');
  timerEl.classList.remove('urgent');

  matchActive = true;
  matchStartTime = Date.now();
  matchTimerInterval = setInterval(() => {
    if (!matchActive) return;
    const elapsed = ((Date.now() - matchStartTime) / 1000).toFixed(1);
    document.getElementById('match-timer').textContent = elapsed + 's';
    if (parseFloat(elapsed) > 60) document.getElementById('match-timer').classList.add('urgent');
  }, 100);
}

function matchClick(el) {
  if (!matchActive) return;
  if (el.classList.contains('matched')) return;
  if (el === matchSelected) { 
    el.classList.remove('selected');
    matchSelected = null;
    return;
  }

  if (!matchSelected) {
    matchSelected = el;
    el.classList.add('selected');
    return;
  }

  let a = matchSelected;
  let b = el;
  let sameType = a.dataset.type === b.dataset.type;
  let samePair = a.dataset.pairid === b.dataset.pairid;

  if (!sameType && samePair) {
    a.classList.remove('selected');
    a.classList.add('matched');
    b.classList.add('matched');
    matchSelected = null;
    matchMatched++;
    document.getElementById('match-pairs').textContent = `${matchMatched} / ${matchPairs.length} matched`;

    if (matchMatched === matchPairs.length) {
      clearInterval(matchTimerInterval);
      matchActive = false;
      const elapsed = ((Date.now() - matchStartTime) / 1000).toFixed(1);
      setTimeout(() => {
        document.getElementById('match-game-area').style.display = 'none';
        document.getElementById('match-done').style.display = 'block';
        document.getElementById('match-final-time').textContent = elapsed + 's';
        let errorWord = matchErrors !== 1 ? 's' : '';
        document.getElementById('match-done-msg').textContent = `${matchErrors} error${errorWord} · ${matchPairs.length} pairs`;
      }, 400);
    }
  } else {
    matchErrors++;
    let errorCount = matchErrors;
    let errorPlural = errorCount !== 1 ? 's' : '';
    document.getElementById('match-errors').textContent = errorCount + ' error' + errorPlural;
    a.classList.remove('selected');
    a.classList.add('wrong-flash');
    b.classList.add('wrong-flash');
    matchSelected = null;
    setTimeout(() => { 
      a.classList.remove('wrong-flash');
      b.classList.remove('wrong-flash');
    }, 380);
  }
}

// create and/or edit
let cardRowCount = 0;

function showCreate(setId) {
  editingSetId = setId;
  cardRowCount = 0;
  let editor = document.getElementById('cards-editor');
  editor.innerHTML = '';

  if (setId) {
    let s = sets.find(x => x.id === setId);
    document.getElementById('create-title-h').textContent = 'Edit set';
    document.getElementById('create-sub').textContent = 'Make your changes and save.';
    let titleField = document.getElementById('new-set-title');
    titleField.value = s.title;
    document.getElementById('new-set-subject').value = s.subject || '';
    s.cards.forEach(c => {
      addCardRow(c.term, c.def);
    });
  } else {
    document.getElementById('create-title-h').textContent = 'Create a new set';
    document.getElementById('create-sub').textContent = 'Give it a name, add your terms and definitions, and save.';
    document.getElementById('new-set-title').value = '';
    document.getElementById('new-set-subject').value = '';
    let j = 0;
    while (j < 4) {
      addCardRow();
      j++;
    }
  }

  showView('view-create');
}

function showEdit() {
  showCreate(activeSetId);
}

function addCardRow(term = '', def = '') {
  cardRowCount++;
  let n = cardRowCount;
  let rowId = 'cr-' + n;
  const row = document.createElement('div');
  row.className = 'card-row';
  row.id = rowId;
  let termVal = term;
  let defVal = def;
  row.innerHTML = `
    <textarea placeholder="Term" rows="2">${termVal}</textarea>
    <textarea placeholder="Definition" rows="2">${defVal}</textarea>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
      <div class="card-row-num">${n}</div>
      <button class="del-row" onclick="delRow(${n})">✕</button>
    </div>
  `;
  document.getElementById('cards-editor').appendChild(row);
}

function delRow(n) {
  let idStr = 'cr-' + n;
  const el = document.getElementById(idStr);
  if (el) {
    el.remove();
  }
}

function saveSet() {
  let title = document.getElementById('new-set-title').value.trim();
  let subject = document.getElementById('new-set-subject').value.trim();

  if (!title) { alert('Give the set a title.'); return; }

  let rows = document.querySelectorAll('.card-row');
  let cards = [];
  for (let idx = 0; idx < rows.length; idx++) {
    let row = rows[idx];
    let tas = row.querySelectorAll('textarea');
    let term = tas[0].value.trim();
    let def = tas[1].value.trim();
    if (term && def) {
      cards.push({ id: 'c' + Date.now() + idx, term: term, def: def });
    }
  }

  if (cards.length < 2) { alert('Add at least 2 complete cards.'); return; }

  if (editingSetId) {
    let idx = sets.findIndex(x => x.id === editingSetId);
    if (idx !== -1) {
      let orig = sets[idx];
      sets[idx] = { ...orig, title: title, subject: subject, cards: cards };
    }
  } else {
    let newSet = { id: 'set-' + Date.now(), title: title, subject: subject, created: Date.now(), cards: cards };
    sets.unshift(newSet);
  }

  saveSets(sets);
  renderSidebar();
  let targetId = editingSetId || sets[0].id;
  openSet(targetId);
}

function cancelCreate() {
  if (activeSetId) {
    let setId = activeSetId;
    openSet(setId);
  }
  else {
    showHome();
  }
}

// delete
let deleteTargetId = null;

function openDeleteModal(id) {
  deleteTargetId = id;
  let s = sets.find(x => x.id === id);
  let count = s ? s.cards.length : 0;
  document.getElementById('delete-modal-count').textContent = count;
  let modal = document.getElementById('delete-modal');
  modal.classList.add('open');
}

function closeModal() {
  let modal = document.getElementById('delete-modal');
  modal.classList.remove('open');
  deleteTargetId = null;
}

function confirmDelete() {
  if (!deleteTargetId) return;
  let toKeep = [];
  for (let i = 0; i < sets.length; i++) {
    if (sets[i].id !== deleteTargetId) {
      toKeep.push(sets[i]);
    }
  }
  sets = toKeep;
  saveSets(sets);
  closeModal();
  renderSidebar();
  if (sets.length > 0) {
    openSet(sets[0].id);
  }
  else {
    activeSetId = null;
    showView('view-home');
  }
}

// inputs
document.addEventListener('keydown', e => {
  let tagName = e.target.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA') return;
  let modeFlash = document.getElementById('mode-flash');
  let viewSet = document.getElementById('view-set');
  let flashOn = modeFlash?.classList.contains('on') && viewSet?.classList.contains('on');
  if (!flashOn) return;

  let code = e.code;
  if (code === 'Space') { 
    e.preventDefault();
    fcFlip();
  }
  if (fcFlipped) {
    if (code === 'ArrowRight') fcMark('k');
    if (code === 'ArrowLeft') fcMark('a');
  }
  if (e.key === 'n') fcSkip();
});


renderSidebar();
showHome();
