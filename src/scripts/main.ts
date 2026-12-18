// Progressive enhancement only: without JS every project and feed item is visible.
import { formatAgo } from '../../scripts/lib/github.mjs';

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];

function pressed(group: HTMLElement[], active: HTMLElement) {
  group.forEach((b) => b.setAttribute('aria-pressed', String(b === active)));
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
const L = {
  pt: { more: 'Ver +', less: 'Ver menos', copied: 'E-mail copiado.', copyFail: 'Não foi possível copiar. Selecione o endereço acima.', locale: 'pt-BR' },
  en: { more: 'See more', less: 'See less', copied: 'E-mail copied.', copyFail: 'Could not copy. Select the address above.', locale: 'en-US' },
}[lang];

// The PT/EN switch remembers the choice, so the automatic redirect respects it next time.
function langSwitch() {
  $$<HTMLAnchorElement>('[data-set-lang]').forEach((a) =>
    a.addEventListener('click', () => {
      try { localStorage.setItem('lang', a.dataset.setLang!); } catch {}
    }),
  );
}

// Screenshots inside each project banner cross-fade on their own.
function bannerSlides() {
  if (reducedMotion()) return;
  $$<HTMLElement>('[data-slides]').forEach((banner, n) => {
    const slides = $$<HTMLImageElement>('.slide', banner);
    const dots = $$<HTMLElement>('.dots i', banner);
    let i = 0;
    let paused = false;
    banner.addEventListener('mouseenter', () => (paused = true));
    banner.addEventListener('mouseleave', () => (paused = false));
    setTimeout(() => {
      setInterval(() => {
        if (paused || document.hidden) return;
        slides[i].classList.remove('on');
        dots[i]?.classList.remove('on');
        i = (i + 1) % slides.length;
        slides[i].loading = 'eager';
        slides[i].classList.add('on');
        dots[i]?.classList.add('on');
      }, 3800);
    }, (n % 3) * 900); // stagger so the cards do not flip at the same time
  });
}

// Horizontal carousel: auto-advances right to left, arrows to move faster, pauses on hover or focus.
function carousel() {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const nav = root.querySelector<HTMLElement>('[data-carousel-nav]')!;
  const count = root.querySelector<HTMLElement>('[data-carousel-count]');
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const cards = $$<HTMLElement>('.project', track);
  const bar = root.querySelector<HTMLElement>('[data-project-filters]');
  root.classList.add('is-carousel');
  nav.hidden = false;

  const visible = () => cards.filter((c) => !c.hidden);
  const step = () => {
    const first = visible()[0];
    if (!first) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const update = () => {
    const v = visible();
    const idx = Math.min(v.length, Math.round(track.scrollLeft / step()) + 1);
    if (count) count.textContent = v.length ? `${String(idx).padStart(2, '0')} / ${String(v.length).padStart(2, '0')}` : '';
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = atEnd() && v.length > 0 && track.scrollWidth <= track.clientWidth + 4;
  };
  const go = (dir: 1 | -1) => {
    if (dir === 1 && atEnd()) track.scrollTo({ left: 0 });
    else track.scrollBy({ left: dir * step() });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });

  let hold = false;
  ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => root.addEventListener(ev, () => (hold = true), { passive: true }));
  root.addEventListener('mouseleave', () => (hold = false));
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget as Node)) hold = false; });
  if (!reducedMotion()) {
    setInterval(() => {
      if (hold || document.hidden) return;
      const r = track.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return; // only while on screen
      go(1);
    }, 5500);
  }

  if (bar) {
    const buttons = $$<HTMLButtonElement>('button', bar);
    bar.hidden = false;
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        const tag = b.dataset.tag ?? '';
        pressed(buttons, b);
        cards.forEach((c) => (c.hidden = !!tag && !(c.dataset.tags ?? '').split('|').includes(tag)));
        track.scrollTo({ left: 0 });
        update();
      }),
    );
  }
  addEventListener('resize', update);
  update();
}

