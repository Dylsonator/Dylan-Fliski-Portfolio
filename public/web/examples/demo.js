const all = (selector) => Array.from(document.querySelectorAll(selector));
function filter() {
  const category = document.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'All';
  const query = document.querySelector('input[type=search]')?.value.toLowerCase().trim() || '';
  let count = 0;
  for (const item of all('[data-category]')) {
    item.hidden = (category !== 'All' && category !== item.dataset.category) || !item.textContent.toLowerCase().includes(query);
    if (!item.hidden) count++;
  }
  const result = document.querySelector('#results');
  if (result) result.textContent = count + (count === 1 ? ' result' : ' results');
}
for (const button of all('[data-filter]')) button.onclick = () => {
  for (const option of all('[data-filter]')) option.setAttribute('aria-pressed',String(option === button));
  filter();
};
document.querySelector('input[type=search]')?.addEventListener('input',filter);
const viewer = document.querySelector('dialog');
if (viewer) {
  let current;
  const show = button => {
    current = button;
    const original = button.querySelector('img');
    const large = viewer.querySelector('img');
    large.src = original.src;
    large.alt = original.alt;
    viewer.querySelector('p').textContent = button.dataset.photo;
    const single = all('figure:not([hidden]) [data-photo]').length < 2;
    for (const control of all('[data-step]')) control.disabled = single;
  };
  const move = step => {
    const photos = all('figure:not([hidden]) [data-photo]');
    show(photos[(photos.indexOf(current) + step + photos.length) % photos.length]);
  };
  for (const button of all('[data-photo]')) button.onclick = () => { show(button); viewer.showModal(); };
  for (const button of all('[data-step]')) button.onclick = () => move(Number(button.dataset.step));
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}
for (const button of all('.save-piece')) button.onclick = () => {
  const saved = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? 'Remove from shortlist' : 'Save to shortlist';
  const names = all('.save-piece[aria-pressed=true]').map(item => item.closest('article').querySelector('h3').textContent);
  document.querySelector('.shortlist p').textContent = names.join(' · ') || 'Save pieces here as you browse.';
};
const nextSteps = {
  'Tile repair': 'For an assessment, note where the tile slipped and whether there is staining indoors.',
  'Roof renewal': 'Start the survey brief with the age of the covering and which slopes need attention.',
  'Gutter repair': 'Note which elevation overflows and when the problem first appeared.',
  'Quarterly plan': 'Agenda: review commitments, identify capacity gaps and agree three priorities for the quarter.',
  'Process review': 'Agenda: map one recurring delay, identify its owner and choose a change to test.',
};
for (const form of all('form')) form.addEventListener('submit', event => {
  event.preventDefault();
  const choices = [...form.querySelectorAll('select')].map(s=>s.value);
  form.querySelector('output').textContent = form.dataset.result + ' · ' + choices.join(' / ') + '. ' + (nextSteps[choices[0]] || '') + ' Simulation only.';
});
const treatment = new URLSearchParams(location.search).get('treatment');
const appointment = document.querySelector('.salon form select');
if (appointment && ['cut','colour'].includes(treatment)) {
  appointment.value = treatment === 'cut' ? 'Cut & finish · £48' : 'Colour consultation · £20';
}
for (const form of all('form')) form.addEventListener('change', () => {
  form.querySelector('output').textContent = '';
});
