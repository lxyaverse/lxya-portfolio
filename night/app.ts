// Runs on every page: walks between pages without reloading, lights the lanterns, plays music.
import { inject } from '@vercel/analytics';
import { projects } from './data/projects';
import { demos } from './demos';

const root = document.documentElement;
const $ = <T extends HTMLElement>(query: string) => document.querySelector<T>(query) as T;
const $$ = <T extends HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const read = <T>(key: string, other: T): T => { try { return JSON.parse(localStorage.getItem(key) ?? '') ?? other; } catch { return other; } };
const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage can be blocked. Everything still works for this visit. */ } };

/* ---- the 3D world: loaded after the page, never in its way ---- */
type World = typeof import('./world.js');
let world: World | undefined;
const station = () => $('#main').dataset.station ?? 'home';

/* ---- lanterns: one burns for each project you have opened ---- */
const slugs = projects.map(({ slug }) => slug as string);
let burning = read<string[]>('lm-lanterns', []).filter((slug) => slugs.includes(slug));
const showLanterns = () => {
  const on = slugs.map((slug) => burning.includes(slug));
  const all = on.every(Boolean);
  $$('.lamps .flame').forEach((flame, i) => flame.classList.toggle('on', on[i]));
  $('.lamps').setAttribute('aria-label', `${burning.length} of 6 lanterns lit. See all projects`);
  $$('.six a, .rows h2').forEach((item, i) => item.classList.toggle('on', on[i]));
  const count = document.querySelector('[data-count]');
  if (count) count.textContent = all ? 'All six lanterns are lit, and the moon turned gold.' : burning.length ? `${burning.length} of 6 lanterns lit` : 'Pick a lantern';
  world?.light(on, all);
};
const lightThis = () => {
  const slug = slugs[Number(station().replace('lantern', ''))];
  const line = document.querySelector('[data-lit]');
  if (!slug || !station().startsWith('lantern') || !line) return;
  const fresh = !burning.includes(slug);
  if (fresh) { burning = [...burning, slug]; write('lm-lanterns', burning); }
  const left = slugs.length - burning.length;
  if (left === 0) {
    const link = document.createElement('a');
    link.href = '/'; link.textContent = 'Go and look at the moon';
    line.replaceChildren(fresh ? 'That was the last lantern. ' : 'All six lanterns are lit. ', link);
  } else line.textContent = `${fresh ? 'You lit this lantern.' : 'This lantern is lit.'} ${left} still dark.`;
};

/* ---- moving between pages ---- */
const cache = new Map<string, Promise<string>>();
const load = (path: string) => {
  if (!cache.has(path)) {
    const page = fetch(path).then((reply) => { if (!reply.ok && reply.status !== 404) throw new Error(String(reply.status)); return reply.text(); });
    page.catch(() => cache.delete(path));
    cache.set(path, page);
  }
  return cache.get(path)!;
};
const ours = (link: HTMLAnchorElement | null) =>
  link && link.origin === location.origin && !link.target && !/\.\w+$/.test(link.pathname) ? link : null;

const settle = () => {
  $$('[data-demo]').forEach((box) => { if (!box.childElementCount) demos[box.dataset.demo as string]?.(box); });
  setUpForm();
  lightThis();
  showLanterns();
  onScroll();
};
let turn = 0;
const show = async (path: string, top = 0) => {
  turn += 1;
  const mine = turn;
  root.classList.add('away');
  const [text] = await Promise.all([load(path), new Promise((done) => setTimeout(done, 200))]).catch(() => { location.href = path; return ['']; });
  if (!text || mine !== turn) return;
  const next = new DOMParser().parseFromString(text, 'text/html');
  const main = next.querySelector('#main') as HTMLElement;
  document.title = next.title;
  $('#main').replaceWith(main);
  $('#menu').replaceWith(next.querySelector('#menu') as HTMLElement);
  $('link[rel=canonical]')?.setAttribute('href', next.querySelector('link[rel=canonical]')?.getAttribute('href') ?? location.href);
  if (!world) $('#still').replaceWith(next.querySelector('#still') as HTMLElement);
  closeMenu(); hideTag();
  scrollTo({ top, behavior: 'instant' });
  settle();
  world?.go(station());
  $('h1').focus({ preventScroll: true });
  requestAnimationFrame(() => root.classList.remove('away'));
};
const visit = (path: string) => {
  if (path === location.pathname) { scrollTo({ top: 0 }); return; }
  history.replaceState({ top: scrollY }, '');
  history.pushState({ top: 0 }, '', path);
  show(path);
};
history.scrollRestoration = 'manual';
addEventListener('popstate', (event) => { if (!location.hash) show(location.pathname, event.state?.top ?? 0); });
addEventListener('click', (event) => {
  const link = ours((event.target as Element).closest('a'));
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hash) return;
  event.preventDefault();
  visit(link.pathname);
});
const early = (event: Event) => { const link = ours((event.target as Element).closest?.('a')); if (link && !link.hash) load(link.pathname).catch(() => {}); };
addEventListener('pointerover', early, { passive: true });
addEventListener('focusin', early);