// Project details pop-up. Uses invoker commands where supported; this covers older browsers.
function projectDialogs() {
  $$<HTMLButtonElement>('[data-open]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const d = document.getElementById(btn.dataset.open!) as HTMLDialogElement | null;
      if (d && !d.open) d.showModal();
    }),
  );
  $$<HTMLDialogElement>('.project-dialog').forEach((d) =>
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close(); // click on the backdrop
    }),
  );
}

// Generic "Ver +" for a list: shows the first N items, the button reveals the rest.
function collapsible() {
  $$<HTMLButtonElement>('[data-collapse-toggle]').forEach((btn) => {
    const list = document.getElementById(btn.dataset.collapseToggle!);
    if (!list) return;
    const first = Number(list.dataset.collapse ?? 3);
    const items = $$<HTMLElement>(':scope > li', list);
    let open = false;
    const render = () => {
      items.forEach((li, i) => {
        li.hidden = !open && i >= first;
        li.classList.toggle('drop', open && i >= first);
      });
      btn.textContent = open ? L.less : L.more;
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.hidden = false;
    btn.addEventListener('click', () => { open = !open; render(); });
    render();
  });
}

function feed() {
  const list = document.querySelector<HTMLElement>('[data-feed]');
  if (!list) return;
  const first = Number(list.dataset.page ?? 4);
  const items = $$<HTMLElement>('li', list);
  const more = document.querySelector<HTMLButtonElement>('[data-feed-more]');
  const bar = document.querySelector<HTMLElement>('[data-feed-filters]');
  let repo = '';
  let open = false;
  const render = () => {
    const matching = items.filter((li) => !repo || li.dataset.repo === repo);
    items.forEach((li) => (li.hidden = true));
    matching.forEach((li, i) => {
      li.hidden = !open && i >= first;
      li.classList.toggle('drop', open && i >= first);
    });
    if (more) {
      more.hidden = matching.length <= first;
      more.textContent = open ? L.less : L.more;
      more.setAttribute('aria-expanded', String(open));
    }
  };
  more?.addEventListener('click', () => {
    open = !open;
    render();
  });
  if (bar) {
    const buttons = $$<HTMLButtonElement>('button', bar);
    bar.hidden = false;
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        repo = b.dataset.repo ?? '';
        open = false;
        pressed(buttons, b);
        render();
      }),
    );
  }
  render();
}

function updatedAgo() {
  $$<HTMLTimeElement>('time[data-ago]').forEach((t) => {
    const iso = t.getAttribute('datetime');
    if (!iso) return;
    const set = () => (t.textContent = formatAgo(iso, Date.now(), lang));
    t.title = new Date(iso).toLocaleString(L.locale);
    set();
    setInterval(set, 60_000);
  });
}

function copyEmail() {
  const btn = document.querySelector<HTMLButtonElement>('[data-copy]');
  if (!btn || !navigator.clipboard) return;
  const status = btn.parentElement?.querySelector<HTMLElement>('.copy-status');
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      if (status) status.textContent = L.copied;
    } catch {
      if (status) status.textContent = L.copyFail;
    }
    setTimeout(() => status && (status.textContent = ''), 3000);
  });
}

function scrollSpy() {
  const links = $$<HTMLAnchorElement>('[data-spy]');
  const sections = links.map((a) => document.getElementById(a.dataset.spy!)).filter(Boolean) as HTMLElement[];
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.setAttribute('aria-current', String(a.dataset.spy === e.target.id)));
        // On narrow screens the nav scrolls sideways: keep the active link visible.
        const active = links.find((a) => a.dataset.spy === e.target.id);
        const bar = active?.closest('ul');
        if (active && bar && bar.scrollWidth > bar.clientWidth) {
          bar.scrollTo({ left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}

function reveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((e) => e.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((e) => io.observe(e));
}

// On small screens the contribution map scrolls: start at the most recent weeks.
function heatmapToEnd() {
  $$<HTMLElement>('.heatmap-wrap').forEach((w) => (w.scrollLeft = w.scrollWidth));
}

export function initPage() {
  heatmapToEnd();
  reveal();
  langSwitch();
  carousel();
  bannerSlides();
  projectDialogs();
  feed();
  collapsible();
  updatedAgo();
  copyEmail();
  scrollSpy();
}
