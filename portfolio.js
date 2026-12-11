const projects = [
  {
    id: 'popping-journey',
    previousHash: '#project-bubble-wrap-300',
    title: 'Popping Journey',
    meta: 'Mobile game · Web playtest',
    summary: 'Swipe through pop streaks, dodge skull mines and peel back shimmering foil across 300 levels.',
    description: 'Pop your way through 30 biomes, free their rulers and beat ticking fuses. Zen mode lets players slow down and pop at their own pace.',
    role: 'Game design and development',
    tools: 'AI-assisted development',
    detail: 'Swiping rewards long, uninterrupted streaks. Skull mines and timers give players a reason to interrupt that rhythm, while peeling away the foil makes clearing a board feel like uncovering something.',
    trailer: 'popping-journey-trailer.mp4',
    poster: 'popping-journey-trailer-poster.webp',
    gallery: true,
    imageAlt: 'Popping Journey gameplay showing colorful bubble grids, foil peeling, and the rescue of Bloop.',
    href: 'https://bubble-wrap-300-playtest.veganbond.chatgpt.site/',
    action: 'Play Popping Journey',
    recent: true,
  },
  {
    id: 'elastovelo',
    title: 'ElastoVelo',
    meta: 'Bicycle trials · Web playtest',
    summary: 'Balance, brake and pedal-kick your way through 60 physics-based bicycle trials.',
    description: 'ElastoVelo is a 2D bicycle trials game with 60 trails across six locations. Each trail runs flag to flag, from forest log piles to industrial ramps and high mountain ridges.',
    role: 'Game design and development',
    tools: 'Riding physics, trail design and progression',
    detail: 'I used terrain to change what the rider has to master from one trail to the next. Stacked logs call for short pedal kicks, gaps need a timed approach, and steep descents make braking part of the challenge.',
    trailer: 'elastovelo-trailer.mp4',
    poster: 'elastovelo.webp',
    href: 'https://elastovelo-playtest.veganbond.chatgpt.site/',
    action: 'Play ElastoVelo',
    recent: true,
  },
  {
    id: 'big-al',
    title: 'Big Al',
    meta: 'Live playable · Web',
    summary: 'An interactive Alabama fan experience built around the reveal of a digital collectible.',
    description: 'A browser experience for Branded Realities / Sports Fan Service. Fans tear open a virtual foil pack to reveal Big Al, the University of Alabama’s mascot, in a collectible digital card.',
    role: 'Design, visuals and development',
    tools: 'Generative AI assets, Codex',
    detail: 'The swipe-to-open gesture gives the reveal its own moment. I designed the interaction, created the on-screen visuals with AI-assisted asset workflows and built the experience with Codex.',
    imageAlt: 'Big Al holds a basketball inside a holographic Alabama digital card.',
    href: 'https://engageables.brandedrealities.com/bigal/',
    action: 'Play Big Al',
    recent: true,
    released: true,
  },
  {
    id: 'motorhead',
    title: 'MotorHead',
    meta: 'Mobile-first game · Work in progress',
    summary: 'Spot cars, collect them in your garage and take them out on city circuits.',
    description: 'MotorHead connects the cars players spot with the cars they race. The garage uses interactive collectible cards to make browsing the collection part of the experience.',
    role: 'Game design and UI / UX',
    tools: 'Mobile-first interaction design',
    detail: 'Drag the Porsche 911 GT3 RS card and it tilts, catching the light along its metallic frame. Tap it to turn it over and read the specs. Both gestures give the card a physical quality while keeping the information close at hand.',
    gallery: true,
    imageAlt: 'MotorHead garage screens, car cards with a specifications view, and isometric city racing.',
    recent: true,
  },
  {
    id: '448k',
    title: '448K: A DOS Adventure',
    meta: 'In development · PC',
    summary: 'A retro anthology in development for Steam, where each floppy disk hides a new challenge.',
    description: '448K uses a DOS-era computer to move between distinct games. Savage Road pairs mounted traversal with an attack that changes when the player takes over a drake.',
    role: 'Game design and development',
    tools: 'Gameplay prototyping',
    detail: 'A midair axe strike knocks a rider off a drake. Once the player mounts it, the same attack button sends a burst of flame across the road. Keeping that input consistent lets the player discover the new ability while moving.',
    trailer: '448k-trailer.mp4',
    poster: '448k-trailer-poster.webp',
    gallery: true,
    imageAlt: '448K montage showing green monochrome action and racing gameplay, a vintage CRT, and the title screen.',
    recent: true,
  },
  {
    id: 'once-upon-a-puppet',
    title: 'Once Upon a Puppet',
    meta: 'Released game · Puzzle platformer',
    summary: 'Interactive gameplay objects and level design for a theatrical puzzle platformer.',
    description: 'A cinematic puzzle platformer set in a world of puppets and stagecraft. I worked on the game at Flatter Than Earth as a technical game designer.',
    role: 'Technical Game Designer',
    tools: 'Gameplay objects and level integration',
    detail: 'I built interactive gameplay objects, designed and integrated new level sections, and refined existing levels and challenges.',
    imageAlt: 'Once Upon a Puppet gameplay on a blue-lit wooden stage with interactive platforms.',
    href: 'https://store.steampowered.com/app/1904880/Once_Upon_a_Puppet/',
    action: 'View on Steam',
    released: true,
  },
  {
    id: 'miraculous-rp',
    title: 'Miraculous RP: Ladybug & Cat Noir',
    meta: 'Released game · Roblox',
    summary: 'Open-world map design for Toya’s Miraculous Ladybug role-playing game on Roblox.',
    description: 'At Toya, I designed the open-world map for Miraculous RP: Ladybug & Cat Noir, a Roblox experience set in Paris.',
    role: 'Game Designer, Toya',
    tools: 'Open-world map, quests and events',
    detail: 'My work covered the map itself and the quests and events that give players reasons to explore it.',
    imageAlt: 'Official Toya artwork of Ladybug and Cat Noir above a nighttime view of the game’s Paris and the Eiffel Tower.',
    href: 'https://www.roblox.com/games/6377740507/Miraculous-RP-Ladybug-Cat-Noir',
    action: 'View on Roblox',
    released: true,
  },
  {
    id: 'club-farm-tycoon',
    title: 'Club Farm Tycoon',
    meta: 'Released game · Roblox',
    summary: 'A Roblox tycoon game I led from the first concept through release at Toya.',
    description: 'I owned design and production from concept to release, shaping the game and bringing it to players on Roblox.',
    role: 'Game Designer, Toya',
    tools: 'Roblox, game design and production',
    detail: 'At peak, the game attracted 8,000 new players a day and had 300 concurrent players, with average sessions of 15 minutes and no paid user acquisition.',
    detailTitle: 'Results',
    imageAlt: 'The official Club Farm Tycoon promotional artwork showing a Roblox world and its Demon Portal.',
    href: 'https://www.roblox.com/games/6627899746/Club-Farm-Tycoon',
    action: 'View on Roblox',
    released: true,
  },
];

