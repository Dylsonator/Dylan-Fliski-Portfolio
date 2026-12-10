export type AmbientVariant = 'contour' | 'lattice' | 'wave' | 'cinematic' | 'signal' | 'horizon';
export type AmbientTheme = 'web' | 'games';

const control = 'a[href],button:not(:disabled),summary,input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[role="button"]';
const surface = '[data-ambient-surface],details';
const profiles = {
  contour: { reach: 122, lines: 6, spacing: 23, bend: 27, particles: 9, slope: .14 },
  lattice: { reach: 108, lines: 6, spacing: 21, bend: 24, particles: 11, slope: 0 },
  wave: { reach: 135, lines: 7, spacing: 25, bend: 32, particles: 9, slope: -.16 },
  cinematic: { reach: 170, lines: 8, spacing: 22, bend: 51, particles: 24, slope: -.22 },
  signal: { reach: 150, lines: 8, spacing: 20, bend: 43, particles: 21, slope: 0 },
  horizon: { reach: 180, lines: 8, spacing: 25, bend: 47, particles: 17, slope: -.12 },
} satisfies Record<AmbientVariant, object>;

type Point = { x: number; y: number };
type Bounds = { x: number; y: number; w: number; h: number };
type Source = { level: number; bounds?: Bounds; shove: number };
type Pulse = { element: Element; bounds: Bounds; start: number; power: number };
let carriedPulse: { time: number; theme: AmbientTheme; rect: DOMRect } | undefined;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

function around(x: number, y: number, box: Bounds, side: number, gap: number, reach: number) {
  const cx = clamp(x, box.x, box.x + box.w);
  const cy = clamp(y, box.y, box.y + box.h);
  const distance = Math.hypot(x - cx, y - cy);
  const weight = Math.max(0, 1 - distance / reach) ** 2;
  const edge = side < 0 ? box.y - gap : box.y + box.h + gap;
  return y + (edge - y) * weight;
}

