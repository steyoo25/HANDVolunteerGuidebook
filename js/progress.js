/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Progress Tracking
   ------------------------------------------------------------
   Storage keys (localStorage):
     duke-hand-progress      {module1..module4: boolean}
                             true only once that module's quiz is passed.
     duke-hand-quiz-results  {moduleN: {best: <0-100>, passedOn: 'YYYY-MM-DD',
                             attempts: <int>}}
                             best score and first pass date per module; used by
                             the certificate.
     duke-hand-cert-name     {name: 'Full Name'}; confirmed once on the certificate
                             page, then read-only there.
   Nothing here is ever sent anywhere.
   ============================================================ */

const PROGRESS_KEY = 'duke-hand-progress';
const RESULTS_KEY = 'duke-hand-quiz-results';
const MODULE_IDS = ['module1', 'module2', 'module3', 'module4'];

/* ── Storage helpers ──────────────────────────────────────── */

let _storageOk = null;
function storageAvailable() {
  if (_storageOk !== null) return _storageOk;
  try {
    const k = '__duke_hand_test__';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    _storageOk = true;
  } catch (e) {
    _storageOk = false;
  }
  return _storageOk;
}

function readJSON(key, fallback) {
  if (!storageAvailable()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  if (!storageAvailable()) return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

function emptyProgress() {
  return { module1: false, module2: false, module3: false, module4: false };
}

/* ── Progress + quiz results ──────────────────────────────── */

function getQuizResults() {
  return readJSON(RESULTS_KEY, {});
}

function getProgress() {
  const stored = readJSON(PROGRESS_KEY, emptyProgress());
  const results = getQuizResults();
  const progress = emptyProgress();
  let changed = false;

  MODULE_IDS.forEach(id => {
    // A module counts as complete only if its quiz was passed. Older versions
    // of the site let volunteers self-mark modules complete; those flags have
    // no quiz result behind them, so they are cleared (and written back) here.
    progress[id] = !!(results[id] && results[id].passedOn);
    if (progress[id] !== !!stored[id]) changed = true;
  });

  if (changed) writeJSON(PROGRESS_KEY, progress);
  return progress;
}

/** Record a quiz attempt. Returns false if it could not be saved. */
function recordQuizAttempt(moduleId, percent, passed) {
  const results = getQuizResults();
  const prev = results[moduleId] || { best: 0, passedOn: null, attempts: 0 };
  const entry = {
    best: Math.max(prev.best || 0, percent),
    passedOn: prev.passedOn || (passed ? todayISO() : null),
    attempts: (prev.attempts || 0) + 1
  };
  results[moduleId] = entry;
  let ok = writeJSON(RESULTS_KEY, results);

  if (passed) {
    const progress = getProgress();
    progress[moduleId] = true;
    ok = writeJSON(PROGRESS_KEY, progress) && ok;
  }
  updateAllProgress();
  return ok;
}

function allModulesPassed() {
  const p = getProgress();
  return MODULE_IDS.every(id => p[id]);
}

function todayISO() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function getCompletionCount() {
  const p = getProgress();
  return MODULE_IDS.filter(id => p[id]).length;
}

function getCompletionPercent() {
  return Math.round((getCompletionCount() / 4) * 100);
}

/* ── Display ──────────────────────────────────────────────── */

function updateAllProgress() {
  updateNavProgress();
  updateHomeProgress();
  updateCertificateCard();
}

function updateNavProgress() {
  const percent = getCompletionPercent();
  const fill = document.querySelector('.nav-progress-fill');
  const label = document.querySelector('.nav-progress-percent');

  if (fill) fill.style.width = percent + '%';
  if (label) label.textContent = percent + '%';
}

function updateHomeProgress() {
  const fill = document.querySelector('.progress-fill');
  const count = document.querySelector('.progress-label-num');

  if (fill) fill.style.width = getCompletionPercent() + '%';
  if (count) count.textContent = getCompletionCount();

  updateModuleCards();
}

function updateModuleCards() {
  const progress = getProgress();

  document.querySelectorAll('.module-card[data-module]').forEach(card => {
    const moduleId = 'module' + card.getAttribute('data-module');
    const isComplete = progress[moduleId];
    const badge = card.querySelector('.status-badge');
    const btn = card.querySelector('.btn-start');

    if (badge) {
      badge.className = 'status-badge ' + (isComplete ? 'completed' : 'not-started');
      badge.innerHTML = '<span class="status-dot"></span> ' + (isComplete ? 'Completed' : 'Not Started');
    }
    if (btn) {
      btn.innerHTML = (isComplete ? 'Review' : 'Begin') + ' <span style="font-size: 1rem;" aria-hidden="true">→</span>';
    }
  });
}

function updateCertificateCard() {
  const card = document.getElementById('certificate-card');
  if (!card) return;
  const unlocked = allModulesPassed();
  const status = card.querySelector('.cert-card-status');
  const link = card.querySelector('.btn-start');
  card.classList.toggle('is-unlocked', unlocked);
  if (status) {
    status.className = 'status-badge cert-card-status ' + (unlocked ? 'completed' : 'not-started');
    status.innerHTML = '<span class="status-dot"></span> ' +
      (unlocked ? 'Unlocked' : 'Locked: pass all four quizzes');
  }
  if (link) link.innerHTML = (unlocked ? 'Get certificate' : 'View') + ' <span style="font-size: 1rem;" aria-hidden="true">→</span>';
}

function showStorageWarning() {
  if (storageAvailable() || document.getElementById('storage-warning')) return;
  const box = document.createElement('div');
  box.id = 'storage-warning';
  box.className = 'storage-warning';
  box.setAttribute('role', 'alert');
  box.innerHTML = '<strong>Your progress can\'t be saved in this browser.</strong> ' +
    'Browser storage is turned off or blocked (this often happens in private ' +
    'browsing or with strict privacy settings). You can still read the modules, ' +
    'but quiz results won\'t be remembered and the certificate can\'t be unlocked. ' +
    'Try a regular (non-private) window or allow site data for this page.';
  const nav = document.querySelector('.site-nav');
  if (nav && nav.parentNode) nav.parentNode.insertBefore(box, nav.nextSibling);
  else document.body.insertBefore(box, document.body.firstChild);
}

function showToast(message) {
  let toast = document.getElementById('completion-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'completion-toast';
    document.body.appendChild(toast);
  }
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  showStorageWarning();
  updateAllProgress();
});

// Update nav active link based on scroll
document.addEventListener('DOMContentLoaded', function() {
  const tocLinks = document.querySelectorAll('.toc-link');

  if (tocLinks.length === 0) return;

  window.addEventListener('scroll', function() {
    let current = tocLinks[0];

    tocLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section && section.offsetTop <= window.scrollY + 120) {
        current = link;
      }
    });

    tocLinks.forEach(link => link.classList.remove('active'));
    current.classList.add('active');
  });
});
