'use strict';
// O catálogo é HTML: permanece legível sem JavaScript. O filtro apenas organiza a visualização.
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#navigation');
menu?.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  nav.classList.toggle('open', expanded);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu?.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) {
    menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); menu.focus();
  }
});
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const input = document.querySelector('#exam-search');
const rows = [...document.querySelectorAll('#exam-list li')];
const filters = [...document.querySelectorAll('[data-filter]')];
const more = document.querySelector('#show-more');
let selected = 'Todos';
let expanded = false;
function renderExams() {
  if (!input) return;
  const query = normalize(input.value.trim());
  const matching = rows.filter(row => (selected === 'Todos' || row.dataset.category === selected) && normalize(row.querySelector('.exam-name').textContent).includes(query));
  const limit = expanded || query ? matching.length : 12;
  const visible = new Set(matching.slice(0, limit));
  rows.forEach(row => { row.hidden = !visible.has(row); });
  const count = matching.length;
  document.querySelector('#results-count').textContent = `${count} ${count === 1 ? 'exame encontrado' : 'exames encontrados'} · ${Math.min(count, limit)} em exibição`;
  document.querySelector('#no-results').hidden = count > 0;
  more.hidden = count <= 12 || Boolean(query);
  more.textContent = expanded ? 'Mostrar menos exames' : `Ver todos os ${count} exames`;
  filters.forEach(button => {
    const active = button.dataset.filter === selected;
    button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
  });
}
filters.forEach(button => button.addEventListener('click', () => { selected = button.dataset.filter; expanded = false; renderExams(); }));
input?.addEventListener('input', renderExams);
more?.addEventListener('click', () => {
  expanded = !expanded; renderExams();
  if (!expanded) document.querySelector('#catalogo').scrollIntoView({block:'start'});
});
document.querySelectorAll('.feature[data-category]').forEach(card => card.addEventListener('click', () => {
  selected = card.dataset.category; expanded = false; input.value = ''; renderExams();
}));
renderExams();
document.querySelector('#load-map')?.addEventListener('click', () => {
  // O Google Maps só recebe uma conexão após a ação explícita do visitante.
  const iframe = document.createElement('iframe');
  iframe.src = 'https://maps.google.com/maps?q=Av.%20Gustavo%20Chiozzi%2071%20Jau%20SP&output=embed';
  iframe.title = 'Localização da Alpale: Av. Gustavo Chiozzi, 71, Jardim Netinho Prado, Jaú/SP';
  iframe.referrerPolicy = 'no-referrer';
  iframe.allowFullscreen = true;
  document.querySelector('#map-panel').replaceChildren(iframe);
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
