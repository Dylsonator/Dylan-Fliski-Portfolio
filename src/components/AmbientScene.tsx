import { useEffect, useRef } from 'react';
import { connectAmbient, type AmbientTheme, type AmbientVariant } from './ambientInteraction';
import './ambient-motion.css';

/**
 * Decorative scroll and parallax artwork with a boundary-aware field shared by both portfolios.
 */
export function AmbientScene({ variant, theme, interactionOnly = false }: {variant: AmbientVariant; theme: AmbientTheme; interactionOnly?: boolean}) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = fieldRef.current;
    const section = sceneRef.current?.parentElement;
    if (canvas && section) return connectAmbient(canvas, section, theme, variant);
  }, [theme, variant]);
  useEffect(() => {
    if (interactionOnly) return;
    const scene = sceneRef.current;
    const section = scene?.parentElement;
    if (!scene || !section) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let px = 0.5;
    let py = 0.5;
    let pending = false;
    let active = true;
    const organic = scene.querySelector<SVGGElement>('.df-ambient__organic');
    const technical = scene.querySelector<SVGGElement>('.df-ambient__technical');
    const streaks = scene.querySelector<SVGGElement>('.df-ambient__streaks');
    const weights: Record<AmbientVariant, [number, number, number]> = {
      contour: [.30,.08,0], lattice: [.09,.34,0], wave: [.15,0,.38],
      cinematic: [.12,.16,.26], signal: [.05,.30,.09], horizon: [.09,.08,.37],
    };
    const [organicStrength, technicalStrength, streakStrength] = weights[variant];
    const update = () => {
      pending = false;
      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > viewHeight) return;
      const span = rect.height + viewHeight;
      const progress = Math.max(0, Math.min(1, (viewHeight - rect.top) / span));
      scene.style.setProperty('--scene-travel', ((progress - 0.5) * 110).toFixed(1) + 'px');
      scene.style.setProperty('--scene-travel-light', ((progress - 0.5) * 19).toFixed(1) + 'px');
      scene.style.setProperty('--scene-travel-geometry', ((progress - 0.5) * -33).toFixed(1) + 'px');
      scene.style.setProperty('--scene-travel-mesh', ((progress - 0.5) * 20).toFixed(1) + 'px');
      scene.style.setProperty('--scene-morph', progress.toFixed(3));
      // Scroll naturally shifts the composition from flowing curves to structured lines.
      if (organic) organic.style.opacity = (organicStrength * (1.12 - progress * .52)).toFixed(3);
      if (technical) technical.style.opacity = (technicalStrength * (.70 + progress * .62)).toFixed(3);
      if (streaks) streaks.style.opacity = (streakStrength * (.84 + progress * .28)).toFixed(3);
      scene.style.setProperty('--scene-shift-x', ((px - 0.5) * 35).toFixed(1) + 'px');
      scene.style.setProperty('--scene-shift-x-light', ((px - 0.5) * 10).toFixed(1) + 'px');
      scene.style.setProperty('--scene-shift-x-mesh', ((px - 0.5) * -9).toFixed(1) + 'px');
      scene.style.setProperty('--scene-shift-y', ((py - 0.5) * 25).toFixed(1) + 'px');
      scene.style.setProperty('--scene-pointer-x', (px * 100).toFixed(1) + '%');
      scene.style.setProperty('--scene-pointer-y', (py * 100).toFixed(1) + '%');
    };
    const schedule = () => {
      if (!active || pending || motion.matches) return;
      pending = true;
      raf = requestAnimationFrame(update);
    };
    const point = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      px = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(rect.width, 1)));
      py = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(rect.height, 1)));
      schedule();
    };
    const reset = () => { px = 0.5; py = 0.5; schedule(); };
    section.addEventListener('pointermove', point, {passive: true});
    section.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule, {passive: true});
    motion.addEventListener('change', schedule);
    schedule();
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      section.removeEventListener('pointermove', point);
      section.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [interactionOnly, variant]);

  return (
    <div className={`df-ambient df-ambient--${theme} df-ambient--${variant}`} ref={sceneRef} aria-hidden="true">
      {!interactionOnly && <div className="df-ambient__art">
      <div className="df-ambient__light" />
      <svg className="df-ambient__geometry" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="df-ambient__organic" fill="none" stroke="currentColor">
          <path d="M-160 98 C 160 -60, 255 285, 525 106 S 930 -95, 1390 132"/>
          <path d="M-160 126 C 155 -30, 270 315, 540 133 S 955 -70, 1390 164"/>
          <path d="M-160 156 C 160 2, 284 343, 553 162 S 975 -39, 1390 194"/>
          <path d="M-160 188 C 160 35, 305 375, 575 197 S 989 0, 1390 228"/>
          <path d="M-160 220 C 155 74, 327 409, 595 232 S 1015 35, 1390 262"/>
          <path d="M-160 254 C 167 103, 344 444, 620 265 S 1040 70, 1390 300"/>
          <path d="M-160 286 C 167 132, 370 471, 645 303 S 1075 108, 1390 342"/>
          <path d="M-160 320 C 170 168, 394 505, 672 343 S 1100 145, 1390 382"/>
          <path d="M-160 354 C 175 202, 415 539, 698 382 S 1120 183, 1390 422"/>
          <path d="M-160 392 C 180 246, 434 565, 716 423 S 1135 224, 1390 466"/>
          <path d="M-160 432 C 195 275, 458 603, 742 466 S 1153 269, 1390 510"/>
        </g>
        <g className="df-ambient__technical" fill="none" stroke="currentColor">
          <path d="M0 82 H1200 M0 164 H1200 M0 246 H1200 M0 328 H1200 M0 410 H1200 M0 492 H1200 M0 574 H1200"/>
          <path d="M95 0 V640 M240 0 V640 M385 0 V640 M530 0 V640 M675 0 V640 M820 0 V640 M965 0 V640 M1110 0 V640"/>
          <path d="M95 82 L385 246 L675 82 L965 328 L1110 246 M240 492 L530 328 L820 492 L1110 410"/>
          <circle cx="385" cy="246" r="8"/><circle cx="965" cy="328" r="8"/><circle cx="820" cy="492" r="7"/>
        </g>
        <g className="df-ambient__streaks" fill="none" stroke="currentColor">
          <path d="M-70 490 Q240 415 550 450 T1320 388"/>
          <path d="M-70 514 Q220 452 545 481 T1320 418"/>
          <path d="M-70 538 Q270 485 545 507 T1320 448"/>
          <path d="M-70 562 Q290 516 560 537 T1320 478"/>
          <path d="M-70 585 Q300 549 565 563 T1320 509"/>
          <path d="M-70 606 Q320 579 575 593 T1320 543"/>
        </g>
      </svg>
      <div className="df-ambient__mesh"/>
      <div className="df-ambient__veil"/>
      </div>}
      <canvas className="df-ambient__interaction" ref={fieldRef} />
    </div>
  );
}