/* ---- pointing at lanterns, in the list or in the world ---- */
const tag = $('#tag');
const hideTag = () => { tag.classList.remove('on'); document.body.style.cursor = ''; };
const listed = (event: Event) => (event.target as Element).closest?.('[data-lantern]') as HTMLElement | null;
['pointerover', 'focusin'].forEach((name) => addEventListener(name, (event) => { const item = listed(event); if (item) world?.look(Number(item.dataset.lantern)); }));
['pointerout', 'focusout'].forEach((name) => addEventListener(name, (event) => { if (listed(event)) world?.look(-1); }));
const canvas = $('#world');
const pointed = (event: PointerEvent) => (world && (event.target === canvas || (event.target as Element).id === 'main' || event.target === document.body || event.target === root) ? world.lanternAt(event.clientX, event.clientY) : { index: -1, at: null });
let over = -1;
addEventListener('pointermove', (event) => {
  const { index, at } = pointed(event);
  if (index !== over) {
    if (index >= 0 || over >= 0) world?.look(index, false);
    $$('.six a').forEach((item, i) => item.classList.toggle('hot', i === index));
    over = index;
  }
  if (index < 0 || !at) { if (tag.classList.contains('on')) hideTag(); return; }
  tag.textContent = projects[index].name;
  tag.style.transform = `translate(${Math.min(innerWidth - tag.offsetWidth - 8, Math.max(8, at.x - tag.offsetWidth / 2))}px, ${Math.max(80, at.y - 44)}px)`;
  tag.classList.add('on');
  document.body.style.cursor = 'pointer';
}, { passive: true });
addEventListener('click', (event) => { const { index } = pointed(event as PointerEvent); if (index >= 0) visit(`/work/${slugs[index]}`); });

const small = matchMedia('(max-width: 52rem)');
const onScroll = () => {
  const far = root.scrollHeight - innerHeight;
  root.classList.toggle('down', scrollY > 12 && !$('#main').classList.contains('home'));
  world?.scrolled(far > 40 ? scrollY / far : 0);
  // On a phone the page covers the picture once you scroll, so it stops drawing.
  world?.visible(!small.matches || scrollY < innerHeight * 1.05);
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });

/* ---- menu ---- */
const menuButton = $('#menu-button');
const closeMenu = () => { $('#menu').classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); };
menuButton.addEventListener('click', () => menuButton.setAttribute('aria-expanded', String($('#menu').classList.toggle('open'))));

/* ---- music: silent until you pick a song, and it keeps playing from page to page ---- */
const musicButton = $('#music-button');
const panel = $('#music');
const volume = $<HTMLInputElement>('#volume');
const saved = read<{ file?: string; volume?: number }>('lm-music', {});
if (typeof saved.volume === 'number') volume.value = String(saved.volume);
let player: HTMLAudioElement | undefined;
const songState = () => {
  const on = Boolean(player && !player.paused);
  root.classList.toggle('playing', on);
  let title = '';
  $$('[data-song]').forEach((button) => {
    const mine = on && player!.src.endsWith(`/${button.dataset.song}.mp3`);
    button.classList.toggle('on', mine);
    button.setAttribute('aria-label', `${mine ? 'Pause' : 'Play'} ${button.dataset.title}`);
    if (mine) title = button.dataset.title as string;
  });
  musicButton.setAttribute('aria-label', title ? `Music, playing ${title}` : 'Music');
};
const openMusic = (yes: boolean) => { panel.hidden = !yes; musicButton.setAttribute('aria-expanded', String(yes)); };
musicButton.addEventListener('click', () => openMusic(panel.hidden));
$$('[data-song]').forEach((button) => button.addEventListener('click', () => {
  if (!player) {
    player = new Audio();
    player.loop = true;
    player.volume = Number(volume.value);
    // iPhones ignore a volume set by a page, so the slider would do nothing there.
    if (Math.abs(player.volume - Number(volume.value)) > .01) (volume.parentElement as HTMLElement).hidden = true;
    player.addEventListener('play', songState);
    player.addEventListener('pause', songState);
  }
  const source = `/music/${button.dataset.song}.mp3`;
  const status = $('[data-song-status]');
  status.textContent = '';
  if (!player.paused && player.src.endsWith(source)) { player.pause(); return; }
  if (!player.src.endsWith(source)) player.src = source;
  write('lm-music', { file: button.dataset.song, volume: Number(volume.value) });
  player.play().catch((error: DOMException) => {
    songState();
    // Picking another song while one is loading stops the first request, which is not a fault.
    if (error.name !== 'AbortError') status.textContent = 'This song did not load. Try again or pick the other one.';
  });
}));
volume.addEventListener('input', () => { if (player) player.volume = Number(volume.value); write('lm-music', { ...read('lm-music', {}), volume: Number(volume.value) }); });

addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!panel.hidden) { openMusic(false); musicButton.focus(); }
  if ($('#menu').classList.contains('open')) { closeMenu(); menuButton.focus(); }
});
addEventListener('pointerdown', (event) => {
  const at = event.target as Element;
  if (!at.closest('.music')) openMusic(false);
  if (!at.closest('#menu, #menu-button')) closeMenu();
});

/* ---- the contact form ---- */
const setUpForm = () => {
  const form = document.querySelector<HTMLFormElement>('[data-form]');
  if (!form) return;
  const status = $('[data-sent]');
  const button = form.querySelector('button') as HTMLButtonElement;
  const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
  const mark = (name: string, text: string) => {
    const input = form.elements.namedItem(name) as HTMLInputElement;
    const note = $(`#${name}-wrong`);
    note.hidden = !text; note.textContent = text;
    if (text) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', note.id); } else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
    return text ? input : null;
  };
  form.addEventListener('input', (event) => { mark((event.target as HTMLInputElement).name, ''); status.textContent = ''; });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const wrong = [
      mark('name', value('name') ? '' : 'Enter your name.'),
      mark('email', /^\S+@\S+\.\S+$/.test(value('email')) ? '' : 'Enter an email address like name@example.com.'),
      mark('message', value('message') ? '' : 'Write a message.'),
    ].find(Boolean);
    if (wrong) { wrong.focus(); return; }
    button.disabled = true; button.textContent = 'Sending'; status.textContent = '';
    try {
      const [service, template, publicKey] = [process.env.REACT_APP_EMAILJS_SERVICE_ID, process.env.REACT_APP_EMAILJS_TEMPLATE_ID, process.env.REACT_APP_EMAILJS_PUBLIC_KEY];
      if (!service || !template || !publicKey) throw new Error('Email is not set up');
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(service, template, { from_name: value('name'), from_email: value('email'), subject: value('subject') || `Portfolio message from ${value('name')}`, message: value('message'), reply_to: value('email') }, { publicKey });
      form.reset();
      status.textContent = 'Your message is on its way. Thank you.';
    } catch {
      status.textContent = 'The message was not sent. Your text is still here. Please email me instead, at the address above.';
    }
    button.disabled = false; button.textContent = 'Send message';
  });
};

/* ---- old links to parts of the one-page site ---- */
const moved: Record<string, string> = { '#work': '/work', '#experience': '/about', '#skills': '/about', '#method': '/about', '#wins': '/about', '#contact': '/contact' };
if (location.pathname === '/' && moved[location.hash]) location.replace(moved[location.hash]);

settle();
inject();

const canDraw = () => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } };
const wake = async () => {
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData || !canDraw()) return;
  try {

    const loaded = await import('./world.js');
    await loaded.start({ station: station(), lit: slugs.map((slug) => burning.includes(slug)), allLit: burning.length === slugs.length });
    if (loaded.debug.RIG.name !== station()) loaded.go(station(), true);
    world = loaded;
    (window as { world?: World }).world = loaded;
    onScroll();
    requestAnimationFrame(() => root.classList.add('live'));
  } catch (error) { console.warn('The 3D view could not start, so a still picture is shown.', error); }
};
if (document.readyState === 'complete') wake(); else addEventListener('load', () => setTimeout(wake, 60));
