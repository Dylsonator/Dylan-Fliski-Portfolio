/* Values represent the divider’s horizontal position, measured from the left.
   The earlier screenshot stays on the left and the current one on the right. */
export function mountComparison(host, label, initial = 50, changed = () => {}) {
  const frame = host.querySelector('.pitFrame');
  frame.insertAdjacentHTML(
    'beforeend',
    `<span class="divider" aria-hidden="true"></span>
   <input type="range" min="0" max="100" value="50" step="1">`,
  );
  frame.insertAdjacentHTML(
    'afterend',
    `<div class="pitControls">
   <button type="button" data-position="100">Before</button>
   <button type="button" data-position="50">Split view</button>
   <button type="button" data-position="0">After</button>
 </div>`,
  );
  const range = frame.querySelector('input'),
    controls = frame.nextElementSibling;
  range.setAttribute('aria-label', label + ' comparison divider');
  const buttons = [...controls.querySelectorAll('button')];
  function render() {
    const x = range.valueAsNumber;
    frame.style.setProperty('--split', x + '%');
    range.setAttribute(
      'aria-valuetext',
      x === 0 ? 'After only' : x === 100 ? 'Before only' : x + '% before, ' + (100 - x) + '% after',
    );
    buttons.forEach((b) =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.position) === x)),
    );
    changed(x);
  }
  const set = (x) => {
    range.value = x;
    render();
  };
  range.oninput = render;
  for (const button of buttons) button.onclick = () => set(button.dataset.position);
  let pointer, gesture;
  function horizontal(e, tap = false) {
    if (!gesture) return true;
    if (!gesture.axis) {
      const dx = Math.abs(e.clientX - gesture.x),
        dy = Math.abs(e.clientY - gesture.y);
      if (Math.max(dx, dy) < 6) return tap;
      gesture.axis = dx >= dy ? 'x' : 'y';
    }
    return gesture.axis === 'x';
  }
  function follow(e) {
    const { left, width } = frame.getBoundingClientRect();
    if (width) set(Math.round((100 * (e.clientX - left)) / width));
  }
  frame.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    e.preventDefault();
    range.focus({ preventScroll: true });
    pointer = e.pointerId;
    frame.setPointerCapture(pointer);
    gesture = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY } : null;
    if (!gesture) follow(e);
  });
  function reset(e) {
    if (pointer === e.pointerId) {
      pointer = undefined;
      gesture = null;
    }
  }
  frame.addEventListener('pointermove', (e) => {
    if (e.pointerId === pointer && horizontal(e)) follow(e);
  });
  frame.addEventListener('pointerup', (e) => {
    if (e.pointerId === pointer && horizontal(e, true)) follow(e);
    reset(e);
  });
  frame.addEventListener('pointercancel', reset);
  frame.addEventListener('lostpointercapture', reset);
  set(initial);
}