const main = document.querySelector('main');
const grid = document.querySelector('#project-grid');
const template = document.querySelector('#project-card-template');
const dialog = document.querySelector('#project-dialog');
const detail = document.querySelector('#project-detail');
const status = document.querySelector('#filter-status');
const filters = [...document.querySelectorAll('.filter')];
let activeProject = null;
let opener = null;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function asset(filename) {
  return `assets/${filename}`;
}

function addInlineTrailer(cover, project) {
  const playButton = element('button', '', 'card-play');
  playButton.type = 'button';
  playButton.setAttribute('aria-label', `Play ${project.title} trailer`);
  const label = element('span', '', 'card-play-label');
  const icon = element('span', '', 'play-icon');
  icon.setAttribute('aria-hidden', 'true');
  label.append(icon, 'Play trailer');
  playButton.append(label);
  playButton.addEventListener('click', () => {
    const video = projectVideo(project);
    cover.replaceChildren(video);
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });
  cover.append(playButton);
}

const featuredCover = document.querySelector('[data-trailer-project]');
const featuredProject = projects.find(({ id }) => id === featuredCover?.dataset.trailerProject);
if (featuredProject?.trailer) addInlineTrailer(featuredCover, featuredProject);

for (const project of projects) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.dataset.project = project.id;
  card.dataset.recent = Boolean(project.recent);
  card.dataset.released = Boolean(project.released);

  const link = card.querySelector('.project-link');
  link.href = `#project-${project.id}`;
  link.setAttribute('aria-label', `View ${project.title} project details`);
  link.setAttribute('aria-haspopup', 'dialog');

  const cover = card.querySelector('.project-cover');
  cover.classList.add(project.id);
  cover.querySelector('img').src = asset(`${project.id}.webp`);
  if (project.trailer) {
    addInlineTrailer(cover, project);
    card.prepend(cover);
  }
  card.querySelector('.project-meta').textContent = project.trailer ? `${project.meta} · Trailer` : project.meta;
  card.querySelector('.project-title').textContent = project.title;
  card.querySelector('.project-summary').textContent = project.summary;
  grid.append(card);
}

