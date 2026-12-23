import './portfolio.css';
import './editorial.css';
import { websitePackages } from '../web/data';
import { extraServices, carePlans } from '../web/offerings';
import { gameProjects } from './games';
import { mountComparison } from './comparison';
import { routeKey, pushRoute, updateCard } from './navigation';

let starting = true;
history.scrollRestoration = 'manual';
scrollTo(0, 0);
const $ = (s) => document.querySelector(s),
  web =
    ['#web', '#pricing', '#enquiry', '#web-projects'].includes(routeKey()) ||
    routeKey() === '#hello' ||
    routeKey() === '#journey' ||
    routeKey() === '#aftercare' ||
    /^#(demo|idea|web)-/.test(routeKey()),
  root = location.origin,
  base = root + (web ? '/web' : '/games'),
  reduce = matchMedia('(prefers-reduced-motion: reduce)'),
  pic = '../public/images/gallery/',
  demo = '../public/web/examples/media/';
const games = [
  ['The Last Service', 'the-last-service', '/images/gallery/last-service/bus-stop.webp'],
  [
    'Twisted Guardians',
    'twisted-guardians',
    '/images/gallery/twisted-guardians/enemy-approach.jpg',
    '/portfolio/ebe6ab87827dc7.mp4',
  ],
  ['Sightline Command', 'sightline-command', '/portfolio/0b032e72fdc398.png'],
];
const sites = [
  ['Ridge & Fell', 'trades', '/portfolio/2577cffd8de806.jpg'],
  ['Apricot Table', 'hospitality', '/portfolio/2b94fc3580d202.jpg'],
  ['Shelf & Fold', 'retail', '/portfolio/6c176127b876e1.jpg'],
  ['Field Index', 'photography', '/portfolio/4ddac96e736616.jpg'],
  ['Mallow Room', 'studio', '/portfolio/21b0b8455c9762.jpg'],
  ['Column House', 'consultancy', '/portfolio/8b497918280bcd.jpg'],
  ['Pit Lane', 'garage', '/portfolio/7cc0af44d12308.jpg'],
  ['Fold & Fern', 'garden', '/portfolio/7d38d4dcd63fb8.jpg'],
  ['Crust Club', 'pizza', '/portfolio/d3f25488234ecf.jpg'],
  ['Bracken Wood', 'cabin', '/portfolio/d1f05d00046ef2.jpg'],
];
const list = web ? sites : games,
  swap = web ? 'Games' : 'Web',
  link = (i) => (web ? '/demos/' + list[i][1] + '/index.html' : '#' + list[i][1]);
const githubProfile = 'https://github.com/Dylsonator';
const sourceRepos = {
  '3d-boids': 'Dylsonator/ct5108-assignment-2-boids-DylanFliski',
  'fish-evolution': 'Dylsonator/IRP-Evolving-Ecosystem',
  'dijkstra-starmap': 'Dylsonator/ct4101-a2-star-map-navigation-simulation-DylanFliski-main',
  'character-creator': 'Dylsonator/ct4102-character-creator-DylanFliski-main',
  'multiplayer-menu': 'Dylsonator/ct5108-assignment-1-lobby-DylanFliski-main',
  'sightline-command': 'Dylsonator/SightlineCommand',
};
function githubAnchor(slug) {
  const repo = slug && sourceRepos[slug];
  if (slug && !repo) return '';
  const url = repo ? 'https://github.com/' + repo : githubProfile;
  const text = repo
    ? slug === 'sightline-command'
      ? 'Team project on GitHub'
      : 'View on GitHub'
    : 'GitHub';
  return (
    '<a class="githubLink" target="_blank" rel="noopener noreferrer" href="' +
    url +
    '"><svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="m6.5 7-5 5 5 5M17.5 7l5 5-5 5M14.5 4l-5 16"/></svg>' +
    text +
    '</a>'
  );
}
const portfolioTitle = web ? 'Dylan Fliski — Web Development' : 'Dylan Fliski — Games Programming';
document.title = portfolioTitle;
document.documentElement.lang = 'en-GB';
document.body.className = web ? 'web' : 'games';
document.body.insertAdjacentHTML(
  'beforeend',
  `
<button id="skipContent">Skip to content</button><header><div class="rail"><a class="brand" href="#top"><img alt="" src="/images/logo-mark.png"><div>Dylan Fliski<small>${web ? 'Web Development' : 'Games Programmer'}</small></div></a>

<nav id="links" aria-label="Main"><a href="#top">Home</a>${web ? '<a href="' + base + '/services">Services & Pricing</a>' : ''}<a href="${web ? '#work' : '#archive'}">${web ? 'Business demos' : 'Projects'}</a>${web ? '<a href="' + base + '/projects">Personal projects</a>' : ''}<a href="${web ? '#web-about' : '#about'}">About me</a>${web ? '' : '<a href="' + base + '/contact">Contact</a>'}</nav>
<div class="row"><button id="pause" aria-label="Pause motion" title="Pause motion"></button><a class="outline" href="${web ? base + '/contact' : '/Dylan_Fliski_Games_Programmer_CV.pdf'}">${web ? 'Get a quote' : 'Download CV'} <svg viewBox="0 0 24 24"><path d="${web ? 'M4 12h16m-7-7 7 7-7 7' : 'M12 3v13m-6-6 6 6 6-6M4 17v4h16v-4'}"/></svg></a><button aria-label="Menu" aria-controls="links" aria-expanded="false" id="menu"><span></span></button></div></div></header>
<main><div class="hero">${web ? '' : '<a class="stage" tabindex="-1"></a><div class="shade"></div>'}<canvas aria-hidden="true"></canvas>
<div class="copy">
${web ? `<div class="byline">Dylan Fliski · Cheltenham</div><h1>Websites for<br><em>small businesses.</em></h1><p>I design and build websites for small businesses across the UK. You’ll work directly with me, from our first conversation to the day your site goes live.</p>` : `<div class="byline">Games Programmer</div><h1>Hi, I’m<br> <em>Dylan!</em></h1><p>I build gameplay systems in Unreal Engine and Unity. I’m a Games Programming graduate from the University of Gloucestershire.</p>`}
<div class="actions"><a class="btn" href="${web ? base + '/services' : '#archive'}">${web ? 'View pricing' : 'All projects'}</a><a href="${web ? '#work' : '#about'}">${web ? 'Explore demos' : 'About me'}</a></div></div>
<div class="feature">${web ? '<div class="spreadDevices"><a class="screen" aria-label="Open demo"></a><a class="device" aria-label="Open mobile example"><img alt=""></a></div>' : ''}<div class="bar"><div><div class="caption" aria-live="polite"></div>${web ? '<a id="detail"></a>' : '<p id="gameHook"></p><div class="gameActions"><a id="detail"></a><a id="itchGame" href="https://dylsonator.itch.io/the-last-service" target="_blank" rel="noopener noreferrer">Play on itch.io<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15 15 3M4 3h11v11"/></svg></a></div>'}</div><div class="controls"><button class="arrow" aria-label="Previous">‹</button><button class="arrow" aria-label="Next">›</button></div></div></div></div>
<section id="work" style="scroll-margin-top:85px">${web ? '<div class="grid services"><a href="' + base + '/services">New websites<p>£149–£349 · 1–5 pages</p></a><a href="' + base + '/services#refresh">Website refresh<p>£79 · One existing page</p></a><a href="' + base + '/maintenance">Monthly care<p>From £15 a month</p></a></div>' : ''}
<div class="bar"><h2>${web ? 'Business <em>demos</em>' : 'Selected projects'}</h2><a href="#archive">All 11 projects →</a></div><div id="features"></div>
</section><section id="about"></section></main>
<footer><div class="footrow"><a class="brand" href="#top"><img alt="" src="/images/logo-mark.png"><div>Dylan Fliski<small>${web ? 'Web Development' : 'Games Programmer'}</small></div></a>
<div class="flinks"><div>${web ? '<a href="' + base + '/services">Services & pricing</a><a href="' + base + '/maintenance">Monthly care</a>' : '<a href="/Dylan_Fliski_Games_Programmer_CV.pdf" download>Download CV</a>'}</div><div><a href="${web ? '#work' : '#archive'}">${web ? 'Demos' : 'Projects'}</a><a href="${web ? '#web-about' : '#about'}">About me</a></div><div><a href="${base}/contact">${web ? 'Get a quote' : 'Get in touch'}</a>${web ? '<a href="mailto:dylsonator.b@gmail.com">Email Dylan</a><a href="/web/privacy">Privacy</a>' : githubAnchor()}</div></div><a class="up"  href="#top" aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="M12 21V3m-7 7 7-7 7 7"/></svg></a></div><div class="footrow meta"><span>© ${new Date().getFullYear()} Dylan Fliski</span><button id="other">${web ? 'Games Programming' : 'Web Development'}</button></div></footer>`,
);
let current = 0,
  paused = false,
  impulse = performance.now(),
  timer,
  frame;
const mobileArt = web
  ? [
      '/portfolio/5ae1d6343a4052.jpg',
      '/portfolio/45be69350871e1.jpg',
      '/portfolio/65d11f30d5de9e.jpg',
      '/portfolio/6237be696c0641.jpg',
      '/portfolio/eb6e858c7687eb.jpg',
      '/portfolio/e5aa5ddd7176b4.jpg',
      '/portfolio/8e43ab27e40e87.jpg',
      '/portfolio/ad7135410b59a8.jpg',
      '/portfolio/cebd954f8d020c.jpg',
      '/portfolio/ca23957f48df8c.jpg',
    ]
  : [];
const deck = $('.feature .bar');
const steps = document.createElement('div');
steps.className = 'filmstrip';
if (!web) {
  deck.before(steps);
  list.forEach(([name, key, img], i) => {
    const el = document.createElement('button');
    el.ariaLabel = 'Show ' + name;
    el.innerHTML = '<img alt="" width="240" height="135" src="/portfolio/film-' + i + '.webp">';
    el.onclick = () => select(i);
    steps.append(el);
  });
}
for (const [j, b] of [...deck.querySelectorAll('.arrow')].entries()) {
  b.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
  b.setAttribute('aria-label', (j ? 'Next ' : 'Previous ') + (web ? 'demo' : 'game'));
}
const stage = $(web ? '.screen' : '.stage'),
  canvas = $('canvas'),
  ctx = web ? null : canvas.getContext('2d');
function select(i) {
  current = (i + list.length) % list.length;
  const [name, slug, src, movie] = list[current];
  impulse = performance.now();
  if (web) {
    $('.spreadDevices').classList.toggle('leftPhone', [2, 7].includes(current));
    stage.ariaLabel = 'Open ' + name + ' demo';
    $('.device img').src = current === 9 ? '/portfolio/cabin-phone.webp' : mobileArt[current];
    $('.device').href = link(current);
    $('.device').ariaLabel = 'Open ' + name + ' demo';
    if (!paused && !reduce.matches)
      $('.device img').animate(
        [
          { opacity: 0.35, transform: 'translateY(9px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 460, easing: 'ease-out' },
      );
  } else {
    stage.ariaLabel = 'Open ' + name;
    [...steps.children].forEach((b, n) => b.setAttribute('aria-pressed', String(n === current)));
    $('.stage').dataset.frame = current;
  }
  const old = stage.lastElementChild,
    el = document.createElement(movie && !reduce.matches ? 'video' : 'img');
  el.className = 'shot';
  if (el.tagName === 'VIDEO') {
    el.setAttribute(
      'aria-label',
      el.className === 'shot' ? list[current][0] + ' preview' : list[picked][0] + ' gameplay',
    );
    el.muted = true;
    el.loop = true;
    el.playsInline = true;
    el.poster = src;
    el.src = movie;
    if (!paused && !document.hidden)
      el.play().catch(() => {
        el.poster = src;
      });
  } else {
    el.alt = name;
    if (web && current === 9) {
      el.srcset = '/portfolio/cabin-mobile.webp 800w, ' + src + ' 1440w';
      el.sizes = '(max-width: 760px) 90vw, 52vw';
    }
    el.fetchPriority = 'high';
    el.src = src;
  }
  stage.append(el);
  if (old) {
    if (paused || reduce.matches) old.remove();
    else setTimeout(() => old.remove(), 700);
  }
  $('.caption').textContent = name + (web ? ' · Demo' : '');
  $('#detail').textContent = web ? 'Open demo →' : 'View project →';
  $('#detail').href = link(current);
  stage.href = link(current);
  if (!web) {
    const hooks = [
      'I turned a quiet bus stop into a horror game with 41 possible anomalies.',
      'I programmed the enemies and bosses, from the first warning to the moment an attack lands.',
      'I worked on a turn-based tactics game controlled by hand gestures.',
    ];
    $('#gameHook').textContent = hooks[current];
    $('#itchGame').hidden = current !== 0;
    $('#detail').textContent = current === 0 ? 'How I built it →' : 'View project →';
    $('#detail').setAttribute(
      'aria-label',
      current === 0 ? 'How I built it – The Last Service' : 'View project – ' + name,
    );
  }
  if (!web) requestAnimationFrame(measure);
  document.body.dataset.hero = current;
  window.dispatchEvent(new CustomEvent('featured', { detail: current }));
}
let remember = () =>
  history.replaceState({ ...history.state, y: scrollY, hero: current, pick: picked, inside }, '');
let underway;
function flow(change, source, target) {
  underway?.skipTransition?.();
  if (quiet() || !document.startViewTransition) {
    change();
    return;
  }
  let end;
  if (source) source.style.viewTransitionName = 'project-preview';
  const tx = (underway = document.startViewTransition(() => {
    if (source) source.style.viewTransitionName = '';
    change();
    end = target?.();
    if (end && source) end.style.viewTransitionName = 'project-preview';
  }));
  tx.ready.catch(() => {});
  tx.finished.finally(() => {
    if (end) end.style.viewTransitionName = '';
    if (underway === tx) underway = null;
  });
}
function switchMode() {
  remember();
  menuState(false);
  const url = new URL(location.href);
  url.search = '';
  url.hash = '';
  url.pathname = web ? '/' : '/web';
  if (quiet()) {
    url.searchParams.set('still', '1');
    location.assign(url);
    return;
  }
  const veil = document.createElement('div');
  veil.className = 'crossfade';
  veil.style.background = web ? '#0b0c10' : '#f9f8f1';
  document.body.append(veil);
  veil
    .animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 235,
      fill: 'forwards',
      easing: 'ease-in',
    })
    .finished.then(() => location.assign(url));
}
addEventListener('pageshow', () => {
  document.querySelectorAll('.crossfade').forEach((e) => e.remove());
});
if (
  location.search.includes('portfolio=') &&
  !location.search.includes('still=1') &&
  !reduce.matches
)
  document.body.animate([{ opacity: 0.12 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
$('#other').onclick = switchMode;
$('#skipContent').onclick = () => {
  menuState(false);
  const title = [...document.querySelectorAll('h1')].find((el) => el.offsetWidth);
  if (title) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    scrollTo(0, 0);
  }
};
addEventListener('popstate', updateCard);
queueMicrotask(updateCard);
function menuState(on) {
  const nav = $('nav'),
    was = nav.classList.contains('open');
  if (on === was) return;
  nav.getAnimations().forEach((a) => a.cancel());
  nav.classList.toggle('open', on);
  $('#menu').setAttribute('aria-expanded', String(on));
  nav.inert = false;
  nav.style.removeProperty('display');
  if (!quiet() && innerWidth <= 1000) {
    const frames = [
      { opacity: 0, transform: 'translateY(-7px)' },
      { opacity: 1, transform: 'none' },
    ];
    if (!on) {
      nav.classList.add('closing');
      nav.style.display = 'grid';
    } else nav.classList.remove('closing');
    const motion = nav.animate(on ? frames : frames.reverse(), {
      duration: on ? 210 : 125,
      easing: 'ease-out',
    });
    motion.onfinish = () => {
      nav.classList.remove('closing');
      nav.style.removeProperty('display');
    };
    nav.inert = !on;
  }
}
matchMedia('(max-width:1000px)').addEventListener('change', () => {
  $('nav').inert = false;
});
$('#menu').onclick = () => {
  let open = !$('nav').classList.contains('open');
  menuState(open);
  if (open) $('nav a').focus({ preventScroll: true });
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('nav').classList.contains('open')) {
    menuState(false);
    $('#menu').focus();
  }
});
for (const type of ['pointerdown', 'focusin'])
  document.addEventListener(type, (e) => {
    if (!e.target.closest('nav,#menu')) menuState(false);
  });
matchMedia('(max-width:1000px)').onchange = () => menuState(false);
if (!web) new ResizeObserver(() => requestAnimationFrame(measure)).observe(steps);
document
  .querySelectorAll('.arrow')
  .forEach((el, i) => (el.onclick = () => select(current + (i ? 1 : -1))));
let start;
stage.parentNode.addEventListener('touchstart', (e) => (start = e.touches[0]), { passive: true });
stage.parentNode.addEventListener('touchend', (e) => {
  if (!start) return;
  const pt = e.changedTouches[0],
    dx = pt.clientX - start.clientX,
    dy = pt.clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > Math.max(60, Math.abs(dy) * 1.4)) select(current + (dx < 0 ? 1 : -1));
});
let W,
  H,
  r,
  active = true,
  lastPaint = -100;
