const query = new URLSearchParams(location.search);
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('input[type=search]');
const diet = document.querySelector('#diet');
const reset = document.querySelector('[data-reset]');

function filterItems() {
  const category = filters.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.filter;
  const term = search?.value.toLowerCase().trim() || '';
  let count = 0;
  for (const item of document.querySelectorAll('[data-category]')) {
    const dietMatches = !diet || diet.value === 'All' || item.dataset.diet === diet.value ||
      (diet.value === 'Vegetarian' && item.dataset.diet === 'Plant-based');
    item.hidden = (category !== 'All' && category !== item.dataset.category) ||
      !dietMatches || !item.textContent.toLowerCase().includes(term);
    if (!item.hidden) count++;
  }
  document.querySelector('#results').textContent = count === 1 ? '1 result' : count + ' results';
  if (reset) reset.hidden = count > 0;
}
for (const button of filters) {
  button.onclick = () => {
    for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
    filterItems();
  };
}
search?.addEventListener('input', filterItems);
diet?.addEventListener('change', filterItems);
if (filters.length) filterItems();
if (reset) reset.onclick = () => { if (search) search.value = ''; if (diet) diet.value = 'All'; filters[0].click(); filters[0].focus(); };

const viewer = document.querySelector('#viewer');
if (viewer) {
  let current;
  let opener;
  const available = () => [...document.querySelectorAll('figure:not([hidden]) [data-photo]')];
  function display(frame) {
    current = frame;
    const frames = available();
    const photo = viewer.querySelector('img');
    photo.src = frame.href;
    photo.alt = frame.querySelector('img').alt;
    viewer.querySelector('p').textContent = frame.dataset.title + ' · ' + frame.dataset.series + ' · ' +
      (frames.indexOf(frame) + 1) + ' of ' + frames.length;
    viewer.querySelector('#print-frame').href = '../print-enquiry/?frame=' + frame.dataset.photo;
    for (const step of viewer.querySelectorAll('[data-step]')) step.disabled = frames.length < 2;
  }
  function open(frame) {
    opener = frame;
    display(frame);
    viewer.showModal();
  }
  function move(direction) {
    const frames = available();
    display(frames[(frames.indexOf(current) + direction + frames.length) % frames.length]);
  }
  for (const frame of available()) frame.onclick = event => {event.preventDefault(); open(frame);};
  for (const step of viewer.querySelectorAll('[data-step]')) step.onclick = () => move(Number(step.dataset.step));
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.addEventListener('close', () => opener?.focus({preventScroll:true}));
  viewer.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  const deepFrame = document.getElementById(location.hash.slice(1));
  if (deepFrame?.matches('[data-photo]')) open(deepFrame);
}
const planner = document.querySelector('[data-planner]');
if (planner) {
  const fields = planner.elements;
  const output = planner.querySelector('output');
  const availability = document.querySelector('#availability');
  const print = document.querySelector('[data-print]');
  const site = document.body.className;
  const label = name => fields.namedItem(name).selectedOptions[0]?.textContent;
  for (const field of planner.querySelectorAll('select')) {
    const value = query.get(field.name);
    if ([...field.options].some(option => option.value === value)) field.value = value;
  }
  function updateSlots() {
    if (!availability) return;
    const slot = fields.namedItem('slot');
    const previous = slot.value;
    let times = [];
    let note = '';
    if (site === 'hospitality') {
      const date = fields.namedItem('date').value;
      const party = fields.namedItem('party').value;
      if (!date || !party) note = 'Choose a date and party size for sample availability.';
      else if ([0,1].includes(new Date(date+'T12:00:00').getDay())) note = 'Closed that day. Try Tuesday to Saturday.';
      else {
        times = party === 'Six' ? ['12:00','13:30'] : ['09:00','10:30','12:00'];
        note = '11:30 is full. Choose another time below.';
      }
    } else {
      const stylist = fields.namedItem('stylist').value;
      const treatment = fields.namedItem('treatment').value;
      if (stylist && treatment) {
        times = stylist === 'eden' ? ['Wednesday 10:00','Friday 14:00'] : ['Tuesday 09:00','Thursday 11:00'];
        if (treatment === 'colour') times.push(stylist === 'eden' ? 'Friday 16:30' : 'Thursday 15:30');
        note = label('treatment') + ' with ' + label('stylist') + '. Other sample slots are unavailable.';
      } else note = 'Choose a treatment and stylist to see their sample diary.';
    }
    slot.replaceChildren(new Option('Choose a time',''),...times.map(time => new Option(time,time)));
    if (times.includes(previous)) slot.value = previous;
    slot.disabled = !times.length;
    planner.querySelector('button').disabled = !times.length;
    availability.textContent = note;
  }
  updateSlots();
  planner.addEventListener('change', event => {
    output.textContent = '';
    if (print) print.hidden = true;
    if (event.target.name !== 'slot') updateSlots();
  });
  planner.addEventListener('submit', event => {
    event.preventDefault();
    const value = name => fields.namedItem(name).value;
    let message;
    if (site === 'trades') {
      const advice = {tile:'Review the slipped slate and adjacent fixings.',renewal:'Review the covering, ventilation and adjoining slopes.',gutter:'Check the outlet, fall and joint above the staining.'};
      message = label('work')+' · '+value('property')+'. '+(value('area') === 'Outside sample area' ?
        'Outside this example service area. Keep the symptom notes for a local surveyor.' : advice[value('work')]+' Have a ground-level photo and the approximate roof age ready.');
    } else if (site === 'consultancy') {
      message = label('focus')+' · '+value('meeting')+'. '+(value('focus')==='quarter'?'Agenda: map capacity, choose three commitments, assign owners and set a review date.':'Agenda: trace one delayed decision, identify the queue and agree one approval threshold to test.');
    } else if (site === 'photography') message = label('frame')+' · '+value('size')+'. A natural-white matte print with a border.';
    else if (site === 'hospitality') message = 'Table request for '+value('party').toLowerCase()+' on '+value('date')+' at '+value('slot')+'.';
    else message = label('treatment')+' with '+label('stylist')+' · '+value('slot')+'. Bring a reference and your usual hair routine.';
    output.textContent = 'Simulation only. '+message;
    if (print) print.hidden = false;
  });
  if (print) print.onclick = () => window.print();
}
const focusPaper = query.get('focus');
if (['delay','quarter'].includes(focusPaper)) document.querySelector('article#'+focusPaper)?.scrollIntoView();
