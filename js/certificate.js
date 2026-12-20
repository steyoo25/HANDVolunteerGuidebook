/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Certificate Page
   The volunteer confirms their name once; it is then saved in this
   browser (CERT_NAME_KEY) and can't be changed on this page, so one set of
   quiz results can't be turned into certificates for several names.
   Clearing site data resets it, but that also clears the quiz results.
   The name is never sent over the network.
   ============================================================ */

const CLUB_EMAIL = 'ananya.pinnamaneni@duke.edu';
// Exactly as written on the home page (index.html, "About Duke HAND").
const ORG_SHORT_NAME = 'Duke HAND';
const ORG_FULL_NAME = 'Duke Helping Hands for Alzheimer\'s and other Neurological Disorders';
const CERT_NAME_KEY = 'duke-hand-cert-name';
const CERT_STATEMENT = 'has completed the Duke HAND online volunteer training modules.';

function formatLongDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** Data for the certificate, or null if not all four modules are passed. */
function getCertificateData() {
  if (!allModulesPassed()) return null;
  const results = getQuizResults();
  const modules = MODULE_IDS.map((id, i) => ({
    num: i + 1,
    title: window.HAND_QUIZZES[id].title,
    score: results[id].best
  }));
  // Completion date = the day the last of the four modules was first passed.
  // It does not change on later visits, so the verification code stays stable.
  const date = MODULE_IDS.map(id => results[id].passedOn).sort().pop();
  return { modules, date, scores: modules.map(m => m.score) };
}