export function connectAmbient(canvas: HTMLCanvasElement, section: HTMLElement, theme: AmbientTheme, variant: AmbientVariant) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const ctx: CanvasRenderingContext2D = context;
  const sceneStyle = canvas.parentElement?.style;
  const profile = profiles[variant];
  const games = theme === 'games';
  const ink = games ? '255,120,158' : '27,123,95';
  const accent = games ? '255,187,145' : '40,149,126';
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const sources = new Map<Element, Source>();
  let pulses: Pulse[] = [];
  let hovered: Element | null = null;
  let focused: Element | null = null;
  let pointer: Point | null = null;
  let frame = 0;
  let visible = true;
  let last = 0;

  const targetFor = (target: EventTarget | null) => {
    if (!(target instanceof Element) || target.closest('.df-has-ambient') !== section) return null;
    const targetSurface = target.closest(surface);
    const targetControl = target.closest(control);
    return targetSurface && section.contains(targetSurface) ? targetSurface :
      targetControl && section.contains(targetControl) ? targetControl : null;
  };

  const bounds = (item: DOMRect, scene: DOMRect): Bounds => ({
    x: item.left - scene.left, y: item.top - scene.top, w: item.width, h: item.height,
  });

  function measure(element: Element, scene: DOMRect): Bounds {
    const box = element.getBoundingClientRect();
    const expansion = element.querySelector('[data-ambient-expansion]');
    if (!expansion || getComputedStyle(expansion).visibility !== 'visible') return bounds(box, scene);
    const extra = expansion.getBoundingClientRect();
    const x = Math.min(box.left, extra.left);
    const y = Math.min(box.top, extra.top);
    return { x: x - scene.left, y: y - scene.top, w: Math.max(box.right, extra.right) - x,
      h: Math.max(box.bottom, extra.bottom) - y };
  }

  function draw(time: number) {
    frame = 0;
    if (preference.matches || !visible || document.hidden) return;
    const scene = canvas.getBoundingClientRect();
    const w = scene.width;
    const h = scene.height;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.5, 2600 / Math.max(w, h), Math.sqrt(2_200_000 / (w * h)));
    const pixelWidth = Math.max(1, Math.round(w * ratio));
    const pixelHeight = Math.max(1, Math.round(h * ratio));
    const delta = last ? Math.min(40, time - last) : 16;
    last = time;

    // Read all geometry before painting. Transforms and animated expansion are included.
    const active: { box: Bounds; level: number; shove: number; hovered: boolean }[] = [];
    for (const [element, source] of sources) {
      const held = section.contains(element) && (element === hovered || element === focused);
      source.level += ((held ? 1 : 0) - source.level) * (1 - Math.exp(-delta / (held ? 85 : 150)));
      if (!held && source.level < .015) {
        sources.delete(element);
        continue;
      }
      if (section.contains(element)) {
        const box = measure(element, scene);
        const previous = source.bounds;
        if (previous) {
          source.shove += clamp((Math.abs(box.x - previous.x) + Math.abs(box.y - previous.y) +
            Math.abs(box.w - previous.w) + Math.abs(box.h - previous.h)) * .38, 0, 8);
        }
        source.bounds = box;
      }
      source.shove = Math.min(source.shove, 22) * Math.exp(-delta / 180);
      if (source.bounds) active.push({ box: source.bounds, level: source.level, shove: source.shove, hovered: element === hovered });
    }
    const lifetime = games ? 860 : 690;
    pulses = pulses.filter(pulse => time - pulse.start < lifetime);
    for (const pulse of pulses) {
      if (pulse.element !== canvas && section.contains(pulse.element)) pulse.bounds = measure(pulse.element, scene);
    }

    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    ctx.setTransform(pixelWidth / w, 0, 0, pixelHeight / h, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cursor = pointer && { x: pointer.x - scene.left, y: pointer.y - scene.top };
    const reach = profile.reach * (w < 580 ? .72 : 1);
    for (const { box, level, shove, hovered: isHovered } of active) {
      const localCursor = isHovered ? cursor : null;
      const centre = box.x + box.w / 2;
      const extent = Math.min(w, box.w + reach * 2);
      const start = Math.max(0, centre - extent / 2);
      const end = Math.min(w, centre + extent / 2);
      if (end <= start || !box.w || box.y > h + reach || box.y + box.h < -reach) continue;
      const gradient = ctx.createLinearGradient(start, 0, end, 0);
      gradient.addColorStop(0, `rgba(${ink},0)`);
      gradient.addColorStop(.22, `rgba(${ink},${level * (games ? .61 : .43)})`);
      gradient.addColorStop(.78, `rgba(${ink},${level * (games ? .59 : .41)})`);
      gradient.addColorStop(1, `rgba(${ink},0)`);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = games ? 1.35 : 1.05;
      for (const side of [-1, 1]) {
        const edge = side < 0 ? box.y : box.y + box.h;
        for (let line = 0; line < profile.lines / 2; line++) {
          ctx.beginPath();
          for (let step = 0; step <= 32; step++) {
            const x = start + (end - start) * step / 32;
            const gap = 7 + line * 9;
            const y = edge + side * (18 + line * profile.spacing + shove) +
              (x - centre) * profile.slope + Math.sin(x / 100 + time / 1100 + line) * (games ? 9 : 5);
            const drawn = around(x, y, box, side, gap, reach);
            const force = localCursor ? Math.exp(-Math.hypot(x - localCursor.x, y - localCursor.y) / (reach * .68)) : 0;
            const moved = y + (drawn - y) * level - side * force * profile.bend * level;
            const clear = x >= box.x && x <= box.x + box.w ?
              (side < 0 ? Math.min(moved, edge - gap) : Math.max(moved, edge + gap)) : moved;
            if (step === 0) ctx.moveTo(x, clear);
            else ctx.lineTo(x, clear);
          }
          ctx.stroke();
        }
      }
      // Side channels keep the response visible in narrow card gutters.
      const top = Math.max(0, box.y - reach);
      const bottom = Math.min(h, box.y + box.h + reach);
      if (bottom > top) {
        const sideGradient = ctx.createLinearGradient(0, top, 0, bottom);
        sideGradient.addColorStop(0, `rgba(${ink},0)`);
        sideGradient.addColorStop(.23, `rgba(${ink},${level * (games ? .52 : .40)})`);
        sideGradient.addColorStop(.77, `rgba(${ink},${level * (games ? .52 : .40)})`);
        sideGradient.addColorStop(1, `rgba(${ink},0)`);
        ctx.strokeStyle = sideGradient;
        for (const side of [-1, 1]) {
          const edge = side < 0 ? box.x : box.x + box.w;
          for (let lane = 0; lane < 2; lane++) {
            ctx.beginPath();
            for (let step = 0; step <= 22; step++) {
              const y = top + (bottom - top) * step / 22;
              const gap = 7 + lane * 8;
              const x = edge + side * (gap + 4 + shove * .4 +
                Math.sin(y / 68 + time / 750 + lane) * (games ? 5 : 3));
              const draw = localCursor ? Math.exp(-Math.abs(y - localCursor.y) / reach) * 5 : 0;
              const flowX = x - side * draw * level;
              if (step === 0) ctx.moveTo(flowX, y);
              else ctx.lineTo(flowX, y);
            }
            ctx.stroke();
          }
        }
      }
      // Moving points converge towards the live edge and then pass around it.
      for (let i = 0; i < profile.particles; i++) {
        const side = i % 2 ? 1 : -1;
        const phase = (time / (games ? 1650 : 3050) + i * .618) % 1;
        const x = start + (end - start) * phase;
        const edge = side < 0 ? box.y : box.y + box.h;
        const y = edge + side * (15 + (i % 5) * 11 + shove + Math.sin(phase * Math.PI) * 8);
        const attracted = around(x, y, box, side, 6, reach);
        const drift = localCursor ? Math.exp(-Math.abs(x - localCursor.x) / reach) * 10 : 0;
        ctx.fillStyle = `rgba(${accent},${level * Math.sin(phase * Math.PI) * (games ? .86 : .64)})`;
        const pointY = y + (attracted - y - side * drift) * level;
        ctx.beginPath();
        if (variant === 'lattice') {
          ctx.moveTo(x, pointY - 3);
          ctx.lineTo(x + 3, pointY);
          ctx.lineTo(x, pointY + 3);
          ctx.lineTo(x - 3, pointY);
          ctx.closePath();
        } else {
          ctx.arc(x, pointY, games ? 2 + i % 2 : 1.6, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      if (games) {
        const sweep = (time / (variant === 'signal' ? 1750 : 2350)) % 1;
        const x = box.x + box.w * sweep;
        ctx.strokeStyle = `rgba(${accent},${Math.sin(sweep * Math.PI) * level * .66})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, box.y - 34 - shove);
        ctx.lineTo(x, box.y - 5);
        ctx.moveTo(x, box.y + box.h + 5);
        ctx.lineTo(x, box.y + box.h + 34 + shove);
        ctx.stroke();
      }
    }
    for (const { bounds: box, start, power } of pulses) {
      const progress = clamp((time - start) / lifetime, 0, 1);
      const spread = 5 + (1 - (1 - progress) ** 2) * reach * (games ? .78 : .62);
      ctx.strokeStyle = `rgba(${accent},${(1 - progress) ** 1.6 * power * (games ? .88 : .66)})`;
      ctx.lineWidth = games ? 2.1 : 1.5;
      ctx.beginPath();
      ctx.roundRect(box.x - spread, box.y - spread, box.w + spread * 2, box.h + spread * 2, (games ? 9 : 13) + spread * .42);
      ctx.stroke();
      if (games) {
        ctx.beginPath();
        const offset = Math.max(2, spread - 6);
        ctx.roundRect(box.x - offset, box.y - offset, box.w + offset * 2, box.h + offset * 2, 8 + offset * .42);
        ctx.lineWidth = .7;
        ctx.stroke();
      }
    }
    // The field lives in the gutters, even when a card has a transparent background.
    for (const { box } of active) ctx.clearRect(box.x, box.y, box.w, box.h);
    const strongest = active.reduce<(typeof active)[number] | undefined>((best, item) =>
      !best || item.level > best.level ? item : best, undefined);
    if (strongest) {
      const { box, level } = strongest;
      const pull = games ? 25 : 13;
      sceneStyle?.setProperty('--scene-interaction-x', `${((box.x + box.w / 2) / w - .5) * level * pull}px`);
      sceneStyle?.setProperty('--scene-interaction-y', `${((box.y + box.h / 2) / h - .5) * level * pull}px`);
    } else {
      sceneStyle?.removeProperty('--scene-interaction-x');
      sceneStyle?.removeProperty('--scene-interaction-y');
    }
    if (sources.size || pulses.length) schedule();
    else last = 0;
  }

  function schedule() {
    if (!frame && (sources.size || pulses.length) && visible && !preference.matches && !document.hidden) frame = requestAnimationFrame(draw);
  }
  const track = (element: Element | null) => {
    if (element && !sources.has(element)) {
      if (sources.size >= 5) {
        const fading = [...sources.keys()].find(key => key !== hovered && key !== focused);
        if (fading) sources.delete(fading);
      }
      sources.set(element, { level: 0, shove: 0 });
    }
    schedule();
  };
  const pulse = (element: Element, power: number) => {
    if (preference.matches) return;
    pulses = [...pulses.slice(-3), {
      element, bounds: measure(element, canvas.getBoundingClientRect()), start: performance.now(), power,
    }];
    schedule();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || preference.matches) return;
    const next = targetFor(event.target);
    pointer = next ? { x: event.clientX, y: event.clientY } : null;
    if (hovered !== next) {
      hovered = next;
      if (next) pulse(next, games ? .58 : .52);
    }
    track(next);
  };
  const leave = () => { hovered = null; pointer = null; schedule(); };
  const focus = (event: FocusEvent) => {
    if (preference.matches || !(event.target instanceof Element) || !event.target.matches(':focus-visible')) return;
    focused = targetFor(event.target);
    if (focused) { track(focused); pulse(focused, .72); }
  };
  const blur = (event: FocusEvent) => {
    if (targetFor(event.relatedTarget) !== focused) { focused = null; schedule(); }
  };
  const click = (event: MouseEvent) => {
    const item = targetFor(event.target);
    if (!item) return;
    pulse(item, 1);
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    if (link && (!link.target || link.target === '_self') && !link.hasAttribute('download') &&
        link.origin === location.origin && link.pathname !== location.pathname &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && !preference.matches) {
      carriedPulse = { time: performance.now(), theme, rect: item.getBoundingClientRect() };
    }
  };
  const clear = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    sources.clear();
    pulses = [];
    hovered = focused = null;
    pointer = null;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sceneStyle?.removeProperty('--scene-interaction-x');
    sceneStyle?.removeProperty('--scene-interaction-y');
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else clear();
  });
  observer.observe(canvas);
  const onVisibility = () => { if (document.hidden) clear(); };
  if (carriedPulse && carriedPulse.theme === theme && !preference.matches) {
    const elapsed = performance.now() - carriedPulse.time;
    const rect = canvas.getBoundingClientRect();
    if (elapsed < 380 && rect.top < innerHeight && rect.bottom > 0) {
      const origin = bounds(carriedPulse.rect, rect);
      pulses.push({ element: canvas, bounds: origin, start: performance.now() - Math.max(elapsed, 125), power: .82 });
      carriedPulse = undefined;
      schedule();
    }
  }
  section.addEventListener('pointermove', move, { passive: true });
  section.addEventListener('pointerleave', leave);
  section.addEventListener('focusin', focus);
  section.addEventListener('focusout', blur);
  section.addEventListener('click', click, true);
  preference.addEventListener('change', clear);
  document.addEventListener('visibilitychange', onVisibility);
  return () => {
    clear();
    observer.disconnect();
    section.removeEventListener('pointermove', move);
    section.removeEventListener('pointerleave', leave);
    section.removeEventListener('focusin', focus);
    section.removeEventListener('focusout', blur);
    section.removeEventListener('click', click, true);
    preference.removeEventListener('change', clear);
    document.removeEventListener('visibilitychange', onVisibility);
  };
}