function setFilter(filter) {
  for (const button of filters) {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
  let visible = 0;
  for (const card of grid.children) {
    card.hidden = filter !== 'all' && card.dataset[filter] !== 'true';
    if (card.hidden) card.querySelector('video')?.pause();
    else visible += 1;
  }
  status.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'} shown`;
}

for (const button of filters) {
  button.addEventListener('click', () => setFilter(button.dataset.filter));
}

function pauseCardTrailers(except) {
  for (const video of main.querySelectorAll('video')) {
    if (video !== except) video.pause();
  }
}

main.addEventListener('play', (event) => pauseCardTrailers(event.target), true);

function projectImage(project) {
  const image = element('img');
  image.src = asset(`${project.id}${project.gallery ? '-gallery' : ''}.webp`);
  image.alt = project.imageAlt;
  return image;
}

function projectVideo(project) {
  const video = element('video');
  video.controls = true;
  video.playsInline = true;
  video.preload = 'none';
  video.poster = asset(project.poster);
  video.src = asset(project.trailer);
  video.setAttribute('aria-label', `${project.title} gameplay trailer`);
  return video;
}

function projectMedia(project) {
  const media = element('div', '', `dialog-media ${project.id}`);
  media.append(project.trailer ? projectVideo(project) : projectImage(project));
  return media;
}

function showProject(project) {

  const copy = element('div', '', 'dialog-copy');
  const title = element('h2', project.title);
  title.id = 'project-dialog-title';
  const context = element('dl');
  context.append(
    element('dt', 'Role'), element('dd', project.role),
    element('dt', 'Focus'), element('dd', project.tools),
  );
  copy.append(
    element('p', project.meta, 'eyebrow project-meta'), title,
    element('p', project.description),
  );
  if (project.href) {
    const link = element('a', project.action, 'button primary');
    const arrow = element('span', '', 'arrow-out');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    link.href = project.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    copy.append(link);
  }

  copy.append(context, element('h3', project.detailTitle || 'Design breakdown'), element('p', project.detail));
  if (project.trailer && project.gallery) {
    const gallery = element('details', '', 'project-gallery');
    gallery.append(element('summary', 'Gameplay screenshots'), projectImage(project));
    copy.append(gallery);
  }

  pauseCardTrailers();
  detail.querySelector('video')?.pause();
  detail.replaceChildren(projectMedia(project), copy);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function syncProject() {
  const project = projects.find(({ id, previousHash }) => location.hash === `#project-${id}` || location.hash === previousHash);
  if (project && activeProject !== project.id) {
    activeProject = project.id;
    showProject(project);
  } else if (!project && dialog.open) {
    activeProject = null;
    detail.querySelector('video')?.pause();
    dialog.close();
    detail.replaceChildren();
  }
}

function closeProject() {
  if (history.state?.portfolioProject) {
    history.back();
  } else {
    history.replaceState(null, '', '#work');
    syncProject();
  }
}

for (const link of document.querySelectorAll('[data-project-link]')) {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    history.pushState({ portfolioProject: true }, '', link.hash);
    syncProject();
  });
}

let pointerOnBackdrop = false;
dialog.addEventListener('pointerdown', (event) => { pointerOnBackdrop = event.target === dialog; });
dialog.addEventListener('click', (event) => {
  if (event.target === dialog && pointerOnBackdrop) closeProject();
});
dialog.querySelector('.dialog-close').addEventListener('click', closeProject);
dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeProject();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  opener?.focus({ preventScroll: true });
  opener = null;
});
window.addEventListener('hashchange', syncProject);
window.addEventListener('popstate', syncProject);
syncProject();