document.addEventListener('DOMContentLoaded', function () {
  const locked = document.getElementById('cert-locked');
  const unlocked = document.getElementById('cert-unlocked');
  const noStorage = document.getElementById('cert-nostorage');

  if (!storageAvailable()) {
    noStorage.hidden = false;
    return;
  }

  const data = getCertificateData();
  if (!data) {
    renderLocked();
    locked.hidden = false;
    return;
  }
  unlocked.hidden = false;

  const nameInput = document.getElementById('cert-name');
  const output = document.getElementById('cert-output');
  const certEl = document.getElementById('certificate');

  document.getElementById('cert-org-full').textContent = ORG_FULL_NAME;
  document.getElementById('cert-date-out').textContent = formatLongDate(data.date);
  document.getElementById('cert-submit-line').textContent = 'Submit this certificate to ' + CLUB_EMAIL + '.';
  const inline = document.getElementById('cert-email-inline');
  inline.textContent = CLUB_EMAIL;
  inline.href = 'mailto:' + CLUB_EMAIL;

  const tbody = document.getElementById('cert-scores-body');
  data.modules.forEach(m => {
    const tr = document.createElement('tr');
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = 'Module ' + m.num + ': ' + m.title;
    const td = document.createElement('td');
    td.textContent = m.score + '%';
    tr.append(th, td);
    tbody.appendChild(tr);
  });

  function cleanName(s) {
    return String(s || '').trim().replace(/\s+/g, ' ');
  }

  let lockedName = cleanName(readJSON(CERT_NAME_KEY, {}).name);

  function currentName() {
    return lockedName;
  }

  function lockForm() {
    nameInput.value = lockedName;
    nameInput.readOnly = true;
    nameInput.setAttribute('aria-readonly', 'true');
    document.getElementById('cert-confirm-actions').hidden = true;
    document.getElementById('cert-name-hint').textContent = 'Your name is confirmed.';
  }

  function update() {
    const name = currentName();
    output.hidden = !name;
    if (!name) return;
    const code = HandCert.makeCertCode(name, data.date, data.scores);
    const nameOut = document.getElementById('cert-name-out');
    nameOut.textContent = name;
    nameOut.className = 'cert-name' + (name.length > 44 ? ' is-xlong' : name.length > 28 ? ' is-long' : '');
    document.getElementById('cert-code-out').textContent = code;
    document.getElementById('cert-email').href = mailtoLink(name, code);
  }

  function mailtoLink(name, code) {
    const lines = [
      'Hello,',
      '',
      'I have completed the Duke HAND online volunteer training modules. My certificate is attached.',
      '',
      'Name: ' + name,
      'Completion date: ' + data.date,
      ...data.modules.map(m => 'Module ' + m.num + ' (' + m.title + '): ' + m.score + '%'),
      'Verification code: ' + code,
      '',
      '[Remember to attach your certificate PDF or image before sending.]'
    ];
    return 'mailto:' + CLUB_EMAIL +
      '?subject=' + encodeURIComponent('Duke HAND training certificate: ' + name) +
      '&body=' + encodeURIComponent(lines.join('\n'));
  }

  document.getElementById('cert-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (lockedName) return;
    const name = cleanName(nameInput.value);
    if (!name) { nameInput.focus(); return; }
    if (!window.confirm('Your certificate will say:\n\n' + name + '\n\nYou can\'t change this name later. Continue?')) return;
    if (!writeJSON(CERT_NAME_KEY, { name })) {
      alert('Sorry, your name could not be saved in this browser. Please allow site data for this page and try again.');
      return;
    }
    lockedName = name;
    lockForm();
    update();
    output.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.getElementById('cert-download').addEventListener('click', async function () {
    const btn = this;
    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = 'Preparing image…';
    try {
      await downloadCertificateImage(currentName(), data);
    } catch (e) {
      alert('Sorry, the image could not be created in this browser. Please use Print / Save as PDF instead.');
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });

  if (lockedName) {
    lockForm();
    update();
  } else {
    nameInput.focus();
  }

  function renderLocked() {
    const list = document.getElementById('cert-status-list');
    const progress = getProgress();
    const results = getQuizResults();
    MODULE_IDS.forEach((id, i) => {
      const li = document.createElement('li');
      const passed = progress[id];
      li.className = passed ? 'is-passed' : '';
      const status = document.createElement('span');
      status.className = 'cert-status-label';
      status.textContent = passed ? '✓ Passed' : (results[id] && results[id].attempts ? 'Not passed yet' : 'Not started');
      const link = document.createElement('a');
      link.href = id + '.html';
      link.textContent = 'Module ' + (i + 1) + ': ' + window.HAND_QUIZZES[id].title;
      li.append(link, status);
      list.appendChild(li);
    });
  }
});

/* ── Download as image ──────────────────────────────────────
   Draws the certificate onto a canvas by hand (no external libraries, no
   network requests), at US Letter landscape proportions. */
async function downloadCertificateImage(name, data) {
  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (e) { /* use fallback fonts */ }
  }
  const W = 2200, H = 1700; // 11 x 8.5 in at 200 dpi
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const SANS = "'Inter', 'Helvetica Neue', Arial, sans-serif";
  const SERIF = "'Merriweather', Georgia, 'Times New Roman', serif";
  const NAVY = '#012169', GOLD = '#C99700', TEXT = '#1A1A2E', MID = '#3D4A5C';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = NAVY; ctx.lineWidth = 16;
  ctx.strokeRect(60, 60, W - 120, H - 120);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
  ctx.strokeRect(96, 96, W - 192, H - 192);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const cx = W / 2;

  function text(str, y, font, color, maxWidth) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(str, cx, y, maxWidth);
  }
  function fitFont(str, weight, family, startPx, maxWidth) {
    let px = startPx;
    do {
      ctx.font = weight + ' ' + px + 'px ' + family;
      if (ctx.measureText(str).width <= maxWidth) break;
      px -= 4;
    } while (px > 40);
    return ctx.font;
  }

  text(ORG_SHORT_NAME.toUpperCase(), 250, '800 64px ' + SANS, NAVY);
  text(ORG_FULL_NAME, 310, '500 34px ' + SANS, MID, 1800);
  ctx.fillStyle = GOLD; ctx.fillRect(cx - 120, 350, 240, 6);
  text('Certificate of Completion', 470, '700 92px ' + SERIF, NAVY, 1800);
  text('This certifies that', 570, 'italic 400 42px ' + SERIF, MID);
  text(name, 710, fitFont(name, '700', SERIF, 112, 1760), TEXT);
  ctx.fillStyle = '#DDD8D0'; ctx.fillRect(cx - 700, 750, 1400, 3);
  text(CERT_STATEMENT, 830, '500 42px ' + SANS, TEXT, 1800);

  // Scores table
  const tableX = 420, tableW = W - 840, rowH = 74;
  let y = 920;
  ctx.textAlign = 'left';
  ctx.font = '700 30px ' + SANS; ctx.fillStyle = MID;
  ctx.fillText('MODULE', tableX + 24, y);
  ctx.textAlign = 'right';
  ctx.fillText('BEST QUIZ SCORE', tableX + tableW - 24, y);
  y += 22;
  ctx.fillStyle = NAVY; ctx.fillRect(tableX, y, tableW, 3);
  data.modules.forEach(m => {
    y += rowH;
    ctx.textAlign = 'left'; ctx.font = '600 36px ' + SANS; ctx.fillStyle = TEXT;
    ctx.fillText('Module ' + m.num + ': ' + m.title, tableX + 24, y - 24, tableW - 300);
    ctx.textAlign = 'right'; ctx.font = '800 38px ' + SANS; ctx.fillStyle = NAVY;
    ctx.fillText(m.score + '%', tableX + tableW - 24, y - 24);
    ctx.fillStyle = '#EDEAE4'; ctx.fillRect(tableX, y, tableW, 2);
  });

  // Date + code
  ctx.textAlign = 'center';
  const metaY = y + 110;
  const code = HandCert.makeCertCode(name, data.date, data.scores);
  [[W / 2 - 420, 'COMPLETION DATE', formatLongDate(data.date)], [W / 2 + 420, 'VERIFICATION CODE', code]].forEach(([x, label, value]) => {
    ctx.font = '700 28px ' + SANS; ctx.fillStyle = MID; ctx.fillText(label, x, metaY);
    ctx.font = (label.startsWith('VER') ? '700 48px ui-monospace, Menlo, Consolas, monospace' : '700 46px ' + SANS);
    ctx.fillStyle = TEXT; ctx.fillText(value, x, metaY + 64);
  });

  text('Submit this certificate to ' + CLUB_EMAIL + '.', H - 150, '600 34px ' + SANS, NAVY, 1800);

  const blob = await new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'));
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Duke-HAND-Certificate-' + name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
