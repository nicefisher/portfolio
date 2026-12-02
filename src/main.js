import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './style.css';
import { profile, projects } from './content.js';

const pathname = window.location.pathname;
const page = ['about', 'resume', 'project'].find((name) =>
  new RegExp('/' + name + '(?:/index\\.html|/)?$').test(pathname),
) || 'home';
const root = page === 'home' ? './' : pathname.endsWith('/' + page) ? './' : '../';

function icon(name, className = '') {
  return `<span aria-hidden="true" class="icon icon-${name} ${className}">${name === 'arrow' ? '→' : ''}</span>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function navigation() {
  const links = [
    ['home', '', 'Work'],
    ['about', 'about/', 'About'],
    ['resume', 'resume/', 'Résumé'],
  ];
  return `<header class="site-header">
    <div class="wrap header-inner">
      <a class="wordmark" href="${root}" aria-label="${escapeHtml(profile.name)} portfolio home">
        <span class="logo-mark" aria-hidden="true">&gt;_</span>
        <span>${escapeHtml(profile.name)}</span>
      </a>
      <nav aria-label="Main navigation">${links.map(([id, url, label]) =>
        `<a href="${root + url}"${page === id ? ' aria-current="page"' : ''}${page === 'project' && id === 'home' ? ' class="parent-link"' : ''}>${label}</a>`,
      ).join('')}</nav>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap footer-inner">
    <span><span class="footer-prompt" aria-hidden="true">&gt;_</span> ${escapeHtml(profile.name)} <span class="footer-divider">/</span> HCI &amp; Design Portfolio</span>
    <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
  </div></footer>`;
}

function terminal() {
  const promptUser = `${escapeHtml(profile.terminalUser)}@localhost`;
  return `<div class="terminal" aria-label="Terminal introduction">
    <div class="terminal-bar">
      <span class="window-controls" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>${promptUser}: ~</span>
    </div>
    <div class="terminal-content">
      <div><span class="shell-user">${promptUser}</span><span class="shell-path">:~$</span><span class="terminal-command">whoami</span></div>
      <p>HCI &amp; design student</p>
      <div><span class="shell-user">${promptUser}</span><span class="shell-path">:~$</span><span class="terminal-command">ls interests/</span></div>
      <p class="terminal-interests"><span>ux_research</span><span>interaction_design</span><span>linux</span></p>
      <form class="terminal-input-line" autocomplete="off">
        <span class="shell-user">${promptUser}</span><span class="shell-path">:~$</span>
        <input class="terminal-input" type="text" aria-label="Terminal input" spellcheck="false" autocomplete="off">
      </form>
    </div>
  </div>`;
}

const covers = {
  campus: `<div class="campus-grid"></div><div class="campus-phone">
    <div class="phone-notch"></div>
    <div class="campus-search"><b>⌕</b><span>Find a building</span></div>
    <div class="campus-map">
      <i class="map-block block-one"></i><i class="map-block block-two"></i><i class="map-block block-three"></i><i class="map-block block-four"></i>
      <span class="map-route"></span><span class="map-pin"></span>
    </div>
    <div class="campus-destination"><b>→</b><span><strong>Design Hall</strong><small>4 min walk</small></span></div>
  </div>`,
  focus: `<div class="focus-window">
    <div class="focus-bar"><i></i><i></i><i></i></div>
    <div class="focus-main"><div class="focus-heading">Focus session</div><div class="focus-timer"><strong>25:00</strong><small>MINUTES TO FOCUS</small></div><div class="focus-button">Start session</div></div>
  </div>`,
  pantry: `<div class="pantry-window">
    <div class="pantry-title"><span class="pantry-logo">✿</span><strong>Pantry Pal</strong><span class="pantry-add">+</span></div>
    <div class="pantry-label">Use soon</div>
    <div class="pantry-items"><div><span>🥑</span><b>Avocados</b><small>2 days left</small></div><div><span>🍋</span><b>Lemons</b><small>4 days left</small></div><div><span>🍅</span><b>Tomatoes</b><small>5 days left</small></div></div>
  </div>`,
  accessibility: `<div class="access-window">
    <div class="access-heading"><span>◉</span> Student Portal</div>
    <div class="access-body"><div class="access-sidebar"><i></i><i></i><i></i></div><div class="access-main"><b>Your dashboard</b><i></i><div class="access-focus">View schedule <span>→</span></div><i></i></div></div>
  </div>`,
};

function cover(project) {
  const theme = Object.hasOwn(covers, project.cover) ? project.cover : 'generic';
  return `<div class="project-cover cover-${theme}" aria-hidden="true">
    ${project.image ? `<img src="${root + escapeHtml(project.image)}" alt="" loading="lazy">` : covers[theme] || '<span class="generic-cover-icon">⌑</span>'}
  </div>`;
}

function card(project) {
  const url = `${root}project/?id=${encodeURIComponent(project.id)}`;
  return `<article class="project-card" data-category="${escapeHtml(project.category)}">
    <a href="${url}" class="card-link">
      ${cover(project)}
      <div class="card-content">
        <div class="card-meta">${escapeHtml(project.category)}</div>
        <div class="card-heading"><h3>${escapeHtml(project.title)}</h3>${icon('diagonal', 'card-arrow')}</div>
        <p>${escapeHtml(project.description)}</p>
        <ul class="tags" aria-label="Project methods">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>
      </div>
    </a>
  </article>`;
}

function home() {
  const categories = [...new Set(projects.map((project) => project.category))];
  return `<section class="hero">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <h1 class="hero-name" aria-label="Andrew Sampson" tabindex="0"><span>ANDREW</span><span>SAMPSON</span></h1>
      </div>
      ${terminal()}
      <a class="explore-link" href="#work"><span class="explore-label">Explore projects</span><span class="explore-arrow" aria-hidden="true">↓</span></a>
    </div>
  </section>
  <section id="work" class="work-section wrap" aria-labelledby="work-title">
    <p class="eyebrow section-path"><span aria-hidden="true">~/</span> projects</p>
    <div class="work-header">
      <div><h2 id="work-title">Selected work</h2><p>A collection of projects in research, design, and accessibility.</p></div>
      <div class="filters" role="group" aria-label="Filter projects">
        <button type="button" data-filter="" aria-pressed="true">All projects</button>
        ${categories.map((category) => `<button type="button" data-filter="${escapeHtml(category)}" aria-pressed="false">${escapeHtml(category)}</button>`).join('')}
      </div>
    </div>
    <p id="filter-status" class="sr-only" aria-live="polite"></p>
    <div class="project-grid">${projects.map(card).join('')}</div>
  </section>`;
}

function innerPage(path, title, body) {
  return `<div class="wrap inner-page">
    <a class="back-link" href="${root}#work"><span aria-hidden="true">←</span> All projects</a>
    <p class="eyebrow section-path"><span aria-hidden="true">~/</span> ${path}</p>
    <h1>${title}<span class="accent">.</span></h1>
    ${body}
  </div>`;
}

function about() {
  return innerPage('about', 'About me', `
    <p class="inner-lead">Hi, I’m ${escapeHtml(profile.name)}.</p>
    <div class="about-layout">
      <div class="prose">${profile.about.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
      <aside class="info-panel"><h2>What I’m exploring</h2><ul class="tags">${profile.interests.map((interest) => `<li>${escapeHtml(interest)}</li>`).join('')}</ul></aside>
    </div>`);
}

function resume() {
  const file = profile.resumeFile ? root + encodeURIComponent(profile.resumeFile) : '';
  return innerPage('resume', 'Résumé', `
    <p class="inner-lead">Education, experience, and skills.</p>
    <section class="resume-panel" aria-labelledby="resume-document">
      <span class="document-icon">${icon('document')}</span>
      <div><h2 id="resume-document">${file ? 'Résumé PDF' : 'Résumé coming soon'}</h2>
      <p>${file ? 'Open the PDF in a new tab or save a copy.' : 'My résumé PDF will be available here.'}</p></div>
      ${file ? `<div class="resume-actions"><a class="button primary" href="${file}" target="_blank" rel="noopener">View PDF ${icon('diagonal')}</a><a class="button secondary" href="${file}" download>Download PDF</a></div>` : ''}
    </section>`);
}

function projectPage() {
  const id = new URLSearchParams(window.location.search).get('id');
  const project = projects.find((entry) => entry.id === id);
  if (!project) return innerPage('projects', 'Project unavailable', '<p class="inner-lead">Choose a project from the work page.</p>');
  document.title = profile.name;
  return innerPage(`projects / ${escapeHtml(project.id)}`, escapeHtml(project.title), `
    <p class="inner-lead">${escapeHtml(project.description)}</p>
    <ul class="tags case-tags">${[project.category, ...project.tags].map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>
    ${cover(project)}
    <div class="prose case-body">
      ${project.sample ? '<p class="sample-note">Sample case study</p>' : ''}
      <h2>Context</h2><p>${escapeHtml(project.context)}</p>
      <h2>Design approach</h2><p>${escapeHtml(project.approach)}</p>
    </div>`);
}

const pages = { home, about, resume, project: projectPage };
document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top">${navigation()}</div>
  <main id="main" tabindex="-1">${pages[page]()}</main>
  ${footer()}`;

const heroName = document.querySelector('.hero-name');
if (heroName) {
  const nameLines = [...heroName.querySelectorAll('span')];
  const originalLines = nameLines.map((line) => line.textContent);
  const matrixChars = '!@#$%^&*()_+-=[]{};:,.<>/?~';
  let matrixTimer;
  let matrixTimeout;
  const startMatrix = () => {
    if (matrixTimer || matrixTimeout) return;
    matrixTimer = window.setInterval(() => {
      nameLines.forEach((line, lineIndex) => {
        const letters = [...originalLines[lineIndex]];
        const index = Math.floor(Math.random() * letters.length);
        letters[index] = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        line.textContent = letters.join('');
      });
    }, 85);
    matrixTimeout = window.setTimeout(stopMatrix, 1000);
  };
  const stopMatrix = () => {
    window.clearInterval(matrixTimer);
    matrixTimer = undefined;
    window.clearTimeout(matrixTimeout);
    matrixTimeout = undefined;
    nameLines.forEach((line, index) => { line.textContent = originalLines[index]; });
  };
  heroName.addEventListener('pointerenter', startMatrix);
  heroName.addEventListener('pointerleave', stopMatrix);
  heroName.addEventListener('focus', startMatrix);
  heroName.addEventListener('blur', stopMatrix);
}

const terminalWindow = document.querySelector('.terminal');
if (terminalWindow) {
  const terminalContent = terminalWindow.querySelector('.terminal-content');
  const terminalForm = terminalWindow.querySelector('.terminal-input-line');
  const terminalInput = terminalForm.querySelector('.terminal-input');

  terminalWindow.addEventListener('click', () => terminalInput.focus({ preventScroll: true }));
  terminalForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const wasAtBottom = terminalContent.scrollHeight - terminalContent.scrollTop <= terminalContent.clientHeight + 1;
    const previousScrollTop = terminalContent.scrollTop;
    if (!terminalContent.classList.contains('terminal-scroll-enabled')) {
      terminalContent.style.height = `${terminalContent.getBoundingClientRect().height}px`;
    }
    const submittedLine = document.createElement('div');
    submittedLine.className = 'terminal-history-line';
    const user = document.createElement('span');
    user.className = 'shell-user';
    user.textContent = terminalForm.querySelector('.shell-user').textContent;
    const path = document.createElement('span');
    path.className = 'shell-path';
    path.textContent = terminalForm.querySelector('.shell-path').textContent;
    const command = document.createElement('span');
    command.className = 'terminal-command';
    command.textContent = terminalInput.value;
    submittedLine.append(user, path, command);
    terminalContent.insertBefore(submittedLine, terminalForm);
    terminalContent.classList.add('terminal-scroll-enabled');
    terminalInput.value = '';
    if (wasAtBottom) {
      terminalContent.scrollTop = previousScrollTop + submittedLine.getBoundingClientRect().height;
    }
  });
}

if (page === 'home') {
  const filters = document.querySelector('.filters');
  const cards = [...document.querySelectorAll('.project-card')];
  filters.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    const category = selected.dataset.filter;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    let count = 0;
    for (const project of cards) {
      project.hidden = Boolean(category && project.dataset.category !== category);
      if (!project.hidden) count += 1;
    }
    document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
  });
}
