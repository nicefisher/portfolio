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
    ['resume', 'resume/', 'Resume'],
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
      <p>HCI/D &amp; informatics student</p>
      <div><span class="shell-user">${promptUser}</span><span class="shell-path">:~$</span><span class="terminal-command">ls interests/</span></div>
      <p class="terminal-interests"><span>ux_research</span><span>interaction_design</span><span>linux</span></p>
      <div class="terminal-hint">type 'help' for a list of commands</div>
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

function cover(project, thumbnail = false) {
  const theme = Object.hasOwn(covers, project.cover) ? project.cover : 'generic';
  const phone = thumbnail
    ? `<div class="phone-mockup"><span class="phone-speaker"></span><div class="phone-screen"><img src="${root + escapeHtml(project.pageImage)}" alt="" loading="lazy"></div></div>`
    : `<span class="phone-speaker"></span><div class="phone-screen"><img src="${root + escapeHtml(project.pageImage)}" alt="" loading="lazy"></div>`;
  return `<div class="project-cover cover-${theme}${project.pageImage ? ' cover-page-image' : ''}" aria-hidden="true">
    ${project.pageImage ? phone : covers[theme] || '<span class="generic-cover-icon">⌑</span>'}
  </div>`;
}

function card(project) {
  const url = `${root}project/?id=${encodeURIComponent(project.id)}`;
  return `<article class="project-card" data-category="${escapeHtml(project.category)}">
    <a href="${url}" class="card-link">
      ${cover(project, true)}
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
        <div class="hero-subhead" aria-label="HCI/D student, designer, Linux tinkerer"><span><b aria-hidden="true">&gt;</b> HCI/D student</span><span><b aria-hidden="true">&gt;</b> designer</span><span><b aria-hidden="true">&gt;</b> Linux tinkerer</span></div>
      </div>
      ${terminal()}
      <a class="explore-link" href="#work"><span class="explore-label">Explore projects</span><span class="explore-arrow" aria-hidden="true">↓</span></a>
    </div>
  </section>
  <section id="work" class="work-section wrap" aria-labelledby="work-title">
    <p class="eyebrow section-path"><span aria-hidden="true">~/</span> projects</p>
    <div class="work-header">
      <div><h2 id="work-title">Projects</h2><p>A collection of projects in research, design, and accessibility.</p></div>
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
  return `<div class="wrap inner-page${path.startsWith('projects /') ? ' project-page' : ''}">
    <a class="back-link" href="${root}#work"><span aria-hidden="true">←</span> All projects</a>
    <p class="eyebrow section-path"><span aria-hidden="true">~/</span> ${path}</p>
    ${title ? `<h1>${title}<span class="accent">.</span></h1>` : ''}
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
  return innerPage('resume', 'Resume', `
    <p class="inner-lead">Education, experience, and skills.</p>
    <section class="resume-panel" aria-labelledby="resume-document">
      <span class="document-icon">${icon('document')}</span>
      <div><h2 id="resume-document">${file ? 'Resume PDF' : 'Resume coming soon'}</h2>
      <p>${file ? 'Open the PDF in a new tab or save a copy.' : 'My resume PDF will be available here.'}</p></div>
      ${file ? `<div class="resume-actions"><a class="button primary" href="${file}" target="_blank" rel="noopener">View PDF ${icon('diagonal')}</a><a class="button secondary" href="${file}" download>Download PDF</a></div>` : ''}
    </section>`);
}