function measure() {
  if (web) return;
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  let a = canvas.getBoundingClientRect(),
    b = $(web ? '.screen' : '.filmstrip [aria-pressed=true]').getBoundingClientRect();
  r = { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height };
  draw(performance.now());
}
function draw(t) {
  cancelAnimationFrame(frame);
  if (!active || document.hidden || !W || !H || !r) return;
  if (!paused && !reduce.matches && t - impulse > 1400 && t - lastPaint < 31) {
    frame = requestAnimationFrame(draw);
    return;
  }
  lastPaint = t;
  ctx.clearRect(0, 0, W, H);
  let age = (t - impulse) / 1000,
    steady = reduce.matches || paused;
  let enter = steady ? 1 : Math.min(1, age * 1.65),
    pulse = steady ? 0 : Math.exp(-age * 2.4) * Math.sin(age * 6) * 20;
  const phase = steady ? 0 : Math.max(0, 1 - age / 1.2);
  {
    const start = r.x,
      end = start + r.w,
      base = r.y + r.h + 9;
    ctx.lineWidth = 1.25;
    for (let j = 0; j < 2; j++) {
      let y = base + j * 6,
        off = 12 + j * 5;
      const low = ctx.createLinearGradient(0, 0, W, 0);
      low.addColorStop(0, '#fa264500');
      low.addColorStop(Math.max(0.01, (start - 110) / W), '#fa264538');
      low.addColorStop(Math.min(0.999, start / W), '#fa2645bd');
      low.addColorStop(1, '#fa264534');
      ctx.strokeStyle = low;
      ctx.beginPath();
      ctx.moveTo(0, y + off);
      ctx.lineTo(start - 62 - phase * 48, y + off);
      ctx.lineTo(start - 35 - phase * 40, y);
      ctx.lineTo(end + 8 + phase * 16, y);
      ctx.lineTo(end + 36 + phase * 12, y + off);
      ctx.lineTo(W, y + off);
      ctx.stroke();
    }
  }
  if (!steady && age < 1.25) frame = requestAnimationFrame(draw);
}
if (reduce.matches) $('#pause').hidden = true;
$('#pause').onclick = () => {
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  $('#pause').title = paused ? 'Resume motion' : 'Pause motion';
  $('#pause').ariaLabel = paused ? 'Resume motion' : 'Pause motion';
  let v = $('.stage video:last-child');
  if (v) paused || !active ? v.pause() : v.play().catch(() => {});
  draw(performance.now());
};
let lastActive;
function syncNav() {
  const active = document.body.classList.contains('reading')
    ? web
      ? '#web-about'
      : '#about'
    : !web &&
        !$('main').hidden &&
        $('#reach') &&
        ($('#reach').getBoundingClientRect().top < innerHeight * 0.5 ||
          scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      ? '#reach'
      : $('#webCases') && !$('#webCases').hidden
        ? 'webprojects'
        : $('#casebook') && !$('#casebook').hidden
          ? '#work'
          : $('#enquiry') && !$('#enquiry').hidden
            ? 'contact'
            : $('main').hidden
              ? 'services'
              : $('#about').getBoundingClientRect().top < innerHeight * 0.43
                ? web
                  ? '#web-about'
                  : '#about'
                : $('#work').getBoundingClientRect().top < innerHeight * 0.43
                  ? '#work'
                  : '#top';
  $('header').classList.toggle('small', scrollY > 70);
  if (lastActive !== active) {
    lastActive = active;
    document
      .querySelectorAll('nav a')
      .forEach((a) =>
        (
          active === 'webprojects'
            ? a.href === base + '/projects'
            : active === 'services'
              ? a.href === base + '/services'
              : a.hash === (!web && active === '#work' ? '#archive' : active)
        )
          ? a.setAttribute('aria-current', 'location')
          : a.removeAttribute('aria-current'),
      );
  }
}
addEventListener('scroll', syncNav, { passive: true });
addEventListener('resize', syncNav);
syncNav();

select(web ? 9 : 0);
if (!web) {
  new ResizeObserver(measure).observe(canvas);
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    if (active) draw(performance.now());
    else cancelAnimationFrame(frame);
    let v = $('.stage video:last-child');
    if (v) active && !paused && !document.hidden ? v.play().catch(() => {}) : v.pause();
  }).observe(canvas);
  document.fonts.ready.then(measure);
  $('.feature').addEventListener('animationend', measure);
  document.addEventListener('visibilitychange', () => {
    const v = $('.stage video:last-child');
    if (v) document.hidden || !active || paused ? v.pause() : v.play().catch(() => {});
    if (document.hidden) cancelAnimationFrame(frame);
    else measure();
  });
}
reduce.onchange = () => {
  if (reduce.matches && !paused) $('#pause').click();
  $('#pause').hidden = reduce.matches;
  measure();
};

const extras = [];
const descriptions = web
  ? [
      [
        'Roofing',
        'See how a customer can go from inspecting the chimney detail to planning a roof repair.',
        'Worked example',
      ],
      [
        'Bakery & café',
        'Filter the menu by dietary preference, then choose a table for a day the bakery is open.',
        'Menu',
      ],
      [
        'Homeware',
        'Explore materials, save a piece and try the sample basket. Your selection survives a page refresh.',
        'Collection',
      ],
      [
        'Photography',
        'Browse the collection, open a photograph and carry your chosen frame into a print enquiry.',
        'Collections',
      ],
      [
        'Salon',
        'Pick a stylist and treatment, then try changing your selection to see how the available appointments respond.',
        'Appointments',
      ],
      [
        'Consultancy',
        'Follow a sample business problem from the working paper through to a tailored meeting agenda.',
        'Working paper',
      ],
      [
        'Garage',
        'Choose a service and a day. The workshop diary only offers drop-off times that fit the job.',
        'Workshop diary',
      ],
      [
        'Landscaping',
        'Turn the size, light and access of a garden into a starting brief for a site visit.',
        'Garden brief',
      ],
      [
        'Takeaway',
        'Customise a pizza, add another to the basket and check the collection total.',
        'Order builder',
      ],
      [
        'Accommodation',
        'Try different arrival dates and stay lengths to check availability and the total cost.',
        'Check dates',
      ],
    ]
  : [
      [
        'Unreal Engine 5 · C++',
        'In The Last Service, the same bus shelter starts to feel wrong. I built a looping night shift around 41 anomalies and an eight-stamp escape challenge.',
        'Bus interior',
      ],
      [
        'Gameplay AI · Combat',
        'I built enemy and boss AI for our team project, from chasing and returning home to timing an attack with its visual warning.',
        'Attack telegraph',
      ],
      [
        'C++ · Flocking simulation',
        'I rebuilt my university flocking simulation around a 3D grid. Switch to the debug view to see how each bird senses nearby neighbours.',
        'Neighbour debug',
      ],
    ];
let picked = -1,
  inside = false,
  seen = false,
  paint = 0,
  until = 0,
  kick = 0,
  started = 0;
const quiet = () => paused || reduce.matches;
if (location.search.includes('still=1') && !reduce.matches && !paused) $('#pause').click();
function choose(i) {
  picked = i;
}

const bio = document.createElement('article'),
  intro = $('#about');
bio.id = 'biography';
bio.hidden = true;
$('main').after(bio);
const story = web
  ? null
  : [
      [
        'My first game',
        '/portfolio/microbit-pong.svg',
        'My first game, Pong, illustrated on a micro:bit.',
        'My interest in programming really took off at school when I made Pong on a micro:bit. Seeing something I’d written come to life on those little red lights made me curious about what else I could build. That was when I started thinking I could turn my hobby into a career.',
      ],
      [
        'Revisiting the flock',
        '/images/gallery/boids-remaster/neighbour-debug.jpg',
        'The red grid shows how I divide the space around the flock.',
        'One project I keep coming back to is my 3D Boids simulation. At university I could steer the flock with my mouse and put obstacles in its way. It worked, but I wanted to see how far I could push it and still keep it fun to play with. I rebuilt the neighbour search around a 3D grid so each bird could look for nearby birds in just a few cells.',
        '3d-boids',
        'See the flock in motion',
      ],
      [
        'Designing for the player',
        '/images/gallery/last-service/bus-stop.webp',
        'The Last Service · The shelter players return to each night.',
        'In The Last Service, I kept bringing players back to the same bus shelter. I wanted them to get so familiar with it that a small change would make them doubt whether it was safe to board. Building that loop in C++ and Blueprints taught me to think about what the player would remember from the last visit.',
        'the-last-service',
        'Explore The Last Service',
      ],
      [
        'Working on a team',
        '/images/gallery/twisted-guardians/attack-telegraph.jpg',
        'Twisted Guardians · A warning gives the player time to dodge.',
        'On Twisted Guardians, I programmed the enemy and boss AI. I had to think about both sides of an attack. When should the enemy commit, and how much warning does the player need to dodge? I’d love to join a team where I can bring my own ideas to problems like that and learn from other programmers.',
        'twisted-guardians',
        'See how the attacks work',
      ],
    ];
if (web) {
  intro.innerHTML = `<div class="helloDylan"><h2>Hi, I’m <em>Dylan.</em></h2><p>I built my first website at college. Today I’m a freelance web developer based in Cheltenham, working with small businesses across the UK.</p></div>
 <div class="myApproach"><p>One of the first questions I’ll ask you is <em>“What do customers keep ringing you to ask?”</em></p>
 <p>If people keep asking whether you cover their area, I’d put that answer next to the quote button. If they’re calling to find a free appointment, I’d look at how they could check availability while they’re on your site.</p>
 <a class="inkLink" href="#web-about">More about me and how I work →</a></div>`;
  bio.innerHTML = `
 <a href="#top">← Back to home</a>
 <div class="profileOpening">
   <div class="profileText">
    <h1 tabindex="-1">I’m Dylan <em>Fliski.</em></h1>
    <p class="personalLead">I’m a freelance web developer based in Cheltenham. When you get in touch, I’m the person who’ll read your message, build your site and talk you through it.</p>
    <p>I built my first website at college, where I explored HTML, CSS and .NET during a web development module. I later graduated in Games Programming from the University of Gloucestershire.</p>
    <p>As an assistant code coach with Jam Coding, I helped children in Cheltenham schools work through programming problems. It taught me to explain things in different ways. If you’re weighing up two ways to take bookings, I’ll walk you through what each would mean for you and your customers.</p>
   </div>
   <figure class="pairedWork">
    <div class="examples">
     ${[0, 1].map((i) => `<a href="${link(i)}" aria-label="Open the ${sites[i][0]} demo"><img loading="lazy" src="${mobileArt[i]}" alt="${sites[i][0]} mobile homepage"></a>`).join('')}
    </div>
    <figcaption>Mobile demos · <a href="${link(0)}">Ridge &amp; Fell</a> and <a href="${link(1)}">Apricot Table</a></figcaption>
   </figure>
 </div>
 <section class="customerQuestion">
  <div><h2>“Can you fix a loose tile on <em>my roof?”</em></h2></div>
  <div><p>Imagine you’re a roofer and that message lands in your inbox. You still need to know where the job is and what type of property you’ll be working on.</p>
  <p>That’s why I built those questions into the enquiry form for Ridge &amp; Fell, my fictional roofing business. Try choosing a job outside the service area and see how the reply changes.</p>
  <button type="button" class="inkLink" id="tryRoof">Try the roofing enquiry →</button></div>
 </section>
 <section class="personalEnd">
   <div><h2>Working <em>with me</em></h2><p>You can start with a rough idea or a site you’ve outgrown. I’ll talk through the options in plain English, then show you a working preview so you can try it yourself and tell me what you’d change.</p></div>
   <div class="personalLinks"><a class="btn" href="${base}/contact">Tell me about your website →</a><a class="inkLink" href="mailto:dylsonator.b@gmail.com">dylsonator.b@gmail.com</a></div>
 </section>`;
} else {
  intro.innerHTML = `<figure><img loading="lazy" src="/portfolio/flock-summary.webp" alt=""><figcaption>${story[1][2]}</figcaption></figure><div><h2>About me</h2><p>I made Pong on a micro:bit at school. Back then, seeing one little ball move across the screen was enough to get me hooked. Years later, I’m still tinkering with the best way to get a whole flock of birds to move together.</p><a class="inkLink" href="#about">From Pong to Unreal Engine →</a></div>`;
  bio.innerHTML = `<a href="#top">← Back to home</a>
 <h1 tabindex="-1">About <em>me</em></h1>
 <p class="gameIntro">I’m Dylan, a Games Programming graduate from the University of Gloucestershire. I build gameplay systems in Unreal Engine and Unity.</p>
 <div class="bioGrid"><figure class="bioFrame"><img alt=""><figcaption></figcaption></figure><div class="chaptersBio">
 ${story.map(([title, src, cap, body, slug, label]) => `<section><h2>${title}</h2><p>${body}</p><figure><img loading="lazy" src="${src}" alt=""><figcaption>${cap}</figcaption></figure>${slug ? `<a class="inkLink" href="#${slug}">${label} →</a>` : ''}</section>`).join('')}
 </div></div>
 <section class="experience"><div><h2>Experience <em>&amp; leadership</em></h2></div>
 <dl>
 <div><dt>Assistant Code Coach <span>Jam Coding</span></dt><dd>Sep 2024 – Sep 2025</dd><dd>I helped classes of up to 24 primary school pupils in Cheltenham build games, understand code and track down bugs in their projects.</dd></div>
 <div><dt>President <span>Gaming and Esports Society</span></dt><dd>May 2024 – May 2026</dd><dd>I led the committee at the University of Gloucestershire, organised events and tournaments with other universities and worked with sponsors and the Students’ Union.</dd></div>
 <div><dt>Student Representative <span>Games Programming</span></dt><dd>Oct 2023 – Jan 2026</dd><dd>I took feedback from my coursemates into meetings about funding, resources and the development of the course.</dd></div>
 </dl></section>
 <div class="bioNext"><a class="btn" href="/Dylan_Fliski_Games_Programmer_CV.pdf" download>Download my CV </a><a class="inkLink" href="#reach">Get in touch →</a></div>`;
}
let shownChapter = -1;
function syncChapter() {
  if (web || bio.hidden || innerWidth <= 820) return;
  const index =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      ? story.length - 1
      : Math.max(
          0,
          [...bio.querySelectorAll('.chaptersBio section')].filter(
            (el) => el.getBoundingClientRect().top < Math.min(innerHeight * 0.52, 490),
          ).length - 1,
        );
  if (index === shownChapter) return;
  shownChapter = index;
  const img = bio.querySelector('.bioFrame img');
  img.src = story[index][1];
  img.alt = story[index][2];
  bio.querySelector('figcaption').textContent = img.alt;
  if (!quiet()) img.animate([{ opacity: 0.48 }, { opacity: 1 }], { duration: 300 });
}
function openBio() {
  menuState(false);
  bio.hidden = false;
  document.body.classList.add('reading');
  scrollTo(0, 0);
  syncChapter();
  syncNav();
  if (!starting) bio.querySelector('h1').focus({ preventScroll: true });
}
function closeBio() {
  bio.hidden = true;
  document.body.classList.remove('reading');
}
addEventListener('scroll', syncChapter, { passive: true });
addEventListener('resize', syncChapter);
function gallery(container, frames) {
  const link = container.closest('article').querySelector('h3 a');
  const shot = document.createElement('a');
  shot.href = link.getAttribute('href');
  shot.setAttribute('aria-label', 'Explore ' + link.innerText.replace(/\s+/g, ' '));
  const image = container.querySelector('img');
  image.replaceWith(shot);
  shot.append(image);
  let pos = 0;
  const pic = container.querySelector('img'),
    caption = container.querySelector('figcaption');
  function move(amount) {
    pos = (pos + amount + frames.length) % frames.length;
    const [src, label] = frames[pos];
    pic.src = src;
    pic.alt = label;
    caption.textContent = label;
    if (!quiet()) pic.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 240 });
  }
  container.querySelectorAll('button').forEach((b, j) => (b.onclick = () => move(j ? 1 : -1)));
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let x,
    y,
    swiped = false;
  shot.addEventListener('click', (e) => {
    if (swiped) {
      e.preventDefault();
      e.stopPropagation();
      swiped = false;
    }
  });
  pic.addEventListener(
    'touchstart',
    (e) => {
      swiped = false;
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    { passive: true },
  );
  pic.addEventListener(
    'touchend',
    (e) => {
      const delta = e.changedTouches[0].clientX - x;
      if (
        Math.abs(delta) > 55 &&
        Math.abs(delta) > Math.abs(e.changedTouches[0].clientY - y) * 1.4
      ) {
        swiped = true;
        move(delta < 0 ? 1 : -1);
      }
    },
    { passive: true },
  );
  move(0);
}
function stills(name) {
  return (
    '<figure class="stills"><img alt="" loading="lazy"><div><figcaption aria-live="polite"></figcaption><button aria-label="Previous ' +
    name +
    ' image">←</button><button aria-label="Next ' +
    name +
    ' image">→</button></div></figure>'
  );
}

