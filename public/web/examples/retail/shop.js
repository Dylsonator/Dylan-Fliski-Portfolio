import {products} from './catalogue.js';

const key = 'shelf-fold-selection-v1';
let state = {saved:[], cart:[]};
try {
  const previous = JSON.parse(localStorage.getItem(key));
  if (previous) {
    state.saved = [...new Set((previous.saved || []).filter(id => Object.hasOwn(products,id)))];
    state.cart = (previous.cart || []).filter(line => products[line.id]?.variants.includes(line.variant) && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 99);
  }
} catch { /* The current page can still keep a selection when storage is unavailable. */ }

function save() {
  try {localStorage.setItem(key, JSON.stringify(state));}
  catch {document.querySelector('#cart-status')?.append(' Storage unavailable: selections last for this page only.');}
}
function action(label, callback) {
  const element = document.createElement('button');
  element.type = 'button'; element.textContent = label; element.onclick = callback;
  return element;
}
function productLink(id) {
  const element = document.createElement('a');
  element.href = '/web/examples/retail/objects/'+id+'/'; element.textContent = products[id].name;
  return element;
}
function toggle(id) {
  state.saved = state.saved.includes(id) ? state.saved.filter(item => item !== id) : [...state.saved,id];
  save(); render();
}
function render() {
  for (const button of document.querySelectorAll('[data-save]')) {
    const saved = state.saved.includes(button.dataset.save);
    button.setAttribute('aria-pressed', String(saved));
    button.textContent = saved ? 'Remove from saved' : 'Save piece';
    button.onclick = () => toggle(button.dataset.save);
  }
  const saved = document.querySelector('#saved-list');
  if (!saved) return;
  const cart = document.querySelector('#cart-list');
  const section = (node, title, empty) => {
    const h = document.createElement('h2'); h.textContent = title; node.replaceChildren(h);
    if (empty) {const p = document.createElement('p'); p.textContent = empty; node.append(p);}
  };
  section(saved,'Saved pieces',state.saved.length ? '' : 'Your saved shelf is empty.');
  for (const id of state.saved) {
    const row = document.createElement('p');
    row.append(productLink(id),action('Remove '+products[id].name,() => toggle(id))); saved.append(row);
  }
  section(cart,'Sample basket',state.cart.length ? '' : 'Your basket is empty.');
  let total = 0;
  for (const line of state.cart) {
    const row = document.createElement('p');
    const item = products[line.id];
    total += item.price * line.qty;
    function change(delta) {
      line.qty = Math.min(99,line.qty+delta);
      state.cart = state.cart.filter(line => line.qty > 0);
      document.querySelector('#cart-status').textContent = '';
      save(); render();
      const target = [...cart.querySelectorAll('button')].find(b=>b.textContent === (delta===1?'Add one ':'Remove one ')+item.name);
      (target || document.querySelector('a[href$="/collection/"]'))?.focus();
    }
    row.append(productLink(line.id),' · '+line.variant+' · '+line.qty+' × £'+item.price+' ',
      action('Remove one '+item.name,()=>change(-1)),action('Add one '+item.name,()=>change(1)));
    cart.append(row);
  }
  const subtotal = document.createElement('strong'); subtotal.textContent = 'Subtotal £'+total; cart.append(subtotal);
  const checkout = document.querySelector('[data-checkout]'); checkout.disabled = !state.cart.length;
  checkout.onclick = () => {document.querySelector('#cart-status').textContent='Simulation only. Sample order total £'+total+'. No order was placed.';};
}
for (const form of document.querySelectorAll('[data-cart-add]')) form.onsubmit = event => {
  event.preventDefault();
  const id = form.dataset.cartAdd, variant = form.elements.variant.value;
  const line = state.cart.find(item => item.id === id && item.variant === variant);
  if (line) line.qty = Math.min(99,line.qty+1);
  else state.cart.push({id,variant,qty:1});
  document.querySelector('#cart-status').textContent = products[id].name+' · '+variant+' added to the sample basket.';
  save(); render();
  const drawer = document.querySelector('#basket-drawer');
  drawer.querySelector('p').textContent = products[id].name+' · '+variant+' · Sample subtotal £'+state.cart.reduce((sum, entry) => sum+products[entry.id].price*entry.qty,0);
  drawer.showModal();
};
render();

const drawer = document.querySelector('#basket-drawer');
if (drawer) drawer.querySelector('button').onclick = () => drawer.close();
