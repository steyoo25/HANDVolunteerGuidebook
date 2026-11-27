/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Module Quizzes
   Questions live in js/quiz-data.js. Storage helpers live in
   js/progress.js (load both before this file).
   ============================================================ */

/* Settings: change these to adjust every module's quiz. */
const PASS_MARK = 0.8;              // fraction correct needed to pass (0.8 = 80%)
const QUESTIONS_PER_ATTEMPT = 8;    // questions drawn at random from each pool

const NEXT_PAGE = {
  module1: { href: 'module2.html', label: 'Continue to Module 2' },
  module2: { href: 'module3.html', label: 'Continue to Module 3' },
  module3: { href: 'module4.html', label: 'Continue to Module 4' },
  module4: { href: 'index.html', label: 'Back to all modules' }
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function el(tag, attrs, children) {
  const node = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (k === 'text') node.textContent = v;
    else if (k === 'className') node.className = v;
    else node.setAttribute(k, v);
  });
  (children || []).forEach(c => node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
  return node;
}

function initQuiz(root) {
  const moduleId = root.getAttribute('data-module');
  const bank = window.HAND_QUIZZES && window.HAND_QUIZZES[moduleId];
  if (!bank) {
    root.textContent = 'The quiz for this module could not be loaded.';
    return;
  }
  const count = Math.min(QUESTIONS_PER_ATTEMPT, bank.questions.length);
  const needed = Math.ceil(count * PASS_MARK - 1e-9);
  let attempt = null;

  function renderIntro() {
    root.innerHTML = '';
    const result = getQuizResults()[moduleId];
    const passed = getProgress()[moduleId];

    const card = el('div', { className: 'quiz-card quiz-intro' });
    card.appendChild(el('h3', { text: 'Module quiz', id: 'quiz-heading-' + moduleId }));
    card.appendChild(el('p', {
      text: 'Answer ' + count + ' multiple-choice questions about this module. You need ' +
        Math.round(PASS_MARK * 100) + '% (' + needed + ' of ' + count + ' correct) to pass and mark the module complete. ' +
        'You can retake it as many times as you like.'
    }));

    if (passed && result) {
      card.appendChild(el('p', { className: 'quiz-status passed', text: '✓ Passed. Your best score: ' + result.best + '%.' }));
    } else if (result && result.attempts) {
      card.appendChild(el('p', { className: 'quiz-status', text: 'Not passed yet. Best score so far: ' + result.best + '%.' }));
    }

    if (!storageAvailable()) {
      card.appendChild(el('p', {
        className: 'quiz-alert', role: 'alert',
        text: 'Browser storage is unavailable, so a passing result can\'t be saved and won\'t count toward your certificate. ' +
          'Open this page in a regular (non-private) browser window to save your progress.'
      }));
    }

    const actions = el('div', { className: 'quiz-actions' });
    const start = el('button', { type: 'button', className: 'btn-complete', text: passed ? 'Retake quiz' : 'Start quiz' });
    start.addEventListener('click', startAttempt);
    actions.appendChild(start);
    if (passed) {
      actions.appendChild(nextLink());
    }
    card.appendChild(actions);
    root.appendChild(card);
  }

  function nextLink() {
    const next = allModulesPassed()
      ? { href: 'certificate.html', label: 'Get your certificate' }
      : NEXT_PAGE[moduleId];
    return el('a', { href: next.href, className: 'btn-secondary', text: next.label + ' →' });
  }

  function startAttempt() {
    attempt = shuffle(bank.questions).slice(0, count).map(q => ({
      q: q,
      choices: shuffle([q.correct].concat(q.wrong))
    }));
    renderQuestions();
  }

  function renderQuestions() {
    root.innerHTML = '';
    const form = el('form', { className: 'quiz-card quiz-form', novalidate: '', 'aria-labelledby': 'quiz-form-title-' + moduleId });
    form.appendChild(el('h3', { id: 'quiz-form-title-' + moduleId, tabindex: '-1', text: bank.title + ': Quiz' }));
    form.appendChild(el('p', { className: 'quiz-sub', text: count + ' questions · ' + needed + ' correct needed to pass' }));

    attempt.forEach((item, qi) => {
      const fs = el('fieldset', { className: 'quiz-question', id: moduleId + '-q' + qi });
      fs.appendChild(el('legend', {}, [
        el('span', { className: 'quiz-qnum', text: 'Question ' + (qi + 1) + ' of ' + count }),
        el('span', { className: 'quiz-qtext', text: item.q.question })
      ]));
      item.choices.forEach((choice, ci) => {
        const id = moduleId + '-q' + qi + '-c' + ci;
        const input = el('input', { type: 'radio', name: moduleId + '-q' + qi, id: id, value: String(ci) });
        fs.appendChild(el('label', { className: 'quiz-option', for: id }, [input, el('span', { text: choice })]));
      });
      form.appendChild(fs);
    });

    const error = el('p', { className: 'quiz-alert', role: 'alert', hidden: '' });
    form.appendChild(error);

    const actions = el('div', { className: 'quiz-actions' });
    actions.appendChild(el('button', { type: 'submit', className: 'btn-complete', text: 'Submit answers' }));
    const cancel = el('button', { type: 'button', className: 'btn-secondary', text: 'Cancel' });
    cancel.addEventListener('click', renderIntro);
    actions.appendChild(cancel);
    form.appendChild(actions);

    form.addEventListener('submit', e => {
      e.preventDefault();
      const answers = attempt.map((_, qi) => {
        const checked = form.querySelector('input[name="' + moduleId + '-q' + qi + '"]:checked');
        return checked ? Number(checked.value) : null;
      });
      const missing = answers.map((a, i) => (a === null ? i + 1 : null)).filter(Boolean);
      if (missing.length) {
        error.hidden = false;
        error.textContent = 'Please answer every question before submitting. Unanswered: ' +
          missing.map(n => 'question ' + n).join(', ') + '.';
        const first = form.querySelector('#' + moduleId + '-q' + (missing[0] - 1) + ' input');
        if (first) first.focus();
        return;
      }
      grade(answers);
    });

    root.appendChild(form);
    form.querySelector('h3').focus();
  }

  function grade(answers) {
    const wrong = [];
    let correct = 0;
    attempt.forEach((item, qi) => {
      const chosen = item.choices[answers[qi]];
      if (chosen === item.q.correct) correct++;
      else wrong.push({ num: qi + 1, item: item, chosen: chosen });
    });
    const percent = Math.round((correct / count) * 100);
    const passed = correct / count >= PASS_MARK - 1e-9;
    const saved = recordQuizAttempt(moduleId, percent, passed);
    renderResults(correct, percent, passed, wrong, saved);
  }

  function renderResults(correct, percent, passed, wrong, saved) {
    root.innerHTML = '';
    const card = el('div', { className: 'quiz-card quiz-results ' + (passed ? 'is-pass' : 'is-fail') });
    const heading = el('h3', {
      tabindex: '-1',
      text: (passed ? '✓ Passed: ' : 'Not passed: ') + correct + ' of ' + count + ' correct (' + percent + '%)'
    });
    card.appendChild(heading);

    if (passed) {
      card.appendChild(el('p', {
        text: allModulesPassed()
          ? 'This module is complete, and you\'ve now passed all four modules. Your certificate is unlocked.'
          : 'This module is now marked complete.'
      }));
    } else {
      card.appendChild(el('p', {
        text: 'You need ' + needed + ' of ' + count + ' to pass. Review the explanations below, revisit the module, and try again. ' +
          'Each retake draws a new set of questions.' +
          (getProgress()[moduleId] ? ' This module stays complete from your earlier pass, and your best score is kept.' : '')
      }));
    }

    if (!saved) {
      card.appendChild(el('p', {
        className: 'quiz-alert', role: 'alert',
        text: 'This result could not be saved because browser storage is unavailable. It won\'t count toward your certificate.'
      }));
    }

    if (wrong.length) {
      card.appendChild(el('h4', { text: wrong.length === 1 ? 'The question you missed' : 'Questions you missed' }));
      const list = el('ol', { className: 'quiz-review' });
      wrong.forEach(w => {
        list.appendChild(el('li', {}, [
          el('p', { className: 'quiz-review-q', text: 'Question ' + w.num + ': ' + w.item.q.question }),
          el('p', { className: 'quiz-review-yours' }, [el('strong', { text: 'Your answer: ' }), w.chosen]),
          el('p', { className: 'quiz-review-correct' }, [el('strong', { text: 'Correct answer: ' }), w.item.q.correct]),
          el('p', { className: 'quiz-review-why', text: w.item.q.explanation })
        ]));
      });
      card.appendChild(list);
    }

    const actions = el('div', { className: 'quiz-actions' });
    const retry = el('button', { type: 'button', className: passed ? 'btn-secondary' : 'btn-complete', text: passed ? 'Retake quiz' : 'Try again' });
    retry.addEventListener('click', startAttempt);
    if (passed) {
      const next = nextLink();
      next.className = 'btn-complete';
      actions.appendChild(next);
    }
    actions.appendChild(retry);
    card.appendChild(actions);

    root.appendChild(card);
    heading.focus();
    if (passed && saved) showToast(allModulesPassed() ? '🎓 All four modules passed! Your certificate is unlocked.' : '🎉 Module passed! Your progress has been saved.');
  }

  renderIntro();
}

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.quiz-root[data-module]').forEach(initQuiz);
});