if (web) {
  const catalog = [websitePackages, extraServices, carePlans];
  const pricing = document.createElement('div');
  pricing.id = 'pricing';
  pricing.hidden = true;
  $('main').after(pricing);
  pricing.innerHTML = `<div class="priceTop"><div><small>Services & pricing</small><h1 tabindex="-1">Website packages <em>&amp; pricing</em></h1><p>Compare what’s included, or use the planner for an estimate. No contact details needed.</p></div><button class="btn" id="guide" aria-controls="finder" aria-expanded="false">Plan your website <b>→</b></button></div>
<div id="finder" hidden aria-live="polite"></div>
<div class="priceTabs">${['Websites', 'Extra services', 'Monthly care'].map((label, i) => '<button data-page="' + i + '">' + label + '</button>').join('')}</div><div class="plans"></div><div class="terms"></div><a href="#top">← Back to my homepage</a>`;
  let tab = 0;
  const priceGrid = $('.plans');
  const ribbon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  ribbon.setAttribute('aria-hidden', 'true');
  ribbon.classList.add('priceFlow');
  priceGrid.before(ribbon);
  const outlines = [0.52, 0.12].map((opacity, i) => {
    const line = document.createElementNS(ribbon.namespaceURI, 'path');
    for (const [k, v] of Object.entries({
      fill: 'none',
      stroke: '#137768',
      'stroke-width': i ? 1 : 1.35,
      opacity,
    }))
      line.setAttribute(k, v);
    ribbon.append(line);
    return line;
  });
  let running = 0,
    since = 0,
    items = [],
    wasVisible = false;
  function tracePrices(now) {
    running = 0;
    if (pricing.hidden || pricing.classList.contains('planning') || !items.length) return;
    const grid = priceGrid.getBoundingClientRect();
    if (!grid.width || grid.bottom < 0 || grid.top > innerHeight) return;
    const rows = [];
    for (const item of items) {
      const b = item.getBoundingClientRect(),
        top = item.offsetTop;
      let group = rows.at(-1);
      if (!group || group.top !== top) {
        group = { top, cards: [] };
        rows.push(group);
      }
      group.cards.push([b.left - grid.left, b.right - grid.left, b.bottom - grid.top]);
    }
    const elapsed = quiet() ? 2000 : now - since;
    for (let i = 0; i < 2; i++) {
      let path = '';
      for (const { cards } of rows) {
        const shift = i * 4 + 7,
          base = Math.min(...cards.map((c) => c[2])) + shift;
        let y = base;
        path += 'M -8 ' + base;
        cards.forEach(([l, r, b], j) => {
          const t = Math.min(1, Math.max(0, (elapsed - j * 65) / 800));
          const bottom = b + shift + Math.sin(t * Math.PI) * 3;
          const mid = (l + r) / 2;
          path +=
            ' H ' +
            (l - 5) +
            ' Q ' +
            l +
            ' ' +
            y +
            ' ' +
            (l + 4) +
            ' ' +
            (y + (bottom - y) * 0.08) +
            ' C ' +
            (l + 18) +
            ' ' +
            bottom +
            ' ' +
            (l + 14) +
            ' ' +
            bottom +
            ' ' +
            (l + 34) +
            ' ' +
            bottom +
            ' Q ' +
            mid +
            ' ' +
            (bottom + 1.6 * Math.sin(t * Math.PI)) +
            ' ' +
            (r - 26) +
            ' ' +
            bottom;
          const next = cards[j + 1]?.[2] ?? b;
          const edge = Math.max(bottom, next + shift);
          path +=
            ' Q ' +
            (r - 8) +
            ' ' +
            bottom +
            ' ' +
            (r + 2) +
            ' ' +
            bottom +
            ' C ' +
            (r + 10) +
            ' ' +
            bottom +
            ' ' +
            (r + 8) +
            ' ' +
            edge +
            ' ' +
            (r + 10) +
            ' ' +
            edge;
          y = edge;
        });
        path += ' H ' + (grid.width + 10);
      }
      outlines[i].setAttribute('d', path);
    }
    if (elapsed < 1050) running = requestAnimationFrame(tracePrices);
  }
  function queuePrices() {
    if (!running) running = requestAnimationFrame(tracePrices);
  }
  const priceSize = new ResizeObserver(queuePrices);
  function setupPrices() {
    priceSize.disconnect();
    items = [...priceGrid.children];
    since = performance.now();
    items.forEach((el, j) => {
      el.style.setProperty('--wait', j * 65 + 'ms');
      priceSize.observe(el);
      el.addEventListener('click', () => {
        since = performance.now();
        queuePrices();
      });
    });
    priceSize.observe(priceGrid);
    queuePrices();
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!wasVisible) since = performance.now();
      queuePrices();
    }
    wasVisible = entry.isIntersecting;
  }).observe(priceGrid);
  $('#pause').addEventListener('click', queuePrices);
  reduce.addEventListener('change', queuePrices);

  // Make page counts and editing allowances comparable before opening the details.
  const packageDescriptions = {
    refresh: 'Improve the layout, mobile experience and contact options on one existing page.',
    starter: 'Introduce your business, services and contact details on one new page.',
    'small-business':
      'Three pages to introduce your business, explain your services and take enquiries.',
    complete: 'Five pages, including a gallery or portfolio to show customers your work.',
    'essential-care': 'Monthly health checks and uptime monitoring setup where supported.',
    'business-care': 'Monthly checks and up to 30 minutes of small edits each month.',
    'priority-care': 'Up to 60 minutes of edits or minor fixes per month, with priority handling.',
  };
  function show(i, match = -1) {
    tab = i;
    pricing
      .querySelectorAll('[data-page]')
      .forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('.plans').classList.toggle('extras', i === 1);
    $('.plans').innerHTML = catalog[i]
      .map((item, j) => {
        let price =
          i === 0
            ? '£' + item.priceGBP
            : i === 1
              ? '£' + item.minGBP + '–£' + item.maxGBP
              : '£' + item.monthlyGBP + ' <span>/ month</span>';
        let notes =
          i === 0
            ? 'Indicative build time of ' + [2, 4, 7, 14][j] + ' days after the agreed start.'
            : i === 1
              ? 'Excluded from this estimate: ' + item.excluded.join(', ') + '.'
              : item.notes.join(' ');
        return `<div class="plan ${j === match ? 'match' : ''}"><button aria-expanded="${match === j}" aria-controls="fold${j}"><strong>${item.name}</strong><span class="amount">${price}${i === 0 ? '<small>£' + (item.priceGBP / 2).toFixed(2) + ' deposit</small>' : ''}</span><span class="summary">${packageDescriptions[item.id] || item.description}</span><span class="more">What’s included</span></button><div class="fold ${match === j ? 'show' : ''}" id="fold${j}" ${match === j ? '' : 'inert'}><div><article><ul>${(item.deliverables || item.included).map((t) => '<li>' + t + '</li>').join('')}</ul><p>${notes}</p></article></div></div><a class="askPlan" href="${base}/contact?service=${item.id}" aria-label="Enquire about ${item.name}">Enquire <span aria-hidden="true">→</span></a></div>`;
      })
      .join('');
    pricing.querySelectorAll('.plan button').forEach(
      (btn) =>
        (btn.onclick = () => {
          const panel = btn.nextElementSibling;
          let opened = panel.classList.toggle('show');
          panel.inert = !opened;
          btn.setAttribute('aria-expanded', opened);
        }),
    );
    setupPrices();
    $('.terms').innerHTML =
      i === 0
        ? '<p><strong>How payment works</strong>50% upfront, then 50% after you approve the preview and before handover.</p><p><strong>Budgeting for launch</strong>Hosting, domains, paid tools and extra functionality are separate. We’ll agree the scope before work starts.</p>'
        : i === 1
          ? '<p><strong>About these estimates</strong>The final quote depends on your existing site, the changes you need and any third-party costs.</p>'
          : '<p><strong>Optional monthly support</strong>Hosting and domain fees are separate. Plans do not include round-the-clock cover or guaranteed response times.</p>';
  }
  const finder = $('#finder'),
    guide = $('#guide');
  const [packs, extras, care] = catalog;
  const photoCheck = 'For more than 12 images, I’ll confirm the gallery scope before quoting.';
  function money(l, h = l) {
    const pounds = (n) => '£' + n.toFixed(Number.isInteger(n) ? 0 : 2);
    return pounds(l) + (h > l ? '–' + pounds(h) : '');
  }
  function paymentRows(lines, partial, build) {
    if (!lines.length || partial) return [];
    const lo = lines.reduce((n, x) => n + x.min, 0),
      hi = lines.reduce((n, x) => n + x.max, 0);
    if (!build) return lines.length > 1 ? [['Estimated extras', money(lo, hi)]] : [];
    const half = money(lo / 2, hi / 2);
    return [
      ['Estimated project total', money(lo, hi)],
      ['50% deposit', half],
      ['50% after preview approval, before delivery', half],
    ];
  }
  const charges = (rows) =>
    rows
      .map(([n, v]) => '<div class="charge"><span>' + esc(n) + '</span><b>' + esc(v) + '</b></div>')
      .join('');
  const scopeHeading = (a) =>
    a.length
      ? '<div class="scope"><strong>' +
        (a.every((t) => t === photoCheck) ? 'Gallery scope to confirm' : 'Separate quote needed') +
        '</strong>' +
        a.map((s) => '<p>' + esc(s) + '</p>').join('') +
        '</div>'
      : '';
  let detailed = false;

  let answers = {},
    step = 0,
    draft = '',
    lastPlan = '';
  const esc = (x) =>
    String(x)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const has = (key, i) => answers[key]?.includes(i),
    existing = () => [1, 2, 3, 4].includes(answers.kind);
  function questions() {
    const q = [],
      add = (key, title, options, hint = '', type = 'one') =>
        q.push({ key, title, options, hint, type });
    add(
      'kind',
      'What are you starting with?',
      [
        'My first website',
        'A site I want to rebuild',
        'One page that needs a refresh',
        'A specific improvement',
        'Ongoing care only',
      ],
      'Choose the closest fit. You can change it later.',
    );
    add('business', 'What does your business do?', [
      'Trade or local service',
      'Shop or independent retailer',
      'Food or hospitality',
      'Salon or appointments',
      'Creative or portfolio',
      'Professional services',
      'Something else',
    ]);
    add(
      'size',
      'Who runs the business?',
      ['Just me', 'A small team', 'Several teams or locations'],
      'Optional. This helps plan who supplies content.',
      'optional',
    );
    add('reach', 'Who do you want to reach?', [
      'Customers nearby',
      'Customers across the UK',
      'Both local and national customers',
      'Other or unsure',
    ]);
    if (answers.kind !== 4) {
      add(
        'goals',
        'What should visitors be able to do?',
        [
          'Get in touch',
          'Browse my work',
          'Find me locally',
          'Book an appointment',
          'Buy products online',
          'Check my credentials',
        ],
        'Select any that matter. Skip if undecided.',
        'many',
      );
      if (answers.kind < 2)
        add(
          'pages',
          'How much space do you need?',
          [
            'One page with sections',
            'Separate service and contact pages',
            'A dedicated gallery and About page too',
            'More than five pages',
            'Help me decide',
          ],
          'Choose the simplest layout that would work for your customers.',
        );
      add(
        'features',
        'Which features do you need?',
        [
          'Basic contact details',
          'Photo gallery',
          'Booking provider integration',
          'Map or directions',
          'Customer testimonials',
          'Separate page for each service',
          'Custom forms or other functionality',
        ],
        'Select any. I’ll check what’s already covered.',
        'many',
      );
      if (has('features', 5) && answers.kind < 2)
        add(
          'count',
          'How many individual service pages?',
          ['One', 'Two', 'Three', 'Four or more', 'Not sure yet'],
          'Allow space for a homepage and contact page too.',
        );
      add(
        'extras',
        'Do you need any of these specific services?',
        extras.map((e) => e.name),
        'Only select work you want priced separately. Related choices are counted once.',
        'many',
      );
      if (has('features', 1) || has('goals', 1) || has('extras', 4))
        add('photos', 'How many photos are you planning to show?', [
          'Up to 12',
          'More than 12',
          'Not sure',
        ]);
    }
    add(
      'ready',
      'What do you already have?',
      [
        'Domain name',
        'Hosting',
        'Logo and branding',
        'Photos',
        'Written content',
        ...(existing() ? ['Access to the website'] : []),
      ],
      'Select what’s ready. Leave blank if you’re starting from scratch.',
      'many',
    );
    if (answers.kind !== 4) {
      add(
        'budget',
        'Do you have a project budget in mind?',
        [],
        'Optional. Enter a spending limit in pounds. It won’t change the price.',
        'number',
      );
      add(
        'date',
        'When would you like to go live?',
        [],
        'Optional target date, subject to availability.',
        'date',
      );
      if (answers.date) add('flex', 'How flexible is that date?', ['Flexible', 'Fixed deadline']);
    }
    add(
      'support',
      'How much help do you want each month?',
      [
        'I’ll manage updates myself',
        'Routine checks only',
        'Up to 30 minutes of small edits',
        'Up to 60 minutes of edits or minor fixes',
        'More than an hour or unsure',
      ],
      'Monthly support is optional and priced separately.',
    );
    return detailed
      ? q
      : q.filter(
          (x) =>
            !['size', 'reach', 'ready', 'budget', 'date', 'flex'].includes(x.key) &&
            (answers.kind !== 4 || x.key !== 'business'),
        );
  }
  function calculate() {
    const k = answers.kind,
      newSite = k === 0 || k === 1,
      scope = [],
      notes = [],
      reasons = [],
      savings = [],
      prep = [],
      go = (i) => has('goals', i) && k !== 4,
      ft = (i) => has('features', i) && k !== 4;
    let index = k === 2 ? 0 : -1,
      structure = '',
      set = new Set(k === 4 ? [] : answers.extras || []);
    if (newSite) {
      let pages = [1, 3, 5, 6, go(1) || ft(1) ? 5 : go(5) || go(3) ? 3 : 1][answers.pages ?? 4];
      const serviceCount = ft(5) ? [1, 2, 3, 4, 0][answers.count ?? 4] : 0;
      if (ft(5)) {
        if (!serviceCount) scope.push('Confirm the number of service pages.');
        else pages = Math.max(pages, 2 + serviceCount + (answers.pages === 2 ? 2 : 0));
      }
      if (pages > 5)
        scope.push('The website build needs a separate quote for more than five pages.');
      else {
        index = pages === 1 ? 1 : pages <= 3 ? 2 : 3;
        const label = [
          'Services',
          'Products',
          'Menu',
          'Treatments',
          'Portfolio',
          'Services',
          'What I offer',
        ][answers.business ?? 6];
        structure =
          index === 1
            ? 'One page with an introduction, ' + label.toLowerCase() + ' and contact details.'
            : serviceCount > 1
              ? 'Home, ' +
                serviceCount +
                ' service pages and Contact' +
                (serviceCount === 2 ? ' with room for one more page.' : '.')
              : index === 2
                ? 'Home · ' + label + ' · Contact'
                : 'Home · ' +
                  label +
                  ' · About · ' +
                  (label === 'Portfolio' ? 'Projects' : 'Gallery') +
                  ' · Contact';
        reasons.push(
          'The smallest listed build covering this layout has ' +
            [0, 1, 3, 5][index] +
            ' page' +
            (index === 1 ? '' : 's') +
            '.',
        );
      }
    }
    if (k === 2)
      reasons.push(
        'Keep your existing site and improve one page, including layout, mobile usability and clearer contact options.',
      );

    if (go(4))
      scope.push(
        'Checkout and payments need a separate quote. A base website price only covers the information pages.',
      );
    if (go(3) || ft(2)) set.add(5);
    if (ft(1) || go(1)) set.add(4);
    if (index === 3 && set.delete(4))
      savings.push('Complete includes a gallery. I’ll confirm the image selection with you.');
    if (answers.photos === 1) {
      set.delete(4);
      scope.push(photoCheck);
    }
    if (newSite && set.delete(3))
      scope.push('Confirm the new form requirements. The upgrade price is for an existing form.');
    if (ft(6)) scope.push('Custom features need a separate quote.');
    if (ft(3) || ft(4)) notes.push('Confirm map or testimonial requirements before quoting.');
    if (!newSite && ft(5)) scope.push('New service pages go beyond a single-page update.');
    if (set.has(5))
      notes.push('Check booking provider compatibility. Subscription fees are separate.');
    if (set.has(2)) notes.push('Check business profile eligibility and number of locations.');
    if (go(2) && !set.has(1))
      savings.push(
        'Consider local SEO if nearby searches matter. It hasn’t been added to your estimate.',
      );
    if (newSite && index >= 1 && !set.has(1))
      savings.push('Basic on-page SEO is included. Start there before buying extra search work.');
    if (go(0) && !set.has(3) && index >= 0)
      savings.push('Contact options are included. You may not need a separate form upgrade.');
    if (k === 3 && !set.size) notes.push('No fixed-price improvement selected.');
    if (k === 4 && answers.support === 0)
      notes.push('You chose to manage changes yourself. No plan is recommended.');
    if (answers.support === 4) notes.push('Discuss the ongoing workload before choosing care.');
    if (existing() && !has('ready', 5)) prep.push('Check you can access your existing website.');
    if (answers.size === 2) prep.push('Choose a contact to coordinate feedback across teams.');
    if (k !== 4) {
      const missing = ['domain', 'hosting', 'branding', 'photos', 'copy'].filter(
        (_, i) => !has('ready', i),
      );
      if (missing.length) prep.push('Confirm what’s needed for ' + missing.join(', ') + '.');
    }
    const lines = [],
      add = (name, min, max, why) => {
        lines.push({ name, min, max, why });
      };
    if (index >= 0) {
      let x = packs[index];
      add(x.name, x.priceGBP, x.priceGBP, reasons[0]);
    }
    for (const i of set) {
      const x = extras[i];
      add(x.name, x.minGBP, x.maxGBP, x.scope);
    }
    const low = lines.reduce((n, x) => n + x.min, 0),
      high = lines.reduce((n, x) => n + x.max, 0);

    const sum = lines.length
      ? money(low, high)
      : k === 4
        ? answers.support === 0
          ? 'No monthly plan selected'
          : 'Care only'
        : 'Scope check needed';
    const monthly = care[answers.support - 1];
    if (!scope.length && k !== 4 && answers.budget && lines.length) {
      const limit = Number(answers.budget);
      prep.push(
        low > limit
          ? 'Above your budget by at least £' +
              (low - limit).toFixed(2) +
              '. Discuss a smaller first phase.'
          : high > limit
            ? 'The upper estimate exceeds your budget. Agree priorities before proceeding.'
            : 'The listed work fits your budget. Allow for any separate costs.',
      );
    }
    if (index >= 0)
      prep.push(
        'Indicative base build: ' +
          [2, 4, 7, 14][index] +
          ' days after the agreed start. Extra work may extend this.',
      );
    if (k !== 4 && answers.date)
      prep.push(
        'Requested launch: ' +
          answers.date +
          (answers.flex === 1 ? ' (fixed)' : '') +
          '. Availability needs confirmation.',
      );
    return {
      scope,
      build: index >= 0,
      lines,
      sum,
      monthly,
      structure,
      notes,
      prep,
      savings,
      money,
    };
  }
  function brief() {
    return questions()
      .map((q) => {
        const v = answers[q.key];
        if (v == null || v === '' || (Array.isArray(v) && !v.length)) return '';
        return (
          q.title +
          ' ' +
          (Array.isArray(v)
            ? v.map((i) => q.options[i]).join(', ')
            : (q.options[v] ?? (q.type === 'number' ? '£' : '') + v))
        );
      })
      .filter(Boolean)
      .join('\n');
  }

  function focusGuide() {
    const heading = finder.querySelector('h3');
    heading.focus({ preventScroll: true });
    if (
      finder.getBoundingClientRect().top < 85 ||
      finder.getBoundingClientRect().bottom > innerHeight
    )
      finder.scrollIntoView({ block: 'start', behavior: quiet() ? 'instant' : 'smooth' });
  }
  function openGuide() {
    finder.hidden = false;
    guide.setAttribute('aria-expanded', 'true');
    guide.textContent = 'Close planner ×';
    pricing.classList.add('planning');
  }
  function closeGuide() {
    finder.hidden = true;
    guide.setAttribute('aria-expanded', 'false');
    guide.textContent = 'Plan your website →';
    pricing.classList.remove('planning');
  }
  function goStep(n) {
    step = n;
    render();
  }
  function render() {
    openGuide();
    const qs = questions();
    if (step >= qs.length) {
      step = qs.length;
      results();
      return;
    }
    const q = qs[step],
      v = answers[q.key],
      multi = q.type === 'many',
      input = ['number', 'date'].includes(q.type);
    finder.innerHTML = `<div class="meter"><span>Step ${step + 1} of ${qs.length}</span><progress max="${qs.length}" value="${step + 1}"></progress></div><h3 tabindex="-1">${q.title}</h3><p>${q.hint}</p><div class="options"></div><div class="rec"><button id="prev">${step ? '← Back' : 'Exit planner'}</button><span id="running"></span><button id="advance"></button></div>`;
    const options = $('.options');
    if (!step) {
      const mode = document.createElement('button');
      mode.id = 'mode';
      mode.textContent = detailed
        ? 'Use the short planner'
        : 'Include timing, budget and preparation';
      mode.setAttribute('aria-pressed', String(detailed));
      mode.onclick = () => {
        detailed = !detailed;
        if (!detailed)
          for (const key of ['size', 'reach', 'ready', 'budget', 'date', 'flex'])
            delete answers[key];
        render();
      };
      options.after(mode);
    }

    if (input) {
      const el = document.createElement('input');
      el.type = q.type;
      el.value = v || '';
      el.setAttribute('aria-label', q.title);
      if (q.type === 'number') {
        el.min = 0;
        el.step = '0.01';
        el.placeholder = '£  Budget (optional)';
      } else {
        const d = new Date();
        el.min = new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      }
      el.oninput = () => {
        answers[q.key] = el.value;
        refresh();
      };
      options.append(el);
    } else
      q.options.forEach((label, i) => {
        const b = document.createElement('button');
        b.textContent = label;
        b.onclick = () => {
          if (multi) {
            const old = answers[q.key] || [];
            answers[q.key] = old.includes(i) ? old.filter((j) => j !== i) : [...old, i];
          } else answers[q.key] = i;
          for (const key of Object.keys(answers))
            if (!questions().some((x) => x.key === key)) delete answers[key];
          refresh();
        };
        options.append(b);
      });
    function refresh() {
      const val = answers[q.key];
      options
        .querySelectorAll('button')
        .forEach((b, i) => b.setAttribute('aria-pressed', multi ? has(q.key, i) : i === val));
      const empty = val == null || val === '' || (multi && !val.length);
      $('#advance').disabled = q.type === 'one' && empty;
      $('#advance').textContent =
        step === questions().length - 1
          ? 'See my plan →'
          : empty && q.type !== 'one'
            ? 'Skip →'
            : 'Continue →';
      const r = calculate();
      $('#running').textContent =
        answers.kind !== undefined &&
        (![0, 1].includes(answers.kind) || answers.pages !== undefined) &&
        r.lines.length
          ? r.scope.length
            ? 'Scope to confirm'
            : 'Listed work · ' + r.sum
          : '';
      $('.meter span').textContent = 'Step ' + (step + 1) + ' of ' + questions().length;
      $('.meter progress').max = questions().length;
    }
    refresh();
    $('#prev').onclick = () => (step ? goStep(step - 1) : closeGuide());
    $('#advance').onclick = () => {
      if (input && !options.firstChild.reportValidity()) return;
      if (q.key === 'date' && !answers.date) delete answers.flex;
      goStep(step + 1);
    };
    focusGuide();
  }
  function results() {
    const r = calculate(),
      block = (title, a) =>
        a.length
          ? '<h4>' +
            title +
            '</h4><ul>' +
            a.map((t) => '<li>' + esc(t) + '</li>').join('') +
            '</ul>'
          : '';
    finder.innerHTML = `<h3 tabindex="-1">Your website plan</h3><p>Indicative prices for the listed work only. I’ll confirm the scope and send you a quote before you decide.</p><div class="report"><div>${scopeHeading(r.scope)}${r.scope.length && r.lines.length ? '<h4>' + (r.build ? 'Base work only' : 'Extras only') + '</h4>' : ''}${r.lines.map((x) => '<div class="estimate"><strong>' + x.name + '</strong><b>' + r.money(x.min, x.max) + '</b><p>' + x.why + '</p></div>').join('')}${charges(paymentRows(r.lines, r.scope.length, r.build))}${!r.lines.length && !r.scope.length ? '<h4>' + r.sum + '</h4>' : ''}${r.monthly ? '<p>Optional ' + r.monthly.name + ' · £' + r.monthly.monthlyGBP + '/month<br>' + r.monthly.included[1] + '</p>' : ''}${r.structure ? '<h4>Suggested layout</h4><p>' + r.structure + '</p>' : ''}<p>Hosting, domains, subscriptions and custom work are separate.</p></div><div>${block('Worth checking', r.notes)}${block('Where you can save', r.savings)}${block('Next steps', r.prep)}</div></div><div class="rec"><button id="revise">← Back</button><button id="reset">Start again</button><button id="draft">Continue to enquiry →</button></div><details><summary>Review or edit answers</summary></details>`;
    const d = finder.querySelector('details');
    questions().forEach((q, i) => {
      let b = document.createElement('button');
      b.textContent = q.title + ' →';
      b.onclick = () => goStep(i);
      d.append(b);
    });
    $('#revise').onclick = () => goStep(step - 1);
    $('#reset').onclick = () => {
      answers = {};
      detailed = false;
      lastPlan = draft = '';
      goStep(0);
    };
    $('#draft').onclick = () => enquire('', '', true);
    focusGuide();
  }
  guide.onclick = () => (finder.hidden ? render() : closeGuide());
  pricing.querySelectorAll('[data-page]').forEach(
    (b) =>
      (b.onclick = () => {
        closeGuide();
        show(+b.dataset.page);
        history.replaceState(snapshot(), '', tab === 2 ? '/web/maintenance' : '/web/services');
        updateCard();
      }),
  );
  function go(i, j = -1) {
    eq.hidden = true;
    closeGuide();
    $('main').hidden = true;
    pricing.hidden = false;
    show(i, j);
    menuState(false);
    scrollTo(0, 0);
    syncNav();
    if (!starting) pricing.querySelector('h1').focus({ preventScroll: true });
  }
  document.querySelectorAll('a').forEach((a) => {
    if ([base + '/services', base + '/services#refresh', base + '/maintenance'].includes(a.href))
      a.onclick = (e) => {
        e.preventDefault();
        go(a.href.endsWith('maintenance') ? 2 : 0, a.hash === '#refresh' ? 0 : -1);
      };
  });
  pricing.querySelector('a[href="#top"]').onclick = (e) => {
    e.preventDefault();
    scrollTo(0, 0);
    syncNav();
  };
  const eq = document.createElement('section');
  eq.id = 'enquiry';
  eq.hidden = true;
  pricing.after(eq);
  const option = (x, price) =>
    '<option value="' + x.id + '">' + x.name + ' · £' + price + '</option>';
  eq.innerHTML = `<button id="backprice">← Services & pricing</button>
<h1 tabindex="-1">Tell me about <em>your project.</em></h1>
<p>Review your draft before sending it from your email app. You can also email <a class="directEmail" href="mailto:dylsonator.b@gmail.com">dylsonator.b@gmail.com</a>.</p>
<form id="briefForm"><div class="fields"><div class="pair"><label>Your name<input name="client" required autocomplete="name"></label><label>Email address<input name="email" type="email" required autocomplete="email"></label></div>
<label id="notesLabel"><strong>What would you like to achieve?</strong><textarea name="notes" rows="3" placeholder="For example, I’d like people to see my recent work and request a quote." required></textarea></label><details id="optionsPanel"><summary>Package, extras and monthly care</summary><div class="fields"><label>Business name <span>(optional)</span><input name="company" autocomplete="organization"></label>
<label>Website package<select name="build"><option value="">Unsure or no new build</option>${packs.map((x) => option(x, x.priceGBP)).join('')}</select></label>

<fieldset><legend>Additional services <span>(optional)</span></legend><div class="pair">${extras.map((x, i) => '<label class="extra"><input type="checkbox" name="add" value="' + i + '"><div>' + x.name + '<span>£' + x.minGBP + '–£' + x.maxGBP + '</span></div></label>').join('')}</div></fieldset>


<label>Monthly care<select name="support"><option value="">No plan selected</option>${care.map((x) => option(x, x.monthlyGBP + '/month')).join('')}</select></label>
</div></details><label id="existing">Current website <span>(optional)</span><input name="site" placeholder="example.co.uk"></label><label id="booking">Which booking system do you use? <span>(optional)</span><input name="provider" placeholder="I haven’t picked one yet"></label><label id="gallery">How many photos do you have? <span>(optional)</span><input type="number" min="0" name="photos"></label><details id="referencePanel"><summary>Demo or website inspiration</summary><div class="fields"><label>Demo inspiration <span>(optional)</span><select name="inspiration"><option value="">None selected</option>${sites.map(([name, id]) => '<option value="' + id + '">' + name + '</option>').join('')}<option value="other">Other — add a website link</option></select></label>
<label id="customDemo" hidden>Website link<input name="referenceURL" inputmode="url" autocomplete="url" placeholder="https://example.co.uk" autocapitalize="none" spellcheck="false" disabled></label>
<label id="idea">What would you take from this website? <span>(optional)</span><input name="detail" placeholder="The layout, colours or a particular feature"></label>
</div></details>
<details id="imported" hidden><summary>Review your planner answers</summary><textarea name="importedText" rows="9" aria-label="Planner answers"></textarea><button type="button" id="remove">Remove planner answers</button></details>
</div><aside><small>Live summary</small><h2>Your enquiry</h2><div id="totals" aria-live="polite"></div>
<button type="submit" class="btn">Preview email <b>→</b></button>
<button type="button" id="planMore">Help me choose a package →</button></aside></form>
<dialog aria-labelledby="previewTitle"><h2 id="previewTitle">Your email draft</h2><p>To dylsonator.b@gmail.com</p><textarea id="message" rows="12" aria-label="Edit your email draft"></textarea><div class="row"><button id="closeDraft">Back</button><button id="copy">Copy draft</button><a id="openEmail" class="btn">Open email app →</a></div><p role="status" id="status"></p></dialog>`;
  const form = $('#briefForm'),
    f = form.elements,
    checks = [...form.querySelectorAll('[name=add]')],
    dialog = eq.querySelector('dialog');
  let planNote = '',
    linesForMail = [],
    original = '';
  let planScope = [],
    largeGallery = false;
  function summary() {
    const pack = packs.find((x) => x.id === f.build.value),
      monthly = care.find((x) => x.id === f.support.value),
      demo = sites.find((x) => x[1] === f.inspiration.value);
    const complete = pack === packs[3],
      fresh = pack && pack !== packs[0];
    $('#booking').hidden = !checks[5].checked;
    $('#gallery').hidden = !(checks[4].checked || complete || largeGallery);
    const custom = f.inspiration.value === 'other';
    $('#idea').hidden = !demo && !custom;
    $('#customDemo').hidden = !custom;
    f.photos.disabled = $('#gallery').hidden;
    const ref = f.referenceURL;
    ref.disabled = !custom;
    ref.required = custom;
    ref.setCustomValidity('');
    let url = '';
    if (custom && ref.value && !ref.value.trim()) ref.setCustomValidity('Enter a website link.');
    if (custom && ref.value.trim()) {
      try {
        const raw = ref.value.trim(),
          u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
        if (
          !u.hostname.includes('.') ||
          u.username ||
          u.password ||
          /\s/.test(raw) ||
          /^[a-z][a-z\d+.-]*:(?!\/\/)/i.test(raw)
        )
          throw Error();
        url = u.href;
      } catch {
        ref.setCustomValidity('Enter a website link such as https://example.co.uk');
      }
    }
    ref.dataset.link = url;
    checks[4].disabled = complete;
    checks[4].parentElement.querySelector('span').textContent = complete
      ? 'Included in Complete'
      : '£39–£79';
    const lines = [],
      warnings = [],
      scope = planScope.slice();
    if (pack) lines.push({ name: pack.name, min: pack.priceGBP, max: pack.priceGBP });
    const photoCount = f.photos.value;
    const oversized =
      !$('#gallery').hidden && (photoCount ? Number(photoCount) > 12 : largeGallery);
    if (oversized) scope.push(photoCheck);
    if (complete)
      checks[4].parentElement.querySelector('span').textContent = oversized
        ? 'Scope to confirm'
        : 'Included in Complete';
    checks.forEach((box, i) => {
      if (!box.checked || box.disabled) return;
      const x = extras[i];
      if (i === 3 && fresh) {
        scope.push('New form requirements need a quote. The upgrade price covers existing forms.');
        return;
      }
      if (i === 4 && oversized) return;
      lines.push({ name: x.name, min: x.minGBP, max: x.maxGBP });
    });
    if (complete && !oversized)
      warnings.push('Complete includes a gallery. I’ll confirm the image selection with you.');
    if (checks[5].checked) warnings.push('Booking subscription fees are separate.');
    const rows = lines.map((x) => [x.name, money(x.min, x.max)]);
    rows.push(...paymentRows(lines, scope.length, !!pack));
    if (monthly) rows.push([monthly.name, '£' + monthly.monthlyGBP + '/month']);
    const qualifier = scope.length && lines.length ? (pack ? 'Base work only' : 'Extras only') : '';
    linesForMail = [
      ...(scope.length ? ['Scope to confirm'] : []),
      ...scope,
      ...(qualifier ? [qualifier] : []),
      ...rows.map((r) => r.join(' · ')),
      ...warnings,
    ];

    const html =
      scopeHeading(scope) +
      (qualifier ? '<strong>' + qualifier + '</strong>' : '') +
      (url
        ? '<p style="overflow-wrap:anywhere">Inspired by <a style="color:white;text-decoration:underline" target="_blank" rel="noopener noreferrer" href="' +
          esc(url) +
          '">' +
          esc(url) +
          '</a></p>'
        : '') +
      (demo
        ? '<figure><img src="' +
          demo[2] +
          '" alt=""><figcaption>Inspired by ' +
          demo[0] +
          '</figcaption></figure>'
        : '') +
      charges(rows) +
      warnings.map((w) => '<p>' + w + '</p>').join('') +
      (rows.length ? '<p>Estimates only. Hosting, domains and custom work are separate.</p>' : '');
    if ($('#totals')._summary !== html) {
      $('#totals').innerHTML = html;
      $('#totals')._summary = html;
    }
    const aside = form.querySelector('aside');
    aside.classList.toggle('brief', !rows.length && !scope.length && !url && !demo);
    $('#optionsPanel summary').textContent =
      pack || monthly || checks.some((c) => c.checked)
        ? 'Review package, extras and care'
        : 'Package, extras and monthly care';
  }
  function enquire(id = '', inspiration = '', fromPlan = false) {
    if (fromPlan) {
      const r = calculate();
      f.build.value = packs.find((x) => r.lines.some((l) => l.name === x.name))?.id || '';
      f.support.value = r.monthly?.id || '';
      checks.forEach((c, i) => (c.checked = r.lines.some((l) => l.name === extras[i].name)));
      if (largeGallery && !r.scope.includes(photoCheck)) f.photos.value = '';
      planScope = r.scope.filter((t) => t !== photoCheck);
      largeGallery = r.scope.includes(photoCheck);
      if (largeGallery) {
        if (Number(f.photos.value) <= 12) f.photos.value = '';
        checks[4].checked = f.build.value !== 'complete';
      }
      planNote = [brief(), r.structure, ...r.notes].filter(Boolean).join('\n');
      f.importedText.value = planNote;
      $('#imported').hidden = false;
    } else if (id) {
      if (packs.some((x) => x.id === id)) f.build.value = id;
      if (care.some((x) => x.id === id)) f.support.value = id;
      const j = extras.findIndex((x) => x.id === id);
      if (j >= 0) checks[j].checked = true;
    }
    if (inspiration) {
      f.inspiration.value = inspiration;
      syncReference();
    }
    if (id && !fromPlan) $('#optionsPanel').open = true;
    if (fromPlan) $('#optionsPanel').open = false;
    if (f.inspiration.value) $('#referencePanel').open = true;

    $('main').hidden = pricing.hidden = true;
    eq.hidden = false;
    validate();
    menuState(false);
    scrollTo(0, 0);
    syncNav();
    summary();
    if (!starting) eq.querySelector('h1').focus({ preventScroll: true });
  }
  $('#remove').onclick = () => {
    planScope = [];
    largeGallery = false;
    f.importedText.value = '';
    $('#imported').hidden = true;
    validate();
    summary();
  };
  $('#backprice').onclick = () => go(tab);
  $('#planMore').onclick = () => travel({ page: 'pricing', tab: 0, planning: true, step: 0 });
  form.oninput = (e) => {
    f.notes.required = !f.importedText.value.trim();
    summary();
  };
  form.addEventListener(
    'invalid',
    (e) => {
      const d = e.target.closest('details');
      if (d) d.open = true;
    },
    true,
  );
  function validate() {
    f.notes.required = !f.importedText.value.trim();
    f.client.setCustomValidity(f.client.value.trim() ? '' : 'Enter your name.');
    f.notes.setCustomValidity(
      f.notes.required && !f.notes.value.trim() ? 'Describe your project.' : '',
    );
  }
  form.addEventListener('input', validate);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    validate();
    if (!form.reportValidity()) return;
    const body = [
      'Hi Dylan,',
      f.notes.value.trim() || 'I’d like to discuss the website plan below.',
      [
        f.company.value,
        f.site.value && 'Current website: ' + f.site.value,
        !$('#booking').hidden && f.provider.value && 'Booking provider: ' + f.provider.value,
        !$('#gallery').hidden && f.photos.value && 'Photos: ' + f.photos.value,
        f.inspiration.value === 'other'
          ? 'Website inspiration: ' + f.referenceURL.dataset.link
          : f.inspiration.value && 'Demo: ' + f.inspiration.selectedOptions[0].textContent,
        f.inspiration.value && f.detail.value,
      ]
        .filter(Boolean)
        .join('\n'),
      linesForMail.join('\n'),
      f.importedText.value &&
        'Original planning notes (current selections above):\n' + f.importedText.value,
      f.client.value + '\n' + f.email.value,
    ]
      .filter(Boolean)
      .join('\n\n');
    if (body !== original) {
      if (
        original &&
        $('#message').value !== original &&
        !confirm('Replace your edited email with the updated enquiry?')
      )
        return;
      $('#message').value = original = body;
    }
    $('#status').textContent = '';
    updateMail();
    dialog.showModal();
  });
  function updateMail() {
    $('#openEmail').href =
      'mailto:dylsonator.b@gmail.com?subject=Website%20enquiry&body=' +
      encodeURIComponent($('#message').value);
  }
  $('#message').oninput = updateMail;
  $('#closeDraft').onclick = () => dialog.close();
  $('#copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('#message').value);
      $('#status').textContent = 'Draft copied.';
    } catch {
      $('#message').select();
      $('#status').textContent = 'Text selected. Use your device’s copy command.';
    }
  };
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      if (a.href.split('?')[0] === base + '/contact') {
        e.preventDefault();
        enquire(new URL(a.href).searchParams.get('service'));
        return;
      }
    },
    true,
  );

  if (routeKey() === '#pricing') go(0, window.location.hash === '#refresh' ? 0 : -1);
  else if (routeKey() === '#web-maintenance') go(2);
  const captures = {
    'games-case-study': [
      '/images/portfolio/captures/games-case-study.jpg',
      '/portfolio/9b8a1dac14cd58.jpg',
      '/portfolio/673ce3831db64f.jpg',
    ],
    'web-home': [
      '/images/portfolio/captures/web-home.jpg',
      '/portfolio/867af6a9645828.jpg',
      '/portfolio/3ed47a61509f5c.jpg',
    ],
    'games-home': [
      '/images/portfolio/captures/games-home.jpg',
      '/portfolio/bd1046588aed7c.jpg',
      '/portfolio/2e83be35e54ae6.jpg',
    ],
    'games-projects': [
      '/images/portfolio/captures/games-projects.jpg',
      '/portfolio/567409c786642f.jpg',
      '/portfolio/f0fab2ee178b5d.jpg',
    ],
    'web-contact': [
      '/images/portfolio/captures/web-contact.jpg',
      '/portfolio/7028684b3d2da8.jpg',
      '/portfolio/128d87bcfb5798.jpg',
    ],
    'web-services': [
      '/images/portfolio/captures/web-services.jpg',
      '/portfolio/d13a9c31a1e73b.jpg',
      '/portfolio/89039a81f7fffa.jpg',
    ],
  };
  const work = document.createElement('section');
  work.id = 'webCases';
  work.hidden = true;
  pricing.after(work);
  const entries = [
    [
      'Web development',
      'Helping a business owner choose a website',
      'A first-time buyer may know what customers need to do without knowing how many pages to order. I designed the journey around that uncertainty.',
      [
        [
          'web-home',
          'Homepage',
          'Introduce the person behind the work',
          'I wanted visitors to know who they would be working with. The introduction now sits beside a business demo, with a starting price and a direct route to examples.',
          'Visitors can try a booking or put an item in a basket, then include that demo in their enquiry.',
        ],
        [
          'web-services',
          'Pricing',
          'Start with the customer’s goal',
          'The planner asks about customers, features and existing content. If the package already includes a gallery, the estimate leaves out the extra gallery fee.',
          'The planner reads from the package list and separates one-off work from optional monthly care. Custom requirements stay outside the subtotal.',
        ],
        [
          'web-contact',
          'Enquiry',
          'Keep the choices people have made',
          'Customers can bring across their plan, select a demo or paste an example from another website. They can check the price breakdown before opening their email app.',
          'The form updates as services change. It prepares a draft locally so the customer can edit it before sending.',
        ],
      ],
    ],
    [
      'Games programming',
      'Showing how a game was built',
      'I wanted someone reviewing my work to see the game in motion and then choose how much of the programming to explore.',
      [
        [
          'games-home',
          'Homepage',
          'Lead with the work',
          'I used a still from The Last Service to set the tone. You can switch to footage of Twisted Guardians or explore the tactical map in Sightline Command.',
          'The foreground text sits over a gradient. On smaller screens the media moves below the introduction so it stays readable.',
        ],
        [
          'games-projects',
          'Archive',
          'Make projects easy to scan',
          'You can filter by engine, team experience or technical focus. Choose “On GitHub” to go straight to the code for six projects.',
          'The archive and the walkthroughs use the same project records. When you go back, the archive keeps your filter and returns you to the project you opened.',
        ],
        [
          'games-case-study',
          'Walkthrough',
          'Explain one decision at a time',
          'The Last Service pairs each part of the game with a screenshot and a short explanation. Visitors can move from the bus shelter to the eight-stamp system without losing their place.',
          'Keyboard controls and a larger screenshot viewer share the same chapter selection. The larger viewer skips chapters without an image.',
        ],
      ],
    ],
  ];
  let project = 0,
    chapter = 0,
    view = 'Desktop';
  function openProjects(id = -1) {
    menuState(false);
    eq.hidden = pricing.hidden = $('main').hidden = true;
    work.hidden = false;
    if (id < 0) {
      work.innerHTML = `<small>Personal projects</small><h1 tabindex="-1">My portfolio <em>case studies.</em></h1><p>See how I designed this site for business owners and my games portfolio for recruiters. Compare the earlier designs with the current versions.</p><div class="also"><strong>Looking for examples for your business?</strong><button id="browseExamples">Explore 10 business demos →</button></div><div class="casePair">${entries.map(([name, title, desc, parts], i) => `<button data-case="${i}"><img alt="" src="${captures[parts[0][0]][1]}"><small>${name}</small><h2>${title} <b>→</b></h2></button>`).join('')}</div>`;
      work.querySelectorAll('[data-case]').forEach((b, i) => (b.onclick = () => openProjects(i)));
      $('#browseExamples').onclick = () => $('nav a[href="#work"]').click();
    } else {
      project = id;
      chapter = 0;
      view = 'Desktop';
      const [name, title, desc, parts] = entries[id];
      work.innerHTML = `<button id="caseBack">← All web projects</button><small>Personal project · ${name}</small><h1 tabindex="-1">${title}</h1><p>${desc}</p><div class="walkGrid"><div class="display"><div class="modes">${['Desktop', 'Mobile', 'Compare'].map((m) => '<button>' + m + '</button>').join('')}<button id="big">Expand</button></div><div class="surface"></div></div><div class="explain"><div class="chapters">${parts.map((x, j) => '<button>' + x[1] + '</button>').join('')}</div><div class="words" aria-live="polite"></div><div class="caseNav"><button aria-label="Previous screen">←</button><span></span><button aria-label="Next screen">→</button></div></div></div><div class="also"><button id="nextSite">Next · ${entries[1 - id][0]} →</button><button class="btn" id="discuss">Discuss your website →</button></div><dialog aria-label="Expanded case study"><button id="shut">Close ×</button><div class="largeShot"></div></dialog>`;
      $('#caseBack').onclick = () => (history.state?.fromGrid ? history.back() : openProjects());
      $('#nextSite').onclick = () => openProjects(1 - id);
      $('#discuss').onclick = () => enquire();
      work
        .querySelectorAll('.chapters button')
        .forEach((b, i) => (b.onclick = () => screenStory(i)));
      work.querySelectorAll('.modes button:not(#big)').forEach(
        (b) =>
          (b.onclick = () => {
            view = b.textContent;
            drawScreen();
          }),
      );
      work
        .querySelectorAll('.caseNav button')
        .forEach((b, i) => (b.onclick = () => screenStory((chapter + (i ? 1 : 2)) % 3)));
      $('#big').onclick = () => {
        const d = work.querySelector('dialog');
        renderImage($('.largeShot'));
        d.showModal();
      };
      $('#shut').onclick = () => work.querySelector('dialog').close();
      screenStory(0);
    }
    scrollTo(0, 0);
    syncNav();
    if (!starting) work.querySelector('h1').focus({ preventScroll: true });
  }
  function screenStory(i) {
    chapter = i;
    const [key, label, h, p, how] = entries[project][3][i];
    work
      .querySelectorAll('.chapters button')
      .forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    $('.words').innerHTML =
      '<h2>' +
      h +
      '</h2><p>' +
      p +
      '</p><details><summary>How I built it</summary><p>' +
      how +
      '</p></details>';
    $('.caseNav span').textContent = i + 1 + ' / 3';
    drawScreen();
  }
  function drawScreen() {
    work
      .querySelectorAll('.modes button:not(#big)')
      .forEach((b) => b.setAttribute('aria-pressed', b.textContent === view));
    renderImage($('.surface'));
  }
  function renderImage(host) {
    const [key, label] = entries[project][3][chapter],
      imgs = captures[key],
      alt = entries[project][0] + ' ' + label;
    host.classList.toggle('phone', view === 'Mobile');
    if (view !== 'Compare') {
      host.innerHTML = `<div class="frame"><img alt="${alt}" src="${imgs[view === 'Mobile' ? 2 : 1]}"></div><p>${view} · ${label}</p>`;
      return;
    }
    host.innerHTML = `<div class="pitFrame"><picture><img src="${imgs[0]}" alt="${alt} before"></picture><picture><img src="${imgs[1]}" alt="${alt} after"></picture></div>`;
    const expanded = host.classList.contains('largeShot');
    const small = $('.surface input');
    mountComparison(host, alt, expanded && small ? small.value : 50, (x) => {
      if (expanded && small) {
        small.value = x;
        small.oninput();
      }
    });
  }
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      if (a.href === base + '/projects') {
        e.preventDefault();
        openProjects();
        return;
      }
    },
    true,
  );
  if (routeKey() === '#web-projects') openProjects();

  $('main').insertAdjacentHTML(
    'beforeend',
    `<section id="hello"><div><h2>What do you need <em>your site to do?</em></h2><p>Send me a few lines about your business or a link to your current site. I’ll read it, ask about anything that’s unclear and explain the next step in plain English.</p><div class="address"><a href="mailto:dylsonator.b@gmail.com">dylsonator.b@gmail.com</a><button id="copyEmail" aria-live="polite">Copy</button></div></div>
<div class="note"><label for="shortNote">Tell me about your idea</label><textarea id="shortNote" placeholder="I run a salon and I’d like customers to be able to book online. Could I keep my current booking system?"></textarea><label class="pickLabel" for="demoName">Inspiration (optional)</label><select id="demoName"><option value="">No example selected</option>${sites.map(([name, key]) => '<option value="' + key + '">' + name + '</option>').join('')}<option value="other">Other website — add a link</option></select><label id="quickLink" hidden>Website link<input id="quickUrl" inputmode="url" placeholder="https://example.co.uk"></label><div class="sendrow"><button type="button" id="details" class="btn">Continue to enquiry →</button><button type="button" id="planStart">Help me choose a package</button></div><span>You can review your message before opening your email app.</span></div></section>`,
  );

  $('#hello').insertAdjacentHTML(
    'beforebegin',
    `<section id="journey"><div><h2>From first chat<br>to <em>aftercare.</em></h2><p>Here’s what I’ll do, what I’ll need from you and when you’ll pay.</p></div><div id="steps"></div></section>`,
  );
  const milestones = [
    [
      'Your first enquiry',
      'Tell me what you do, who you want to reach and what you’d like people to do on your website. If you’re replacing a site, tell me what’s worth keeping.',
      'I’ll put the scope, cost and estimated timeline in writing.',
    ],
    [
      'Getting started',
      'Once we agree on the work, I’ll send the deposit invoice and confirm which materials I need, such as your logo, photos and copy.',
      'The 50% deposit is due within seven calendar days. Work starts once it clears and I have your materials.',
    ],
    [
      'Your private preview',
      'I’ll send a password-protected link so you can try the site on your own devices. Check the details and walk through it as a customer would.',
      'You have 14 days for the initial review. I won’t take silence as approval.',
    ],
    [
      'Feedback and approval',
      'Send me your changes together so I can work through them and show you the updates. You have two rounds of revisions within 21 days of the preview.',
      'When you’re happy with the site, confirm your approval in writing.',
    ],
    [
      'Final payment and handover',
      'The remaining 50% is due seven days after preview approval. I’ll launch or hand over your site once I have written approval and the final payment has cleared.',
      'I’ll walk you through the setup and explain how to manage your website.',
    ],
    ['Aftercare', '', ''],
  ];
  const steps = $('#steps');
  milestones.forEach(([title, body, tip], i) => {
    const row = document.createElement('details');
    row.open = i === (routeKey() === '#aftercare' ? 5 : 0);
    row.innerHTML =
      '<summary><span>0' +
      (i + 1) +
      '</span>' +
      title +
      '</summary><div><p>' +
      body +
      '</p><p>' +
      tip +
      '</p></div>';
    if (i === 5) {
      row.lastChild.innerHTML = `<label for="need">What do you need help with?</label><select id="need"><option>Something isn’t working</option><option>I’d like a one-off change</option><option>I need regular updates</option></select><p id="answer" aria-live="polite"></p><button id="follow"></button>`;
      const [need, answer, follow] = row.lastChild.querySelectorAll('select,p,button');
      const routes = [
        [
          'If an agreed feature stops working, I’ll check what’s gone wrong. The bug-fix period runs for 90 days from launch, or 30 days from handover if the site hasn’t gone live.',
          'Describe the issue →',
          'Website link: ' +
            '\nWhat I expected: ' +
            '\nWhat happened instead: ' +
            '\nDevice and browser: ',
        ],
        [
          'Replacing a menu or adding a booking page changes what’s on your site. Send me the page link and what you’d like changed so I can confirm the work and cost with you.',
          'Request a change →',
          'Page link: ' + '\nWhat I’d like changed: ',
        ],
        [
          'If your opening hours, offers or photos change frequently, compare the three monthly care plans to see what each covers.',
          'Compare monthly care →',
          '',
        ],
      ];
      need.onchange = () => {
        const [copy, label, template] = routes[need.selectedIndex];
        answer.textContent = copy;
        follow.textContent = label;
        follow.onclick = () => {
          if (need.selectedIndex === 2) return go(2);
          if (!shortNote.value.trim() || routes.some((r) => r[2] === shortNote.value))
            shortNote.value = template;
          shortNote.placeholder = 'Describe your request';
          shortNote.focus({ preventScroll: true });
          shortNote.scrollIntoView({ block: 'center' });
          shortNote.setSelectionRange(
            template === shortNote.value ? template.indexOf('\n') : shortNote.value.length,
            template === shortNote.value ? template.indexOf('\n') : shortNote.value.length,
          );
        };
      };
      need.onchange();
    }
    steps.append(row);
    row.ontoggle = () => {
      if (!row.open) return;
      for (const other of steps.querySelectorAll('details')) if (other !== row) other.open = false;
      if (!quiet())
        row.lastChild.animate(
          [
            { opacity: 0, transform: 'translateY(-6px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 260, easing: 'ease-out' },
        );
      if (row.getBoundingClientRect().top < 80 && row.matches(':focus-within'))
        row.scrollIntoView({ block: 'start' });
    };
  });

  const shortNote = $('#shortNote'),
    demoSelect = $('#demoName');
  const quickUrl = $('#quickUrl');
  function syncReference() {
    demoSelect.value = f.inspiration.value;
    $('#quickLink').hidden = demoSelect.value !== 'other';
    quickUrl.value = f.referenceURL.value;
  }
  demoSelect.onchange = () => {
    f.inspiration.value = demoSelect.value;
    syncReference();
    summary();
  };
  quickUrl.oninput = () => {
    f.referenceURL.value = quickUrl.value;
    summary();
  };
  f.inspiration.addEventListener('change', syncReference);
  f.referenceURL.addEventListener('input', syncReference);
  syncReference();
  if (routeKey() === '#enquiry') {
    const params = new URLSearchParams(location.search);
    const ref = params.get('demo');
    enquire(
      params.get('service') ?? params.get('package'),
      sites.some(([, slug]) => slug === ref) ? ref : '',
    );
  }
  let importedNote = '';
  f.notes.addEventListener('input', () => {
    shortNote.value = f.notes.value;
    importedNote = f.notes.value;
  });
  function carryMessage() {
    const note = shortNote.value.trim(),
      prior = f.notes.value;
    if (prior === importedNote) f.notes.value = note;
    else if (note && note !== importedNote && !prior.includes(note))
      f.notes.value = [prior, note].filter(Boolean).join('\n');
    importedNote = note;
  }
  $('#details').onclick = () => enquire();
  $('#copyEmail').onclick = async function () {
    try {
      await navigator.clipboard.writeText('dylsonator.b@gmail.com');
      this.textContent = 'Copied';
    } catch {
      const r = document.createRange();
      r.selectNodeContents($('.address a'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      this.textContent = 'Selected';
    }
    setTimeout(() => (this.textContent = 'Copy'), 2200);
  };
  if (routeKey() === '#hello')
    document.fonts.ready.then(() =>
      requestAnimationFrame(() =>
        scrollTo({
          top: $('#hello').getBoundingClientRect().top + scrollY - 90,
          behavior: 'instant',
        }),
      ),
    );
  const pickedDemo = sites.findIndex(
    (x) => routeKey() === '#demo-' + x[1] || routeKey() === '#idea-' + x[1],
  );
  if (pickedDemo >= 0) {
    select(pickedDemo);
    choose(pickedDemo);
    if (routeKey().startsWith('#idea-')) enquire('', sites[pickedDemo][1]);
    else {
      const place = () =>
        scrollTo(
          0,
          document.querySelector('#work .bar').getBoundingClientRect().top + scrollY - 83,
        );
      document.fonts.ready.then(() => requestAnimationFrame(place));
    }
  }

  const browseLink = $('#work .bar a');
  browseLink.outerHTML =
    '<button id="browse" aria-expanded="false" aria-controls="demoIndex">View all 10 →</button>';
  $('#work').insertAdjacentHTML(
    'beforeend',
    `<div hidden id="demoIndex">${sites.map(([name, key, img], i) => `<div><a href="${link(i)}"><img loading="lazy" alt="" src="${img}"><small>${descriptions[i][0]}</small><strong>${name} →</strong><p>${descriptions[i][1]}</p></a><button data-idea="${i}" aria-label="Use ${name} as inspiration">Use as inspiration</button></div>`).join('')}</div>`,
  );
  $('#demoIndex').insertAdjacentHTML(
    'beforebegin',
    `<label id="sectorPick">Find a demo <select id="sector"><option value="">All industries</option>${sites.map(([name, k], i) => '<option value="' + i + '">' + descriptions[i][0] + ' · ' + name + '</option>').join('')}</select></label>`,
  );
  function narrow(id) {
    $('#sector').value = id;
    $('#demoIndex').classList.toggle('narrowed', id !== '');
    document
      .querySelectorAll('#demoIndex>div')
      .forEach((node, i) => (node.hidden = id !== '' && String(i) !== id));
    if (id !== '') choose(+id);
  }
  $('#sector').onchange = (e) => {
    narrow(e.target.value);
    remember();
  };
  function browse(on) {
    $('#demoIndex').hidden = !on;
    $('#work').classList.toggle('browse', on);
    $('#browse').setAttribute('aria-expanded', String(on));
    $('#browse').textContent = on ? 'Featured demos' : 'View all 10 →';
    $('#features').hidden = on;
  }
  $('#browse').onclick = () => {
    if ($('#demoIndex').hidden) narrow('');
    browse($('#demoIndex').hidden);
    remember();
  };
  $('#demoIndex').onclick = (e) => {
    const b = e.target.closest('[data-idea]');
    if (b) enquire('', sites[+b.dataset.idea][1]);
  };
  if (routeKey().startsWith('#demo-') && pickedDemo >= 0) {
    browse(true);
    narrow(String(pickedDemo));
  }
  const oldGo = go,
    oldEnquire = enquire,
    oldProjects = openProjects;
  function snapshot() {
    const page = !bio.hidden
      ? 'web-about'
      : !pricing.hidden
        ? 'pricing'
        : !eq.hidden
          ? 'enquiry'
          : !work.hidden
            ? $('#caseBack')
              ? 'case'
              : 'web-projects'
            : 'web';
    return {
      page,
      industry: $('#sector').value,
      browsing: !$('#demoIndex').hidden,
      y: scrollY,
      hero: current,
      pick: picked,
      inside,
      tab,
      project,
      chapter,
      view,
      split: $('.surface input')?.value,
      folds: [...pricing.querySelectorAll('.plan button')].map((b) => b.ariaExpanded === 'true'),
      planning: !finder.hidden,
      step,
    };
  }
  remember = () => history.replaceState({ ...snapshot(), fromGrid: history.state?.fromGrid }, '');
  function paintPage(s, restore) {
    menuState(false);
    work.hidden = true;
    pricing.hidden = true;
    eq.hidden = true;
    $('main').hidden = true;
    closeBio();
    if (s.page === 'web-about') {
      openBio();
    } else if (s.page === 'pricing') {
      oldGo(s.tab || 0, s.match ?? -1);
      s.folds?.forEach((open, j) => {
        if (open) pricing.querySelectorAll('.plan button')[j]?.click();
      });
      if (s.planning) {
        step = s.step;
        render();
      }
    } else if (s.page === 'enquiry') oldEnquire(...(s.args || []));
    else if (s.page === 'case' || s.page === 'web-projects') {
      oldProjects(s.page === 'case' ? s.project : -1);
      if (s.page === 'case' && restore) {
        view = s.view || 'Desktop';
        screenStory(s.chapter || 0);
        const slider = $('.surface input');
        if (slider && s.split) {
          slider.value = s.split;
          slider.oninput();
        }
      }
    } else {
      $('main').hidden = false;
      if (s.browsing != null) {
        browse(s.browsing);
        narrow(s.industry ?? '');
      }
      if (s.hero != null && current !== s.hero) select(s.hero);
      if (s.pick != null && (picked !== s.pick || inside !== s.inside)) choose(s.pick, s.inside);
      const el = s.anchor === 'work' ? $('#work .bar') : s.anchor ? $('#' + s.anchor) : null;
      scrollTo({
        top: el ? el.getBoundingClientRect().top + scrollY - 90 : 0,
        behavior: 'instant',
      });
      const focus = el || $('main h1');
      focus.tabIndex = -1;
      if (!starting) focus.focus({ preventScroll: true });
    }
    if (restore) scrollTo({ top: s.y || 0, behavior: 'instant' });
    lastActive = null;
    syncNav();
  }
  function travel(s, restore = false) {
    const source =
      s.page === 'case' && !work.hidden
        ? work.querySelector('[data-case="' + s.project + '"] img')
        : s.page === 'web-projects' && !work.hidden
          ? work.querySelector('.surface img')
          : null;
    const from = project;
    if (!restore) {
      remember();
      pushRoute(
        { ...s, fromGrid: s.page === 'case' && !!source, args: undefined },
        '',
        '#' +
          (s.page === 'pricing' && s.tab === 2
            ? 'web-maintenance'
            : s.page === 'case'
              ? 'web-project-' + s.project
              : s.anchor
                ? 'web-' + s.anchor
                : s.page),
      );
    }
    flow(
      () => paintPage(s, restore),
      source,
      () =>
        s.page === 'case'
          ? work.querySelector('.surface img')
          : work.querySelector('[data-case="' + from + '"] img'),
    );
  }
  go = (tab, match = -1) => travel({ page: 'pricing', tab, match });
  enquire = (...args) => {
    carryMessage();
    travel({ page: 'enquiry', args });
  };
  openProjects = (id = -1) => travel({ page: id < 0 ? 'web-projects' : 'case', project: id });
  if (/^#web-project-[01]$/.test(routeKey())) oldProjects(Number(routeKey().at(-1)));
  if (/^#web-(work|hello|journey)$/.test(routeKey()))
    paintPage({ page: 'web', anchor: routeKey().slice(5), browsing: routeKey() === '#web-work' });
  if (routeKey() === '#web-work') {
    const selected = sites.findIndex(([, slug]) => '#' + slug === location.hash);
    if (selected >= 0) narrow(String(selected));
  }
  if (routeKey() === '#web-about') paintPage({ page: 'web-about' });
  if (history.state?.page) {
    const saved = history.state;
    paintPage(saved, true);
    document.fonts.ready.then(() => scrollTo(0, saved.y || 0));
  } else remember();
  addEventListener('popstate', (e) => {
    if (e.state?.page) travel(e.state, true);
  });
  addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href');
      if (href?.startsWith('/demos/')) {
        remember();
        // Keep a draft in this page's memory while customers browse a whole site.
        const id = sites.findIndex((_, i) => link(i) === href);
        const editing =
          shortNote.value.trim() ||
          demoSelect.value ||
          f.importedText.value ||
          f.build.value ||
          f.support.value ||
          checks.some((c) => c.checked) ||
          [f.client, f.email, f.company, f.site].some((t) => t.value.trim());
        if (id >= 0 && editing) {
          e.preventDefault();
          e.stopImmediatePropagation();
          tryDemo(id, true);
        }
        return;
      }
      if (href === '#about' || href === '#web-about') {
        e.preventDefault();
        e.stopImmediatePropagation();
        travel({ page: 'web-about' });
        return;
      }
      if (!['#top', '#work', '#about', '#hello', '#journey', base + '/demos'].includes(href))
        return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const anchor =
        href === '#top'
          ? null
          : href === '#about'
            ? 'about'
            : href === '#journey'
              ? 'journey'
              : href === '#hello'
                ? 'hello'
                : 'work';
      const all = anchor === 'work' && !!a.closest('nav,footer');
      if (!$('main').hidden) {
        remember();
        if (anchor === 'work') {
          narrow('');
          browse(all);
        }
        pushRoute({ ...snapshot(), anchor }, '', '#web' + (anchor ? '-' + anchor : ''));
        menuState(false);
        const el = anchor === 'work' ? $('#work .bar') : anchor ? $('#' + anchor) : $('main h1');
        el.tabIndex = -1;
        el.focus({ preventScroll: true });
        scrollTo({
          top: anchor ? el.getBoundingClientRect().top + scrollY - 90 : 0,
          behavior: quiet() ? 'instant' : 'smooth',
        });
      } else travel({ page: 'web', anchor, browsing: all, industry: '' });
    },
    true,
  );
  const previewLinks = [
    'trades/project-brief',
    'hospitality/tables',
    'retail/objects/dune-vessel',
    'photography/collections',
    'studio/appointments',
    'consultancy/consultation',
    'garage/plan',
    'garden/plan',
    'pizza/plan',
    'cabin/plan',
  ];
  const tasks = [
    'Plan a repair',
    'Find a table',
    'Try the basket',
    'Browse photographs',
    'Try a booking',
    'Plan a meeting',
    'Find a slot',
    'Plan a garden',
    'Build an order',
    'Check dates',
  ];
  const trial = document.createElement('dialog');
  trial.setAttribute('aria-label', 'Interactive business demo');
  trial.className = 'trial';
  trial.innerHTML =
    '<div><strong></strong><button aria-label="Close demo">Close ×</button></div><iframe title="Interactive fictional business demo"></iframe>';
  document.body.append(trial);
  const frameDemo = trial.querySelector('iframe');
  trial.querySelector('button').onclick = () => trial.close();
  trial.onclose = () => {
    frameDemo.removeAttribute('src');
    document.body.classList.remove('inDemo');
  };
  function tryDemo(i, wholeSite = false) {
    trial.dataset.selected = i;
    frameDemo.src =
      (wholeSite ? link(i) : '/demos/' + previewLinks[i] + '/index.html') + '?preview=1';
    trial.querySelector('strong').textContent = sites[i][0] + ' · Demo';
    trial.showModal();
    document.body.classList.add('inDemo');
  }
  addEventListener('message', (e) => {
    if (e.source !== frameDemo.contentWindow || !trial.open) return;
    if (e.data === 'exit-preview') trial.close();
    if (e.data === 'use-preview') {
      trial.close();
      enquire('', sites[+trial.dataset.selected][1]);
    }
  });
  $('#detail').insertAdjacentHTML('afterend', '<button id="tryDemo"></button>');
  const nameTrial = () => {
    $('#tryDemo').textContent = tasks[current];
    $('#detail').textContent = 'Open website';
  };
  nameTrial();
  addEventListener('featured', nameTrial);
  $('#tryDemo').onclick = () => tryDemo(current);
  $('#tryRoof').onclick = () => tryDemo(0);
  const lead = 4;
  $('#features').innerHTML =
    `<p class="featureIntro">Try the booking forms, menus and baskets. These are fictional businesses, so you can explore without placing a real order.</p>
<article class="salon featurePiece"><a href="${link(lead)}" aria-label="Open the Mallow Room demo"><img loading="lazy" src="${sites[lead][2]}" alt="Mallow Room salon homepage"></a>
<div><h3>Mallow Room</h3><p>Change your stylist and the old appointment time clears. I built the form that way so you can’t accidentally choose a time when your new stylist is unavailable.</p>
<button class="btn" data-test="4">Try a booking</button><button class="inkLink" data-idea="4">Use as inspiration</button></div></article>
<div class="webPair">${[1, 2].map((i) => `<article class="featurePiece"><a href="${link(i)}"><img loading="lazy" src="${sites[i][2]}" alt=""><h3>${sites[i][0]}</h3></a><p>${i === 1 ? 'A bakery menu you can narrow down by diet before looking for a table.' : 'A homeware shop where you can save a piece, compare finishes and come back to your basket.'}</p><button class="inkLink" data-test="${i}">${tasks[i]} →</button><button data-idea="${i}">Use as inspiration</button></article>`).join('')}</div><button id="seeDemos">Explore all 10 demos →</button>`;
  $('#seeDemos').insertAdjacentHTML(
    'beforebegin',
    `<article id="refreshShow">
<div><h3>A quicker way to book</h3><p>In my first Pit Lane demo, you had to open the booking page to see when the garage could fit you in.</p><p>I moved the next available times onto the homepage. Pick a service and the booking form opens with the job and day already selected.</p>
<a class="inkLink" href="${link(6)}">Try the garage demo →</a></div>
<div class="comparePanel">
 <div class="pitFrame">
  <picture><source media="(max-width:560px)" srcset="/portfolio/pit-before-mobile.jpg"><img loading="lazy" src="/portfolio/pit-before.jpg" alt="Original Pit Lane homepage with a single Find a slot button"></picture>
  <picture><source media="(max-width:560px)" srcset="${mobileArt[6]}"><img loading="lazy" src="${sites[6][2]}" alt="Updated Pit Lane homepage with separate services and times"></picture>
 </div>
</div></article>`,
  );
  mountComparison(
    $('#refreshShow .comparePanel'),
    'Pit Lane',
    matchMedia('(max-width:560px)').matches ? 0 : 50,
  );
  $('#features').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'seeDemos') {
      narrow('');
      browse(true);
      remember();
      $('#work .bar').scrollIntoView({ block: 'start' });
      $('#sector').focus({ preventScroll: true });
    } else if (b.dataset.idea) enquire('', sites[+b.dataset.idea][1]);
    else if (b.dataset.test) tryDemo(+b.dataset.test);
  };
  $('#planStart').onclick = () => {
    carryMessage();
    travel({ page: 'pricing', tab: 0, planning: true, step: 0 });
  };
  $('#enquiry')
    .querySelector('aside')
    .insertAdjacentHTML(
      'beforeend',
      '<p class="signoff">Once you send it, I’ll read your brief, ask about any gaps and confirm the scope and price with you in writing.<br>— Dylan</p>',
    );
}
if (!web) {
  $('main').insertAdjacentHTML(
    'beforeend',
    `<section id="reach"><div><h2 tabindex="-1">Get in touch</h2><p>I’m based in Cheltenham and interested in games programming roles. If you’d like to talk about a position or ask how I built something, email me.</p></div><div class="actions"><a class="btn" href="mailto:dylanfliski@gmail.com">dylanfliski@gmail.com →</a><button id="copyGame">Copy email</button>${githubAnchor()}<output aria-live="polite"></output></div></section>`,
  );
  document.querySelectorAll('a').forEach((a) => {
    if (a.href === base + '/contact') a.href = '#reach';
    if (a.href.endsWith('_CV.pdf')) a.download = 'Dylan_Fliski_Games_Programmer_CV.pdf';
  });
  $('#copyGame').onclick = async () => {
    try {
      await navigator.clipboard.writeText('dylanfliski@gmail.com');
      $('#reach output').textContent = 'Copied';
    } catch {
      const r = document.createRange();
      r.selectNodeContents($('#reach a'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      $('#reach output').textContent = 'Email selected. Copy it from here.';
    }
  };
  const data = gameProjects;
  const fullBoids = '/videos/boids-remaster-2026.mp4';
  const features = $('#features');
  features.innerHTML = `
<article class="featurePiece combat">${stills('Twisted Guardians')}<div><h3><a href="#twisted-guardians">Twisted<br>Guardians</a></h3>
<p>As the enemy and boss AI programmer, I had to make attacks feel fair. Look for the warning on the ground. That’s the player’s chance to move before the hit check.</p><a href="#twisted-guardians" class="inkLink">Explore the combat AI →</a></div></article>
<article class="featurePiece foliage">${stills('EasyFoliage')}<div><h3><a href="#easyfoliage">EasyFoliage</a></h3><p>I built and published EasyFoliage on the Unity Asset Store. Designers can draw a boundary, preview the planting and use a seed to reproduce the same layout.</p><a href="#easyfoliage" class="inkLink">See how placement works →</a></div></article>
<a class="fullArchive" href="#archive">Browse all 11 projects →</a>`;
  gallery($('.combat figure'), [
    ['/images/gallery/twisted-guardians/attack-telegraph.jpg', 'The attack warning'],
    ['/images/gallery/twisted-guardians/enemy-approach.jpg', 'Enemy approach'],
    ['/images/gallery/twisted-guardians/combat-response.jpg', 'Facing the boss'],
  ]);
  gallery($('.foliage figure'), [
    ['/images/gallery/foliage-boundaries.jpg', '01 / Draw the boundary'],
    ['/images/gallery/foliage-preview.jpg', '02 / Preview the foliage'],
    ['/images/gallery/foliage-generated.jpg', '03 / Generate the layout'],
  ]);
  const pointsOfInterest = [
    [
      53,
      54,
      'Shelter',
      'The same shelter anchors each return. Once you know its layout, a change can be very small and still feel wrong.',
    ],
    [
      47,
      44,
      'Approach',
      'The enemy can chase the player, but needs to respect its home area. The leash determines when it has to turn back.',
    ],
    [
      54,
      46,
      'Grid cells',
      'Each cell limits the area a bird has to search. The red grid shows how I divided up the space.',
    ],
    [
      15,
      79,
      'Population',
      'I logged the population across simulation runs so I could compare how the ecosystem developed.',
    ],
    [
      59,
      49,
      'Placement preview',
      'The outlined area sets the planting boundary. A repeatable seed lets me preview the placement before committing it.',
    ],
    [
      18,
      23,
      'Depot',
      'The route starts at the depot. On board, the focus shifts to the passengers and their answers.',
    ],
    [
      47,
      51,
      'Tactical board',
      'The project paired a turn-based board with hand tracking and a second display. The contribution video isolates my programming work.',
    ],
    [
      48,
      51,
      'Two viewpoints',
      'The split view shows both players in the same fight. My contribution was the Niagara visual effects.',
    ],
    [
      15,
      52,
      'Route controls',
      'The original application lets you calculate a path and move through it. The interactive graph below uses illustrative weights.',
    ],
    [
      35,
      34,
      'Menu choices',
      'Host and Join are separate choices on the in-world computer. Try expanding the shot to see the complete scene.',
    ],
    [
      12,
      43,
      'Body parts',
      'These selectors let you change a single mesh. The image is from the original Blueprint build.',
    ],
  ];
  function decorate(i, g) {
    const shell = $('.mediaShell'),
      walk = $('#walk');
    if (!shell) return;
    shell
      .querySelector('figure')
      .insertAdjacentHTML('beforeend', '<i class="detailMark" hidden></i>');
    shell.insertAdjacentHTML(
      'beforeend',
      '<button id="point" aria-expanded="false" aria-controls="explanation" aria-label="Show screenshot detail">+</button>',
    );
    shell.insertAdjacentHTML('beforeend', '<div id="explanation" hidden></div>');
    const b = $('#point'),
      note = $('#explanation');
    b.onclick = () => {
      note.hidden = !note.hidden;
      b.setAttribute('aria-expanded', String(!note.hidden));
      $('.detailMark').hidden = note.hidden;
      b.textContent = note.hidden ? b.dataset.label : 'Hide explanation −';
    };
    const detail = document.createElement('details');
    detail.className = 'techBreak';
    detail.innerHTML = '<summary>Technical breakdown</summary>';
    detail.open = innerWidth > 740;
    walk.append(detail);
    detail.append($('.reader'));
    if (i === 1 || i === 3 || i === 5 || i === 8 || i === 10) book.classList.add('reverseCase');
    else book.classList.remove('reverseCase');
    const palettes = [
      '#534334',
      '#35583e',
      '#134668',
      '#155d62',
      '#475936',
      '#624236',
      '#284753',
      '#632650',
      '#304574',
      '#16373a',
      '#4c3a64',
    ];
    book.style.setProperty('--tint', palettes[i]);
    if (i === 4 || i === 3 || i === 6) {
      const photos = g.sections.filter((s) => s.image);
      const strip = document.createElement('div');
      strip.className = 'imageStrip';
      strip.innerHTML = photos
        .slice(0, 3)
        .map(
          (s, n) =>
            '<button><img loading="lazy" src="' +
            s.image +
            '" alt=""><span>' +
            (i === 4 ? ['Boundary', 'Preview', 'Generated scene'][n] : s.heading) +
            '</span></button>',
        )
        .join('');
      strip.querySelectorAll('button').forEach(
        (b, n) =>
          (b.onclick = () => {
            detail.open = true;
            book.restoreSection(g.sections.indexOf(photos[n]));
            $('.seeShot').click();
          }),
      );
      detail.before(strip);
    }
  }
  function setMark(i, n) {
    const b = $('#point');
    if (!b) return;
    const active = i === 2 ? 4 : i === 4 ? 1 : 0;
    const info =
      i === 1 && n === 2
        ? [
            50,
            63,
            'Attack warning',
            'The coloured area marks the incoming attack. The wind-up gives the player time to leave it.',
          ]
        : i === 0 && n === 2
          ? [
              53,
              76,
              'Ticket',
              'The ticket records a run of correct decisions. A wrong call resets all eight spaces.',
            ]
          : n === active
            ? pointsOfInterest[i]
            : null;
    $('.detailMark').hidden = true;
    b.hidden = !info;
    $('#explanation').hidden = true;
    b.setAttribute('aria-expanded', 'false');
    b.textContent = '+';
    if (!info) return;
    const [x, y, label, note] = info;
    const pin = $('.detailMark');
    pin.style.left = x + '%';
    pin.style.top = y + '%';
    b.dataset.label = label + ' · Show detail +';
    b.textContent = b.dataset.label;
    b.removeAttribute('aria-label');
    $('#explanation').innerHTML = '<strong>' + label + '</strong> ' + note;
  }

  const book = document.createElement('div');
  book.id = 'casebook';
  book.hidden = true;
  $('main').after(book);
  let index = 0,
    slide = 0;
  function swapScene(change, source) {
    if (!quiet() && document.startViewTransition) {
      if (source) source.style.viewTransitionName = 'project-preview';
      let target;
      const tx = document.startViewTransition(() => {
        if (source) source.style.viewTransitionName = '';
        change();
        target = book.querySelector('.scene');
        if (source && target) target.style.viewTransitionName = 'project-preview';
      });
      tx.finished.finally(() => {
        if (target) target.style.viewTransitionName = '';
      });
    } else change();
  }
  const previous = () => data[(index + data.length - 1) % data.length],
    following = () => data[(index + 1) % data.length];
  function openBook() {
    menuState(false);
    $('main').hidden = true;
    book.hidden = false;
    scrollTo(0, 0);
    syncNav();
  }
  const short = [
    'The Last Service',
    'Twisted Guardians',
    '3D Boids',
    'Fish Evolution',
    'EasyFoliage',
    'Horror Bus',
    'Sightline Command',
    'Bound in Time',
    'StarMap Navigation',
    'Multiplayer Menu',
    'Character Creator',
  ];
  const titles = [
    'The Last Service',
    'Twisted Guardians',
    '3D Boids',
    'Fish Evolution',
    'EasyFoliage',
    'Horror Bus',
    'Sightline Command',
    'Bound in Time',
    'StarMap Navigation',
    'Multiplayer Menu',
    'Character Creator',
  ];
  const intros = [
    'I wanted the bus shelter to feel familiar enough that a small change could make you doubt your memory. I built a repeating night-time route with 41 possible anomalies and an eight-stamp escape challenge.',
    'I built shared behaviours for enemies and bosses. The challenge was making an attack readable before it landed, while giving the team control over how each enemy fought.',
    'I went back to my university flocking simulation to see how far I could push it. I replaced the full-flock neighbour search with a 3D grid and rebuilt the controls so I could inspect the flock while it moved.',
    'For my final-year research project I built an ecosystem where fish inherit traits and make decisions about food and survival. I recorded simulation data so I could compare what happened across runs.',
    'I published EasyFoliage on the Unity Asset Store so other developers could generate foliage inside hand-drawn boundaries. A repeatable seed lets a designer preview a layout and reproduce it later.',
    'I prototyped a passenger inspection system for a horror game. Players question passengers and compare details to decide whether anything looks wrong. Development is on hold.',
    'Our university team brought hand tracking and a second display into a turn-based strategy game. We were invited to showcase it at Game-X. The contribution video shows my programming work.',
    'Our team built a co-op shooter where a samurai and a cyborg defend against waves of enemies. I worked on the visual effects in Niagara. My demonstration separates that work from the wider game.',
    'I used Dijkstra’s algorithm to find the cheapest path between stars. Try changing the destination below to see when taking an extra hop pays off.',
    'I built the menu into the game world. Instead of a full-screen overlay, the player sees a command prompt on a monitor and chooses what to do next.',
    'I’m turning my original Blueprint character creator into a reusable C++ component. The new catalogue generates mesh and preview entries. Connecting it to the redesigned interface is still in progress.',
  ];
  const topics = [
    'Designing the loop',
    'Building a readable attack',
    'Rebuilding the flock',
    'Inside the ecosystem',
    'From boundary to placement',
    'Inspecting passengers',
    'Playing across two screens',
    'Co-op and visual effects',
    'Finding a route',
    'From menu to multiplayer',
    'From Blueprints to C++',
  ];
  const focus = [
    'Environmental storytelling',
    'Enemy and boss AI',
    'Spatial partitioning',
    'Autonomous agents',
    'Procedural placement',
    'Inspection interface',
    'Hand-tracking input',
    'Niagara effects',
    'Dijkstra’s algorithm',
    'Blueprint networking',
    'Modular customisation',
  ];
  const filters = {
    All: data.map((_, i) => i),
    'Unreal Engine': [0, 1, 2, 9, 10],
    Unity: [3, 4, 6],
    'AI & simulation': [1, 2, 3, 8],
    'Tools & UI': [4, 5, 9, 10],
    'Team projects': [1, 6, 7],
  };
  filters['On GitHub'] = data.flatMap((game, i) => (sourceRepos[game.slug] ? [i] : []));
  let group = Object.hasOwn(filters, history.state?.group) ? history.state.group : 'All',
    returnCard = null;
  const thumbs = Object.fromEntries(
    data.filter((g) => g.hero).map((g) => [g.slug, '/portfolio/project-' + g.slug + '.webp']),
  );
  function archive() {
    openBook();
    book.restoreSection = null;
    book.onkeydown = null;
    delete book.dataset.project;
    book.style.removeProperty('--tone');
    book.style.removeProperty('--tint');
    book.innerHTML = `<section class="catalogue"><button id="backHome">← Portfolio home</button><div class="collectionTitle"><h1 tabindex="-1">All projects</h1><output aria-live="polite"></output></div><div class="filterBar" role="group" aria-label="Filter projects">${Object.keys(
      filters,
    )
      .map((k) => '<button>' + k + '</button>')
      .join('')}</div><div class="casegrid"></div></section>`;
    function filter(k) {
      group = k;
      const ids = filters[k];
      history.replaceState({ ...history.state, group: k }, '');
      book
        .querySelectorAll('.filterBar button')
        .forEach((b) => b.setAttribute('aria-pressed', b.textContent === group));
      $('.collectionTitle output').textContent =
        ids.length + (ids.length === 1 ? ' project' : ' projects');
      $('.casegrid').innerHTML = ids
        .map((i, j) => {
          const g = data[i];
          const source = group === 'On GitHub' ? githubAnchor(g.slug) : '';
          return `<article style="--delay:${Math.min(j, 4) * 45}ms"><a href="#${g.slug}" data-id="${i}">${g.hero ? (i === 9 ? '<span class="menuCrop">' : '') + '<img alt="" width="740" height="400" loading="' + (j < 3 ? 'eager' : 'lazy') + '" src="' + (thumbs[g.slug] || g.hero) + '">' + (i === 9 ? '</span>' : '') : diagram('BD')}<small>${g.tech[0]} · ${focus[i]}</small><strong>${short[i]} <b>→</b></strong><span>${g.role}</span></a>${source}</article>`;
        })
        .join('');
    }
    book
      .querySelectorAll('.filterBar button')
      .forEach((b) => (b.onclick = () => filter(b.textContent)));
    filter(group);
    $('#backHome').onclick = () => route('games');
    if (returnCard && book.querySelector('[data-id="' + returnCard.id + '"]')) {
      const c = book.querySelector('[data-id="' + returnCard.id + '"]');
      scrollTo(0, returnCard.y);
      c.focus({ preventScroll: true });
      c.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      returnCard = null;
      return;
    }
    if (!starting) book.querySelector('h1').focus({ preventScroll: true });
  }
  const points = { A: [48, 135], B: [170, 46], C: [197, 226], D: [330, 100], E: [450, 166] };
  const roads = [
    ['A', 'B', 2],
    ['A', 'C', 5],
    ['B', 'C', 2],
    ['B', 'D', 3],
    ['C', 'D', 4],
    ['C', 'E', 5],
    ['D', 'E', 2],
  ];
  function diagram(route) {
    let svg = '<svg class="stars" viewBox="0 0 500 270" aria-hidden="true">';
    for (const [a, b, c] of roads) {
      const [x, y] = points[a],
        [u, v] = points[b],
        active = route.includes(a + b) || route.includes(b + a);
      svg +=
        '<path d="M' +
        x +
        ' ' +
        y +
        'L' +
        u +
        ' ' +
        v +
        '" stroke="' +
        (active ? '#ff6478' : '#586272') +
        '" stroke-width="' +
        (active ? 4 : 1.5) +
        '"/><text x="' +
        (x + u) / 2 +
        '" y="' +
        ((y + v) / 2 + 6) +
        '">' +
        c +
        '</text>';
    }
    for (const [k, [x, y]] of Object.entries(points))
      svg +=
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="19" fill="' +
        (route.includes(k) ? '#aa1837' : '#19253c') +
        '" stroke="#c9d3e5"/><text x="' +
        x +
        '" y="' +
        (y + 6) +
        '">' +
        k +
        '</text>';
    return svg + '</svg>';
  }
  function sample() {
    const host = $('#graph');
    function solve(end) {
      let cost = { A: 0 },
        prev = {},
        remaining = new Set(Object.keys(points));
      while (remaining.size) {
        const k = [...remaining].sort((a, b) => (cost[a] ?? Infinity) - (cost[b] ?? Infinity))[0];
        remaining.delete(k);
        for (const [a, b, n] of roads) {
          const other = a === k ? b : b === k ? a : null;
          if (other && cost[k] + n < (cost[other] ?? Infinity)) {
            cost[other] = cost[k] + n;
            prev[other] = k;
          }
        }
      }
      let route = end;
      while (prev[route[0]]) route = prev[route[0]] + route;
      host.querySelector('figure').innerHTML = diagram(route);
      host.querySelector('output').textContent =
        route.split('').join(' → ') + ' · cost ' + cost[end];
      host
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', b.textContent === end));
    }
    host.querySelectorAll('button').forEach((b) => (b.onclick = () => solve(b.textContent)));
    solve('E');
  }
  function detail(i) {
    index = i;
    slide = 0;
    const g = data[i],
      youtube = (g.videos || []).map((v) => ({
        label: i === 10 ? 'Original Blueprint demo' : v.label,
        url: 'https://www.youtube.com/watch?v=' + v.id,
      }));
    const links = [...(g.links || []), ...(i === 2 ? [] : youtube)];
    if (i === 6 || i === 7) links.unshift(links.pop());
    const external = (l) =>
      '<a target="_blank" rel="noopener noreferrer" href="' + l.url + '">' + l.label + ' →</a>';
    const shots = g.sections.map((s, j) => (s.image ? j : -1)).filter((j) => j >= 0);
    openBook();
    book.style.setProperty('--tone', '#ff6379');
    book.style.setProperty('--tint', '#91263b33');
    book.innerHTML = `<div class="crumb"><button id="allGames">← All projects</button><button id="nextGame">Next · ${short[(i + 1) % data.length]} →</button></div>
 <div class="projectHead"><div class="pitch"><small>${g.category}</small><h1 tabindex="-1">${titles[i]}</h1><div class="roleLine">${g.role}</div><p>${intros[i]}</p><div class="techLine">${g.tech.slice(0, 3).join(' · ')}</div>
 <div class="actions"><button class="btn" id="jump">How it works ↓</button>${links[0] ? external(links[0]) : ''}${i === 2 ? '<button id="playFilm">Watch gameplay ↓</button>' : ''}${githubAnchor(g.slug)}</div></div>
 ${shots.length ? `<div class="mediaShell"><figure><button class="fullShot" aria-label="Expand screenshot"><img class="scene" alt=""><span>Expand</span></button></figure><div class="shotbar">${shots.length > 1 ? '<button aria-label="Previous screenshot">←</button>' : ''}<span aria-live="polite"></span>${shots.length > 1 ? '<button aria-label="Next screenshot">→</button>' : ''}</div></div>` : ''}
 </div>
 <section id="walk" style="scroll-margin-top:92px"><h2 tabindex="-1">${topics[i]}</h2>
 <div class="reader"><div class="indexList">${g.sections.map((s, j) => '<button><span>0' + (j + 1) + '</span>' + s.heading + '</button>').join('')}</div>
 <article><div aria-live="polite"><h3></h3><p></p></div><button class="seeShot">View screenshot →</button><div class="casecontrols"><button aria-label="Previous section">←</button><span></span><button aria-label="Next section">→</button></div></article></div>
 ${g.slug === '3d-boids' ? '<section id="recordings"><small>3D Boids · Gameplay</small><h2>From assignment to remaster</h2><p>Watch how the flock turns, spreads out and regroups around obstacles. Compare that movement with the original university demo.</p><div class="films"><div><h3>2026 remaster</h3><video id="remaster" controls muted playsinline preload="none" aria-label="Full 2026 Boids remaster gameplay" poster="' + g.sections[2].image + '"></video></div><div><h3>Original university build</h3><a class="original" href="https://www.youtube.com/watch?v=hzgmNK61kY0" target="_blank" rel="noopener noreferrer"><img alt="" src="' + g.sections[0].image + '"><span>▶ Watch original on YouTube →</span></a></div></div></section>' : ''}
 <div class="actions">${links.slice(1).map(external).join('')}</div></section>
 ${i === 8 ? `<div id="graph" style="max-width:590px;margin:24px auto"><small>Interactive example · illustrative data</small><figure></figure><div>Route from A to ${['B', 'C', 'D', 'E'].map((x) => '<button>' + x + '</button>').join('')}</div><output aria-live="polite"></output></div>` : ''}<div class="casefoot"><button id="prevCase">← ${short[(i + data.length - 1) % data.length]}</button><button id="nextCase">${short[(i + 1) % data.length]} →</button></div>
 <dialog aria-label="Project screenshot"><img alt=""><p></p><div class="casecontrols"><button aria-label="Previous image">←</button><span></span><button aria-label="Next image">→</button><button class="dismiss">Close</button></div></dialog>`;
    book.dataset.project = i;
    const walk = $('#walk');
    decorate(i, g);
    if (i === 0) {
      walk.insertAdjacentHTML(
        'beforebegin',
        `<section class="system"><div><h2>Eight calls in a row</h2><p>Board if the shelter looks right. Take the exit passage if something has changed. Try a correct call, then a mistake to see why the last few stops feel risky.</p><button id="stamp">Correct call</button><button id="resetStamp">Mistake</button></div><div><div class="ticket">THE LAST SERVICE &nbsp; / &nbsp; NIGHT ROUTE<div class="stamps" aria-hidden="true"></div></div><output aria-live="polite"></output></div></section>`,
      );
      let count = 0;
      function stamp(n) {
        count = n;
        $('.stamps').innerHTML = Array.from(
          { length: 8 },
          (_, j) => '<b class="' + (j < n ? 'hit' : '') + '">' + (j < n ? '×' : j + 1) + '</b>',
        ).join('');
        $('.system output').textContent =
          n === 8
            ? '8 of 8 · Journey complete.'
            : n +
              ' of 8 stamps' +
              (n ? ' · One mistake resets the whole ticket.' : ' · Start with an empty ticket.');
        $('#stamp').textContent = n === 8 ? 'New journey' : 'Correct call';
        $('#resetStamp').disabled = n === 8;
      }
      $('#stamp').onclick = () => stamp((count + 1) % 9);
      $('#resetStamp').onclick = () => stamp(0);
      stamp(0);
    }
    if (i === 1) {
      walk.insertAdjacentHTML(
        'beforebegin',
        `<section class="system"><div><h2>Reading an attack</h2><p>I linked the warning a player sees to the moment an enemy can deal damage. Step through the sequence to see how the two fit together.</p></div><div><div class="phases"><button>Wind-up</button><button>Hit check</button><button>Recovery</button></div><output aria-live="polite"></output></div></section>`,
      );
      const phases = [...book.querySelectorAll('.phases button')];
      phases.forEach(
        (b, j) =>
          (b.onclick = () => {
            phases.forEach((t) => t.setAttribute('aria-pressed', String(t === b)));
            $('.system output').textContent = [
              'The telegraph gives the player time to react. Changing the wind-up changes the length of that warning.',
              'The hit check needs to line up with the visible strike. An early check makes a dodge feel unfair.',
              'The enemy finishes the move. Recovery controls how quickly it can act again, while cooldown limits when that attack can repeat.',
            ][j];
          }),
      );
      phases[0].click();
    }
    if (i === 2) walk.before($('#recordings'));

    if (i === 8) {
      walk.querySelector('h2').after($('#graph'));
      sample();
    }
    const dialog = book.querySelector('dialog'),
      tabs = [...book.querySelectorAll('.indexList button')],
      article = $('.reader article');
    let photo = shots[0];
    function showImage(n) {
      const s = g.sections[n];
      if (s.image) {
        photo = n;
        const src = s.image,
          pos = shots.indexOf(n) + 1;
        for (const img of [$('.scene'), dialog.querySelector('img')]) {
          img.src = src;
          img.alt = s.caption || s.heading;
          if (!quiet()) img.animate([{ opacity: 0.45 }, { opacity: 1 }], { duration: 280 });
        }
        $('.shotbar span').textContent =
          (shots.length > 1 ? pos + ' / ' + shots.length + '　' : '') + s.heading;
        dialog.querySelector('p').textContent = s.caption || s.heading;
        dialog.querySelector('span').textContent = pos + ' / ' + shots.length;
        setMark(i, n);
      }
    }
    function display(n, selectImage = true) {
      slide = (n + tabs.length) % tabs.length;
      const s = g.sections[slide];
      tabs.forEach((b, j) => b.setAttribute('aria-pressed', j === slide));
      const rail = $('.indexList');
      if (rail.scrollWidth > rail.clientWidth)
        rail.scrollLeft +=
          tabs[slide].getBoundingClientRect().left - rail.getBoundingClientRect().left - 6;
      article.querySelector('h3').textContent = s.heading;
      article.querySelector('p').textContent = s.text;
      article.querySelector('span').textContent = slide + 1 + ' / ' + tabs.length;
      $('.seeShot').hidden = !s.image;
      if (selectImage && s.image && photo !== slide) showImage(slide);
      if (!quiet())
        article.firstChild.animate(
          [
            { opacity: 0.4, transform: 'translateY(4px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 230 },
        );
    }
    book.restoreSection = display;
    function move(dir) {
      const n = shots[(shots.indexOf(photo) + dir + shots.length) % shots.length];
      showImage(n);
      display(n);
    }
    tabs.forEach(
      (t, j) =>
        (t.onclick = () => {
          display(j);
          if (innerWidth <= 800)
            article.scrollIntoView({ block: 'nearest', behavior: quiet() ? 'instant' : 'smooth' });
        }),
    );
    if (shots.length) {
      const first = shots.findIndex((j) => (i === 2 ? j === 4 : g.sections[j].image === g.hero));
      if (first > 0) shots.push(...shots.splice(0, first));
      showImage(shots[0]);
      $('.fullShot').onclick = () => dialog.showModal();
      $('.seeShot').onclick = () => {
        showImage(slide);
        dialog.showModal();
      };
      for (const host of [$('.shotbar'), dialog])
        host.querySelectorAll('button:not(.dismiss)').forEach((btn, j) => {
          btn.hidden = shots.length < 2;
          btn.onclick = () => move(j ? 1 : -1);
        });
      let touch;
      for (const el of [$('.fullShot'), dialog.querySelector('img')]) {
        el.ontouchstart = (e) => (touch = e.touches[0]);
        el.ontouchend = (e) => {
          if (!touch) return;
          const f = e.changedTouches[0],
            dx = f.clientX - touch.clientX;
          if (Math.abs(dx) > Math.max(50, Math.abs(f.clientY - touch.clientY) * 1.4))
            move(dx < 0 ? 1 : -1);
          touch = null;
        };
      }
    }
    display(0, false);
    dialog.querySelector('.dismiss').onclick = () => dialog.close();
    article
      .querySelectorAll('.casecontrols button')
      .forEach((b, j) => (b.onclick = () => display(slide + (j ? 1 : -1))));
    book.onkeydown = (e) => {
      if (
        !['ArrowLeft', 'ArrowRight'].includes(e.key) ||
        e.target.closest('video,input,select,#graph')
      )
        return;
      const dir = e.key === 'ArrowLeft' ? -1 : 1;
      if (dialog.open || e.target.closest('.mediaShell')) move(dir);
      else if (e.target.closest('.reader')) {
        display(slide + dir);
        if (e.target.closest('.indexList')) tabs[slide].focus();
      } else return;
      e.preventDefault();
    };
    if ($('#remaster')) {
      const v = $('#remaster');
      v.src = fullBoids;
      $('#playFilm').onclick = () => {
        v.scrollIntoView({ block: 'center', behavior: quiet() ? 'instant' : 'smooth' });
        v.focus({ preventScroll: true });
        v.play().catch(() => {});
      };
    }
    $('#allGames').onclick = () => route('archive');
    $('#nextGame').onclick = $('#nextCase').onclick = () => route(following().slug);
    $('#prevCase').onclick = () => route(previous().slug);
    $('#jump').onclick = () => {
      const tech = walk.querySelector('.techBreak');
      if (tech) tech.open = true;
      $('#walk h2').focus({ preventScroll: true });
      $('#walk').scrollIntoView({ behavior: quiet() ? 'instant' : 'smooth' });
    };
    if (!starting) book.querySelector('h1').focus({ preventScroll: true });
    syncMovie();
  }
  function syncMovie() {
    const player = $('#remaster');
    if (player && (book.hidden || document.hidden || player.getBoundingClientRect().bottom < 0))
      player.pause();
    const vid = book.querySelector('video.scene');
    if (vid) {
      if (quiet() || document.hidden || book.hidden || vid.getBoundingClientRect().bottom < 0)
        vid.pause();
      else vid.play().catch(() => {});
    }
  }
  $('#pause').addEventListener('click', () => {
    if (paused) $('#remaster')?.pause();
    syncMovie();
  });
  document.addEventListener('visibilitychange', syncMovie);
  addEventListener('scroll', syncMovie, { passive: true });
  function renderCase() {
    const slug = routeKey().slice(1),
      i = data.findIndex((g) => g.slug === slug);
    document.title =
      (i >= 0 ? titles[i] + ' · ' : slug === 'archive' ? 'All projects · ' : '') + portfolioTitle;
    closeBio();
    if (slug === 'about') {
      book.hidden = true;
      $('main').hidden = true;
      openBio();
      syncMovie();
    } else if (slug === 'archive') archive();
    else if (i >= 0) detail(i);
    else {
      book.hidden = true;
      $('main').hidden = false;
      syncMovie();
      const anchor = ['work', 'about', 'reach'].includes(slug) ? $('#' + slug) : null;
      scrollTo(0, anchor ? anchor.getBoundingClientRect().top + scrollY - 83 : 0);
      const target = anchor?.querySelector('h2') || $('main h1');
      target.tabIndex = -1;
      if (!starting) target.focus({ preventScroll: true });
      syncNav();
    }
  }
  function route(slug, source) {
    remember();
    history.replaceState({ ...history.state, slide }, '');
    pushRoute(null, '', '#' + slug);
    swapScene(renderCase, source);
  }
  addEventListener('popstate', (e) =>
    flow(() => {
      if (Object.hasOwn(filters, e.state?.group)) group = e.state.group;
      renderCase();
      if (e.state?.slide != null && !book.hidden) book.restoreSection?.(e.state.slide);
      if (e.state?.y != null) scrollTo(0, e.state.y);
    }),
  );
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest('a');
      if (!a || e.defaultPrevented) return;
      if (a.matches('.casegrid [data-id]')) {
        if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        returnCard = { id: a.dataset.id, y: scrollY };
        route(a.hash.slice(1), a.querySelector('img'));
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (a.href === base + '/projects' || a.href.startsWith(base + '/projects/')) {
        e.preventDefault();
        route(
          a.href === base + '/projects' ? 'archive' : a.href.split('/').pop(),
          a.id === 'detail'
            ? $('.stage .shot:last-child')
            : a.closest('.story')
              ? $('.lens>*')
              : null,
        );
      } else if (a.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        e.stopPropagation();
        menuState(false);
        route(
          a.hash.slice(1),
          a.id === 'detail'
            ? $('.stage .shot:last-child')
            : a.closest('.featurePiece')?.querySelector('img'),
        );
      }
    },
    true,
  );
  renderCase();
  if (history.state?.y != null) {
    const st = history.state;
    if (!book.hidden && st.slide != null) book.restoreSection?.(st.slide);
    if (st.pick != null) choose(st.pick, st.inside);
    if (st.hero != null) select(st.hero);
    document.fonts.ready.then(() => scrollTo(0, st.y));
  }
}
let previousY = scrollY;
function quietHeader() {
  const h = $('header'),
    y = scrollY;
  if (y < 120 || (!quiet() && y < previousY - 5) || quiet() || $('nav').classList.contains('open'))
    h.classList.remove('away');
  else if (!web && y > previousY + 5 && y > 230 && !h.matches(':focus-within'))
    h.classList.add('away');
  previousY = y;
}
addEventListener('scroll', quietHeader, { passive: true });
$('header').addEventListener('focusin', () => $('header').classList.remove('away'));
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      if (isIntersecting) {
        observer.unobserve(target);
        if (!quiet())
          target.animate(
            [
              { opacity: 0.28, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 440, easing: 'cubic-bezier(.2,.7,.2,1)' },
          );
      }
  },
  { threshold: 0.1 },
);
for (const part of document.querySelectorAll('.featurePiece,#about figure')) observer.observe(part);

starting = false;
