const key = 'fair-play-prototype-v1';
const roles = { teen: 'Nastolatek', parent: 'Rodzic' };
const labels = { agreement: 'Do uzgodnienia', ready: 'Gotowe do startu', started: 'W trakcie', review: 'Do sprawdzenia', revision: 'Do poprawki', done: 'Zaliczone' };
const currency = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' });
const clock = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' });
const app = document.querySelector('#app');
let role = 'teen';

function initialTasks() {
  return [
    { id: 'study', title: 'Matematyka po szkole', start: '16:30', end: '17:00', step: 'Otwórz zeszyt i przeczytaj pierwsze polecenie.', criterion: 'Rozwiąż trzy zadania z dzisiejszej lekcji.', cents: 0 },
    { id: 'extra', title: 'Dodatkowe zakupy', start: '17:30', end: '18:30', step: 'Zabierz listę zakupów i torbę.', criterion: 'Kup produkty z listy i odłóż je na miejsce.', cents: 1000 }
  ].map(task => ({ ...task, version: 1, approvals: { parent: true, teen: false }, status: 'agreement', startedAt: null, feedback: '' }));
}

function read() {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : initialTasks();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function card(task) {
  const { id, status, approvals } = task;
  const actions = [];
  if (status === 'agreement' && !approvals[role]) actions.push(['agree', 'Potwierdzam warunki']);
  if (role === 'teen' && status === 'ready') actions.push(['start', 'Zaczynam']);
  if (role === 'teen' && ['started', 'revision'].includes(status)) actions.push(['submit', 'Zgłoś wykonanie']);
  if (role === 'parent' && status === 'review') actions.push(['accept', 'Zalicz wykonanie']);
  return `<article class="card" data-task="${id}">
    <div class="card-head"><span class="muted">${task.cents ? 'Zadanie dodatkowe' : 'Po szkole'}</span><span class="tag">${labels[status]}</span></div>
    <h2>${task.title}</h2>
    <dl><dt>Pora startu</dt><dd>${task.start}</dd><dt>Termin</dt><dd>${task.end}</dd><dt>Pierwszy krok</dt><dd>${escapeHtml(task.step)}</dd><dt>Kryterium</dt><dd>${task.criterion}</dd><dt>Stawka</dt><dd>${currency.format(task.cents / 100)}</dd></dl>
    <div class="consent">Wersja ${task.version} · Rodzic: ${approvals.parent ? 'potwierdzono' : 'oczekuje'} · Nastolatek: ${approvals.teen ? 'potwierdzono' : 'oczekuje'}</div>
    ${task.startedAt ? `<p>Faktyczny start <strong>${clock.format(new Date(task.startedAt))}</strong></p>` : ''}
    ${task.feedback ? `<p>Uwaga rodzica: ${escapeHtml(task.feedback)}</p>` : ''}
    <div class="actions">${actions.map(([action, label]) => `<button class="primary" data-action="${action}">${label}</button>`).join('')}</div>
    ${['agreement', 'ready'].includes(status) ? `<details><summary>Zaproponuj zmianę godziny</summary><form data-action="change"><label>Nowa pora rozpoczęcia<input name="start" type="time" value="${task.start}" required></label><button>Zaproponuj i potwierdź swoją zgodę</button></form></details>` : ''}
    ${role === 'parent' && status === 'review' ? '<details><summary>Odeślij do poprawki</summary><form data-action="return"><label>Czego brakuje według ustalonego kryterium?<textarea name="feedback" required maxlength="250"></textarea></label><button>Odeślij</button></form></details>' : ''}
  </article>`;
}

function render(message = '') {
  const tasks = read();
  const total = tasks.reduce((sum, task) => sum + (task.status === 'done' ? task.cents : 0), 0);
  document.querySelectorAll('[data-role]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.role === role)));
  app.innerHTML = `<section class="hero"><h1>${role === 'teen' ? 'Plan po szkole' : 'Plan i rozliczenia'}</h1><p>${role === 'teen' ? 'Sprawdź porę startu i zrób pierwszy krok.' : 'Uzgodnij warunki i sprawdź zgłoszone zadania.'}</p></section>
  <div id="status" role="status">${escapeHtml(message)}</div>
  <section class="grid"><div class="card wallet"><span>Rozliczone kieszonkowe</span><strong>${currency.format(total / 100)}</strong></div>${tasks.map(card).join('')}</section>`;
}

function update(element, action, data) {
  const tasks = read();
  const task = tasks.find(item => item.id === element.closest('[data-task]').dataset.task);
  const { status } = task;
  let message;
  switch (action) {
    case 'agree':
      if (status !== 'agreement' || task.approvals[role]) return;
      task.approvals[role] = true;
      if (Object.values(task.approvals).every(Boolean)) task.status = 'ready';
      message = task.status === 'ready' ? 'Obie strony potwierdziły. Można zacząć.' : 'Zapisano Twoją zgodę.';
      break;
    case 'change': {
      if (!['agreement', 'ready'].includes(status)) return;
      const start = data.get('start');
      if (!/^\d{2}:\d{2}$/.test(start) || start >= task.end || start === task.start) {
        const input = element.elements.start;
        input.setCustomValidity('Wybierz inną godzinę wcześniejszą niż termin zakończenia.');
        input.reportValidity();
        return;
      }
      task.start = start;
      task.version += 1;
      task.approvals = { parent: role === 'parent', teen: role === 'teen' };
      task.status = 'agreement';
      message = 'Druga strona musi potwierdzić nową godzinę.';
      break;
    }
    case 'start':
      if (role !== 'teen' || status !== 'ready') return;
      task.startedAt = new Date().toISOString();
      task.status = 'started';
      message = 'Zapisano godzinę startu.';
      break;
    case 'submit':
      if (role !== 'teen' || !['started', 'revision'].includes(status)) return;
      task.status = 'review';
      message = 'Zgłoszenie czeka na decyzję rodzica.';
      break;
    case 'return':
      if (role !== 'parent' || status !== 'review') return;
      task.feedback = data.get('feedback').trim();
      if (!task.feedback) return;
      task.status = 'revision';
      message = 'Zadanie wróciło do poprawki.';
      break;
    case 'accept':
      if (role !== 'parent' || status !== 'review') return;
      task.status = 'done';
      message = 'Zadanie zaliczone.';
      break;
    default:
      return;
  }
  localStorage.setItem(key, JSON.stringify(tasks));
  const id = task.id;
  render(message);
  const cardHeading = app.querySelector(`[data-task="${id}"] h2`);
  cardHeading.tabIndex = -1;
  cardHeading.focus();
}

document.querySelector('.roles').addEventListener('click', event => {
  const button = event.target.closest('[data-role]');
  if (!button) return;
  role = button.dataset.role;
  render();
});
app.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (button) update(button, button.dataset.action);
});
app.addEventListener('submit', event => {
  event.preventDefault();
  update(event.target, event.target.dataset.action, new FormData(event.target));
});
app.addEventListener('input', event => event.target.setCustomValidity?.(''));
document.querySelector('#reset').addEventListener('click', () => {
  if (!confirm('Przywrócić początkowe zadania i saldo?')) return;
  localStorage.removeItem(key);
  render('Przywrócono scenariusz demonstracyjny.');
});
window.addEventListener('storage', event => {
  if (event.key === key || event.key === null) render();
});
render();
