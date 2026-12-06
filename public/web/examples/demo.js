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
for (const button of all('[data-photo]')) button.onclick = () => {
  const dialog = document.querySelector('dialog');
  const img = dialog.querySelector('img'); img.src = button.querySelector('img').src; img.alt = button.querySelector('img').alt;
  dialog.querySelector('p').textContent = button.dataset.photo; dialog.showModal();
};
document.querySelector('dialog button')?.addEventListener('click',()=>document.querySelector('dialog').close());
for (const form of all('form')) form.addEventListener('submit', event => {
  event.preventDefault();
  const choices = [...form.querySelectorAll('select')].map(s=>s.value);
  form.querySelector('output').textContent = form.dataset.result + ' · ' + choices.join(' / ') + '. Simulation only.';
});
for (const button of all('[data-version]')) button.onclick = () => {
  for(const panel of all('[data-panel]')) panel.hidden = panel.dataset.panel !== button.dataset.version;
  for(const option of all('[data-version]')) option.setAttribute('aria-pressed',String(option===button));
};
document.querySelector('#size')?.addEventListener('change',event=>document.querySelector('.viewport').className='viewport '+event.target.value);