function projectPage() {
  const id = new URLSearchParams(window.location.search).get('id');
  const project = projects.find((entry) => entry.id === id);
  if (!project) return innerPage('projects', 'Project unavailable', '<p class="inner-lead">Choose a project from the work page.</p>');
  document.title = profile.name;
  const caseSections = [
    ['introduction', 'Introduction', project.context],
    ['research', 'Research', project.research ?? 'Describe the research goals, methods, and relevant background for this project.'],
    ['interviews', 'Interviews', project.interviews ?? 'Summarize who you spoke with, what you asked, and recurring themes from the conversations.'],
    ['insight', 'Insight', project.insight ?? 'State the key finding that shaped the direction of the project.'],
    ['opportunity', 'Opportunity', project.opportunity ?? 'Explain the user need or design opportunity you chose to address.'],
    ['prototyping', 'Prototyping and concepts', project.prototyping ?? 'Show the concepts you explored and how prototypes helped you develop them.'],
    ['user-tests', 'User tests', project.userTests ?? 'Describe how people tried the design, what you learned, and what changed as a result.'],
    ['final-design', 'Final design', project.approach],
  ];
  const hasPageImage = Boolean(project.pageImage);
  const projectIntro = `
    <p class="inner-lead">${escapeHtml(project.description)}</p>
    <ul class="tags case-tags">${[project.category, ...project.tags].map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>`;
  const hero = hasPageImage
    ? `<div class="project-hero">
        <div class="project-hero-copy"><h1>${escapeHtml(project.title)}<span class="accent">.</span></h1>${projectIntro}</div>
        ${cover(project)}
      </div>`
    : `${projectIntro}${cover(project)}`;
  const researchTable = project.researchSources ? `
    <div class="research-table-wrap">
      <table class="research-table">
        <caption>What each source contributed to the design</caption>
        <thead><tr><th scope="col">Source</th><th scope="col">What we found</th><th scope="col">How it informed PetSpot</th></tr></thead>
        <tbody>${project.researchSources.map((source) => `
          <tr>
            <th scope="row"><a href="${escapeHtml(source.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.source)} ↗</a>${source.secondaryLinks ? `<span class="research-secondary-links">${source.secondaryLinks.map(([label, href]) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`).join('')}</span>` : ''}</th>
            <td>${escapeHtml(source.finding)}</td>
            <td>${escapeHtml(source.relevance)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>` : '';
  const existingProductsTable = project.existingProducts ? `
    <div class="research-table-wrap existing-products-table-wrap">
      <table class="research-table existing-products-table">
        <caption>What each product offers</caption>
        <thead><tr><th scope="col">Category</th><th scope="col">Products and features</th><th scope="col">Design connection</th></tr></thead>
        <tbody>${project.existingProducts.map((group) => `
          <tr>
            <th scope="row">${escapeHtml(group.category)}</th>
            <td><ul class="product-findings">${group.products.map(([name, href, finding]) => `<li><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ↗</a><span>${escapeHtml(finding)}</span></li>`).join('')}</ul></td>
            <td>${escapeHtml(group.relevance)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>` : '';
  return innerPage(`projects / ${escapeHtml(project.id)}`, hasPageImage ? null : escapeHtml(project.title), `
    ${hero}
    ${project.sample ? '<p class="sample-note">Sample case study · replace these prompts with your project details</p>' : ''}
    <div class="case-study-layout">
      <nav class="case-nav" aria-label="Case study sections">${caseSections.map(([id, title]) => `<a href="#${id}">${escapeHtml(title)}</a>`).join('')}</nav>
      <div class="case-sections">${caseSections.map(([id, title, body], index) => `
        <section class="case-section" id="${id}" aria-labelledby="case-title-${index}">
          <span class="case-section-number">${String(index + 1).padStart(2, '0')}</span>
          <div><h2 id="case-title-${index}">${escapeHtml(title)}</h2>${id === 'introduction' && project.introQuestion ? `<p class="case-intro-prompt">We started with a question:</p><p class="case-intro-question">${escapeHtml(project.introQuestion)}</p><p>${escapeHtml(body)}</p>` : id === 'research' ? `<p>${escapeHtml(body)}</p>${project.researchSources?.length ? `<h3 class="research-subheading">Research articles</h3>${researchTable}` : researchTable}${project.existingProducts?.length ? `<h3 class="research-subheading">Existing products</h3><p>${escapeHtml(project.existingProductsIntro)}</p>${existingProductsTable}` : ''}` : id === 'interviews' && project.interviewQuotes?.length ? `<p>${escapeHtml(body)}</p><h3 class="research-subheading">Selected excerpts from written interview notes</h3><div class="interview-quotes">${project.interviewQuotes.map(({ quote, source }) => `<blockquote><p>“${escapeHtml(quote)}”</p><cite>${escapeHtml(source)}</cite></blockquote>`).join('')}</div>` : id === 'insight' && project.id === 'petspot-cleaner-robot' ? `<p>${escapeHtml(body)}</p><figure class="insight-image"><img src="${root}Image%20Board.webp?v=3" alt="PetSpot image board showing visual references and inspiration for the cleaner robot concept" loading="lazy"><figcaption>PetSpot image board</figcaption></figure>` : `<p>${escapeHtml(body)}</p>`}</div>
        </section>`).join('')}</div>
    </div>`);
}

const pages = { home, about, resume, project: projectPage };
document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top">${navigation()}</div>
  <main id="main" tabindex="-1">${pages[page]()}</main>
  ${footer()}`;

if (page === 'project' && new URLSearchParams(window.location.search).get('id') === 'petspot-cleaner-robot') {
  document.body.classList.add('petspot-theme');
  const sections = [...document.querySelectorAll('.case-section')];
  const sectionLinks = [...document.querySelectorAll('.case-nav a')];
  if ('IntersectionObserver' in window) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.body.classList.add('petspot-reveal-ready');
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
      sections.forEach((section) => revealObserver.observe(section));
    }

    const sectionObserver = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (!current) return;
      sectionLinks.forEach((link) => {
        if (link.hash === `#${current.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }
}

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
  const commandHistory = [];
  let historyPosition = 0;
  const scrollTerminalToBottom = () => {
    requestAnimationFrame(() => { terminalContent.scrollTop = terminalContent.scrollHeight; });
  };

  terminalWindow.addEventListener('click', () => terminalInput.focus({ preventScroll: true }));
  terminalInput.addEventListener('input', scrollTerminalToBottom);
  terminalInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && commandHistory.length) {
      event.preventDefault();
      historyPosition = Math.max(0, historyPosition - 1);
      terminalInput.value = commandHistory[historyPosition];
      scrollTerminalToBottom();
    } else if (event.key === 'ArrowDown' && commandHistory.length) {
      event.preventDefault();
      historyPosition = Math.min(commandHistory.length, historyPosition + 1);
      terminalInput.value = commandHistory[historyPosition] || '';
      scrollTerminalToBottom();
    }
  });
  terminalForm.addEventListener('submit', (event) => {
    event.preventDefault();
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
    const submittedCommand = terminalInput.value.trim();
    command.textContent = submittedCommand;
    if (submittedCommand) {
      commandHistory.push(submittedCommand);
      historyPosition = commandHistory.length;
    }
    submittedLine.append(user, path, command);
    terminalContent.insertBefore(submittedLine, terminalForm);
    if (submittedCommand.toLowerCase() === 'help') {
      const helpLine = document.createElement('ul');
      helpLine.className = 'terminal-help-output';
      for (const name of ['sony', 'meta', 'twitch', 'cleaner']) {
        const item = document.createElement('li');
        item.textContent = `- ${name} — open ${name} project`;
        helpLine.append(item);
      }
      terminalContent.insertBefore(helpLine, terminalForm);
    } else if (submittedCommand.toLowerCase() === 'whoami') {
      const response = document.createElement('p');
      response.textContent = 'HCI/D & informatics student';
      terminalContent.insertBefore(response, terminalForm);
    } else if (/^ls interests\/?$/i.test(submittedCommand)) {
      const interests = document.createElement('p');
      interests.className = 'terminal-interests';
      for (const name of ['ux_research', 'interaction_design', 'linux']) {
        const interest = document.createElement('span');
        interest.textContent = name;
        interests.append(interest);
      }
      terminalContent.insertBefore(interests, terminalForm);
    }
    terminalContent.classList.add('terminal-scroll-enabled');
    terminalInput.value = '';
    scrollTerminalToBottom();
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
