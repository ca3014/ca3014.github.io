// The complete directory is in the HTML. Search and deep links enhance it.
const subjects = Array.from(document.querySelectorAll('.subjects details'));
const tools = document.querySelector('.tools');
const input = tools.querySelector('input');
const statusLine = tools.querySelector('[role="status"]');
const toggle = document.getElementById('toggle');
const empty = document.querySelector('.empty');
const keywords = subjects.map(item => item.textContent.toLowerCase());
let beforeSearch;

function visibleSubjects() {
  return subjects.filter(item => !item.hidden);
}

function updateControls() {
  const visible = visibleSubjects();
  const count = visible.length;
  statusLine.textContent = count + (count === 1 ? ' subject' : ' subjects');
  empty.hidden = count > 0;
  toggle.hidden = count === 0;
  toggle.textContent = visible.every(item => item.open) ? 'Collapse all' : 'Expand all';
}

function filter() {
  const query = input.value.trim().toLowerCase();
  if (query && !beforeSearch) beforeSearch = subjects.map(item => item.open);
  const terms = query.split(/\s+/);
  subjects.forEach((item, i) => {
    item.hidden = !terms.every(term => keywords[i].includes(term));
    if (query) item.open = !item.hidden;
    else if (beforeSearch) item.open = beforeSearch[i];
  });
  if (!query) beforeSearch = undefined;
  updateControls();
}

function revealSubject() {
  const item = subjects.find(subject => '#' + subject.id === location.hash);
  if (!item) return;
  input.value = '';
  filter();
  item.open = true;
  item.scrollIntoView({ block: 'start' });
}

input.addEventListener('input', filter);
document.getElementById('clear').addEventListener('click', () => {
  input.value = '';
  filter();
  input.focus();
});
toggle.addEventListener('click', () => {
  const visible = visibleSubjects();
  const expand = visible.some(item => !item.open);
  visible.forEach(item => { item.open = expand; });
  updateControls();
});
subjects.forEach(item => item.addEventListener('toggle', updateControls));
window.addEventListener('hashchange', revealSubject);
tools.hidden = false;
filter();
revealSubject();
