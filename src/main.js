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
  const isPetSpot = project.id === 'petspot-cleaner-robot';
  document.title = `${project.title} | ${profile.name}`;
  const caseSections = [
    ['introduction', 'Introduction', project.context],
    ...(!isPetSpot ? [['research', 'Research', project.research ?? 'Describe the research goals, methods, and relevant background for this project.']] : [['research', 'Research', project.research]]),
    ...(!isPetSpot ? [['interviews', 'Interviews', project.interviews ?? 'Summarize who you spoke with, what you asked, and recurring themes from the conversations.']] : []),
    ['insight', 'Insight', project.insight ?? 'State the key finding that shaped the direction of the project.'],
    ['opportunity', 'Opportunity', project.opportunity ?? 'Explain the user need or design opportunity you chose to address.'],
    ['prototyping', 'Concepts and prototyping', project.prototyping ?? 'Show the concepts you explored and how prototypes helped you develop them.'],
    ['user-tests', 'User tests', project.userTests ?? 'Describe how people tried the design, what you learned, and what changed as a result.'],
    ['final-design', 'Final design', project.approach],
  ];
  const hasPageImage = Boolean(project.pageImage);
  const projectIntro = `
    <p class="inner-lead">${escapeHtml(project.description)}</p>`;
  const hero = hasPageImage
    ? `<div class="project-hero">
        <div class="project-hero-copy"><h1>${escapeHtml(project.title)}<span class="accent">.</span></h1>${projectIntro}</div>
        ${isPetSpot ? `<div class="project-hero-visuals"><figure class="project-hero-app">${cover(project)}<figcaption>App</figcaption></figure><figure class="project-hero-robot"><img src="${root}assets/petspot-final-design/printed-prototype-parts.webp" alt="3D-printed PetSpot cleaner prototype parts" loading="eager" fetchpriority="high"><figcaption>3D prototype</figcaption></figure></div>` : cover(project)}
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
  const conceptIterations = project.conceptIterations?.map(({ title, entries }) => `
    <section class="concept-phase" aria-label="${escapeHtml(title)}">
      <h3>${escapeHtml(title)}</h3>
      <div class="concept-grid">${entries.map((entry) => `
        <article class="concept-card">
          <div class="concept-carousel" role="group" aria-label="${escapeHtml(entry.title)} sketches" data-concept-carousel>
            <div class="concept-carousel-slides">${entry.images.map((image, imageIndex) => `
              <figure${imageIndex ? ' hidden' : ''}><img src="${root + escapeHtml(image)}" alt="${escapeHtml(`${entry.title} concept sketch ${imageIndex + 1}`)}" loading="lazy"></figure>`).join('')}
            </div>
            ${entry.images.length > 1 ? `<div class="concept-carousel-controls"><button type="button" data-carousel-prev aria-label="Previous ${escapeHtml(entry.title)} sketch"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 4 12l6 6M4 12h16"/></svg></button><span aria-live="polite" aria-atomic="true" data-carousel-count>1 / ${entry.images.length}</span><button type="button" data-carousel-next aria-label="Next ${escapeHtml(entry.title)} sketch"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6 6 6-6 6M20 12H4"/></svg></button></div>` : '<div class="concept-carousel-controls concept-carousel-controls-empty" aria-hidden="true"></div>'}
          </div>
          <div class="concept-copy"><h4>${escapeHtml(entry.title)}</h4>
            <p>${escapeHtml(entry.description)}</p>
            <h5>What we heard</h5><p>${escapeHtml(entry.research)}</p>
            <h5>What we learned</h5><p>${escapeHtml(entry.analysis)}</p>
          </div>
        </article>`).join('')}</div>
    </section>`).join('') || '';
  const midFidelityPrototype = project.midFidelityPrototype ? `
    <section class="concept-phase experience-prototyping" aria-label="Experience prototyping">
      <h3>Prototypes we tested</h3>
      <p class="mid-fidelity-intro">${escapeHtml(project.midFidelityPrototype.introduction)}</p>
      <div class="experience-prototyping-grid">
        <figure class="experience-prototype-photo">
          <img src="${root}assets/petspot-user-tests/cardboard-prototype-assembly.jpg" alt="A participant assembles the cardboard PetSpot prototype during a user test" loading="lazy">
          <figcaption>Testing the cardboard PetSpot prototype</figcaption>
        </figure>
        <div class="experience-mid-fidelity">
          <h4>Mid-fidelity prototype</h4>
          <article class="concept-card mid-fidelity-card">
            <div class="concept-carousel" role="group" aria-label="${escapeHtml(project.midFidelityPrototype.title)} screens" data-concept-carousel>
              <div class="concept-carousel-slides">${project.midFidelityPrototype.images.map((image, imageIndex) => `
                <figure${imageIndex ? ' hidden' : ''}><img src="${root + escapeHtml(image)}" alt="${escapeHtml(`${project.midFidelityPrototype.title} screen ${imageIndex + 1}`)}" loading="lazy"></figure>`).join('')}
              </div>
              ${project.midFidelityPrototype.images.length > 1 ? `<div class="concept-carousel-controls"><button type="button" data-carousel-prev aria-label="Previous app screen"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 4 12l6 6M4 12h16"/></svg></button><span aria-live="polite" aria-atomic="true" data-carousel-count>1 / ${project.midFidelityPrototype.images.length}</span><button type="button" data-carousel-next aria-label="Next app screen"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6 6 6-6 6M20 12H4"/></svg></button></div>` : ''}
            </div>
            <div class="concept-copy"><h4>${escapeHtml(project.midFidelityPrototype.title)}</h4><p>${escapeHtml(project.midFidelityPrototype.description)}</p></div>
          </article>
        </div>
      </div>
    </section>` : '';
  const renderUserTestTable = (table) => table ? `
    <div class="research-table-wrap user-test-table-wrap">
      <table class="research-table user-test-table">
        <caption>${escapeHtml(table.caption)}</caption>
        <thead><tr>${table.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join('')}</tr></thead>
        <tbody>${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell).replace(/\n/g, '<br>')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>${table.note ? `<p class="user-test-table-note">${escapeHtml(table.note)}</p>` : ''}
    </div>` : '';
  const renderTestCharts = (title, description, barTitle, barData, pieTitle, pieData) => {
    const total = pieData.reduce((sum, item) => sum + item.value, 0);
    let offset = 0;
    const colors = ['#0f766e', '#ff7868', '#9ec8bb', '#d7e8df'];
    const segments = pieData.map((item, index) => {
      const dash = total ? `${(item.value / total) * 100} ${100 - (item.value / total) * 100}` : '0 100';
      const circle = `<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${colors[index % colors.length]}" stroke-width="7" stroke-dasharray="${dash}" stroke-dashoffset="-${offset}"/>`;
      offset += total ? (item.value / total) * 100 : 0;
      return circle;
    }).join('');
    const max = Math.max(...barData.flatMap((item) => item.values ? item.values.map((seriesItem) => seriesItem.value) : [item.value]), 1);
    const groupedBars = barData.some((item) => item.values);
    const groupedChart = groupedBars ? (() => {
      const width = 640, height = 260, left = 34, right = 12, top = 38, bottom = 22;
      const plotWidth = width - left - right, plotHeight = height - top - bottom;
      const groupWidth = plotWidth / barData.length, barWidth = 12, barGap = 3;
      const seriesLabels = barData[0]?.values?.map((seriesItem) => seriesItem.label) ?? [];
      const legend = seriesLabels.map((label, index) => `<g transform="translate(${left + index * 92},16)"><rect width="9" height="9" rx="2" fill="${colors[index % colors.length]}"/><text x="14" y="8" class="test-svg-legend">${escapeHtml(label)}</text></g>`).join('');
      const grid = [0, 25, 50, 75, 100].map((tick) => {
        const y = top + plotHeight - (tick / 100) * plotHeight;
        return `<g><line x1="${left}" y1="${y}" x2="${width - right}" y2="${y}" class="test-svg-gridline"/><text x="${left - 7}" y="${y + 3}" text-anchor="end" class="test-svg-tick">${tick}</text></g>`;
      }).join('');
      const groups = barData.map((task, taskIndex) => {
        const center = left + (taskIndex + .5) * groupWidth;
        const values = task.values ?? [];
        const bars = values.map((item, userIndex) => {
          const x = center - (values.length * (barWidth + barGap) - barGap) / 2 + userIndex * (barWidth + barGap);
          const barHeight = Math.max(2, (item.value / 100) * plotHeight);
          const y = top + plotHeight - barHeight;
          return `<g><rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" rx="2" fill="${colors[userIndex % colors.length]}"/><text x="${x + barWidth / 2}" y="${y - 4}" text-anchor="middle" class="test-svg-value">${item.value}</text></g>`;
        }).join('');
        return `<g>${bars}</g>`;
      }).join('');
      const aria = barData.map((task) => `${task.label}${task.status ? `, ${task.status}` : ''}: ${(task.values ?? []).map((item) => `${item.label} ${item.value} seconds`).join(', ')}`).join('; ');
      const taskLabels = `<div class="test-task-axis-labels" style="width:100%;box-sizing:border-box;padding-left:${(left / width) * 100}%;padding-right:${(right / width) * 100}%;grid-template-columns:repeat(${barData.length},minmax(0,1fr))">${barData.map((task) => `<span>${escapeHtml(task.label)}${task.status ? `<small>${escapeHtml(task.status)}</small>` : ''}</span>`).join('')}</div>`;
      return `<div class="test-grouped-chart-scroll"><svg class="test-grouped-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(aria)}">${legend}${grid}${groups}</svg>${taskLabels}</div>`;
    })() : '';
    const barRows = groupedBars ? '' : barData.map((item) => `<div class="test-bar-row" role="listitem"><span class="test-bar-label">${escapeHtml(item.label)}</span><span class="test-bar-track"><span class="test-bar-fill" style="width:${Math.max(2, (item.value / max) * 100)}%"></span></span><strong>${escapeHtml(item.display)}</strong></div>`).join('');
    return `<section class="test-chart-section" aria-label="${escapeHtml(title)} charts">
      <h4>${escapeHtml(title)}</h4><p>${escapeHtml(description)}</p>
      <div class="test-chart-grid">
        <figure class="test-chart-card"><figcaption>${escapeHtml(barTitle)}</figcaption>
          ${groupedBars ? groupedChart : `<div class="test-bar-list" role="list">${barRows}</div>`}
        </figure>
        <figure class="test-chart-card"><figcaption>${escapeHtml(pieTitle)}</figcaption>
          <div class="test-pie-layout"><svg class="test-pie" viewBox="0 0 42 42" role="img" aria-label="${escapeHtml(pieData.map((item) => `${item.label}: ${item.value}`).join(', '))}"><circle cx="21" cy="21" r="15.9155" fill="none" stroke="#eaf4ee" stroke-width="7"/>${segments}<text x="21" y="22.5" text-anchor="middle">${total}</text></svg>
            <ul class="test-pie-legend">${pieData.map((item, index) => `<li><span style="--legend-color:${colors[index % colors.length]}"></span>${escapeHtml(item.label)} <strong>${item.value}</strong></li>`).join('')}</ul></div>
        </figure>
      </div>
    </section>`;
  };
  const prototypeTestingTable = {
    caption: 'What we learned from testing',
    headers: ['Area', 'What we learned'],
    rows: [
      ['Robot assembly · Users 3–4', 'Both recognized it as a cleaner. Assembly took 48 seconds on average; one person needed help after fitting the scoop backwards.'],
      ['App controls · Users 1–4', 'Remote cleaning and most everyday tasks were easy to complete. Module controls were hard to find, and schedule editing did not work.'],
      ['Guidance and care', 'People liked the notifications and order confirmations, but wanted larger care guides and clearer labels for the robot and its modules. They also stressed that automation should not replace attentive pet care.'],
    ],
  };
  const appTestingTable = {
    caption: 'How people did with the app tasks',
    headers: ['Task area', 'Result'],
    rows: [
      ['Everyday tasks · Users 1–4', 'People completed 24 of 28 tasks. Most found room cleaning, notifications, refills, care guides, and water levels.'],
      ['Scheduling · Users 1–4', 'No one completed scheduling because a prototype bug prevented the chosen time from being saved. The three recorded attempts averaged 58 seconds.'],
      ['Finding things', 'People checked several places for module controls and care guides. Some also wanted clearer room selection and an easier-to-recognize cleaner icon.'],
    ],
  };
  const nextStepsTable = {
    caption: 'Changes made after testing',
    headers: ['Area', 'Change'],
    rows: [
      ['App navigation', 'Moved scheduling to the Clean page, fixed its controls, added module toggles to My Cleaner, and kept the home icon visible.'],
      ['App information', 'Made the Mess Report and Pet Care Guides larger.'],
      ['Robot assembly', 'Added matching symbols and direction cues, and reshaped the scoop connector so it only fits one way. Step-by-step instructions are still planned.'],
    ],
  };
  const testingCharts = `
    ${renderTestCharts('High-fidelity app · Users 1–4', 'People completed 24 of 28 tasks. The bars show how long each person took.', 'Task time · seconds', [
      { label: 'Start cleaning', values: [{ label: 'User 1', value: 18 }, { label: 'User 2', value: 10 }, { label: 'User 3', value: 9 }, { label: 'User 4', value: 32 }] },
      { label: 'Deactivate module', values: [{ label: 'User 1', value: 46 }, { label: 'User 2', value: 11 }, { label: 'User 3', value: 5 }, { label: 'User 4', value: 21 }] },
      { label: 'Notifications', values: [{ label: 'User 1', value: 6 }, { label: 'User 2', value: 4 }, { label: 'User 3', value: 3 }, { label: 'User 4', value: 3 }] },
      { label: 'Order refills', values: [{ label: 'User 1', value: 15 }, { label: 'User 2', value: 14 }, { label: 'User 3', value: 23 }, { label: 'User 4', value: 22 }] },
      { label: 'Vomit guidance', values: [{ label: 'User 1', value: 45 }, { label: 'User 2', value: 10 }, { label: 'User 3', value: 17 }, { label: 'User 4', value: 22 }] },
      { label: 'Schedule', status: 'Did not work due to a bug', values: [{ label: 'User 1', value: 61 }, { label: 'User 2', value: 20 }, { label: 'User 3', value: 92 }, { label: 'User 4', value: 52 }] },
      { label: 'Water levels', values: [{ label: 'User 1', value: 9 }, { label: 'User 2', value: 5 }, { label: 'User 3', value: 5 }, { label: 'User 4', value: 13 }] },
    ], 'All app task attempts', [{ label: 'Completed', value: 24 }, { label: 'Not completed', value: 4 }])}
    ${renderTestCharts('Physical cleaner assembly · Users 3–4', 'One person assembled it without help. The other needed help turning the scoop around.', 'Assembly time · seconds', [
      { label: 'User 3 · no help', value: 13, display: '13 s' }, { label: 'User 4 · needed help', value: 83, display: '1m 23s' },
    ], 'Assembly support needed', [{ label: 'Without help', value: 1 }, { label: 'Needed help', value: 1 }])}
  `;
  const userTestPhoneMarkup = project.userTestOverview ? `
    <figure class="user-test-app-phone">
      <div class="phone-mockup"><span class="phone-speaker" aria-hidden="true"></span><div class="phone-screen"><img src="${root + escapeHtml(project.pageImage)}" alt="PetSpot companion app home screen shown in its phone frame" loading="lazy"></div></div>
      <figcaption>The PetSpot app prototype used in testing</figcaption>
    </figure>` : '';
  const userTestMarkup = project.userTestOverview ? `
    ${renderUserTestTable(prototypeTestingTable)}
    ${renderUserTestTable(appTestingTable)}
    ${testingCharts}
    ${renderUserTestTable(nextStepsTable)}` : '';
  const finalDesignConceptMarkup = project.finalDesignConcept ? `
    <section class="concept-phase final-design-3d" aria-label="Physical concept">
      <h3>Physical concept</h3>
      <p class="final-design-3d-intro">${escapeHtml(project.finalDesignConcept.introduction)}</p>
      <article class="concept-card final-design-3d-card">
        <div class="concept-carousel" role="group" aria-label="PetSpot 3D concept photos" data-concept-carousel>
          <div class="concept-carousel-slides">${project.finalDesignConcept.images.map((image, imageIndex) => `
            <figure${imageIndex ? ' hidden' : ''}><img src="${root + escapeHtml(image)}" alt="PetSpot 3D concept view ${imageIndex + 1}" loading="lazy"></figure>`).join('')}
          </div>
          ${project.finalDesignConcept.images.length > 1 ? `<div class="concept-carousel-controls"><button type="button" data-carousel-prev aria-label="Previous 3D concept photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 4 12l6 6M4 12h16"/></svg></button><span aria-live="polite" aria-atomic="true" data-carousel-count>1 / ${project.finalDesignConcept.images.length}</span><button type="button" data-carousel-next aria-label="Next 3D concept photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6 6 6-6 6M20 12H4"/></svg></button></div>` : ''}
        </div>
        <div class="concept-copy">
          <h4>${escapeHtml(project.finalDesignConcept.title)}</h4>
          <p>${escapeHtml(project.finalDesignConcept.description)}</p>
          ${project.finalDesignConcept.individualPartImages?.length ? `<details class="concept-more">
            <summary>See the individual parts</summary>
            <p>More views of the cleaner’s individual components.</p>
            <div class="concept-carousel" role="group" aria-label="PetSpot individual part images" data-concept-carousel>
              <div class="concept-carousel-slides">${project.finalDesignConcept.individualPartImages.map((image, imageIndex) => `
                <figure${imageIndex ? ' hidden' : ''}><img src="${root + escapeHtml(image)}" alt="PetSpot individual part view ${imageIndex + 1}" loading="lazy"></figure>`).join('')}
              </div>
              <div class="concept-carousel-controls"><button type="button" data-carousel-prev aria-label="Previous individual part image"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 4 12l6 6M4 12h16"/></svg></button><span aria-live="polite" aria-atomic="true" data-carousel-count>1 / ${project.finalDesignConcept.individualPartImages.length}</span><button type="button" data-carousel-next aria-label="Next individual part image"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6 6 6-6 6M20 12H4"/></svg></button></div>
            </div>
          </details>` : ''}
        </div>
      </article>
      ${project.finalDesignConcept.printedPrototypeImages?.length ? `<article class="concept-card printed-prototype-card">
        <div class="concept-carousel" role="group" aria-label="Photos of the 3D-printed PetSpot prototype" data-concept-carousel>
          <div class="concept-carousel-slides">${project.finalDesignConcept.printedPrototypeImages.map((image, imageIndex) => `
            <figure${imageIndex ? ' hidden' : ''}><img src="${root + escapeHtml(image)}" alt="3D-printed PetSpot prototype photo ${imageIndex + 1}" loading="lazy"></figure>`).join('')}
          </div>
          <div class="concept-carousel-controls"><button type="button" data-carousel-prev aria-label="Previous printed prototype photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6 4 12l6 6M4 12h16"/></svg></button><span aria-live="polite" aria-atomic="true" data-carousel-count>1 / ${project.finalDesignConcept.printedPrototypeImages.length}</span><button type="button" data-carousel-next aria-label="Next printed prototype photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6 6 6-6 6M20 12H4"/></svg></button></div>
        </div>
        <div class="concept-copy"><h4>3D-printed prototype</h4><p>Photos of the assembled prototype and its printed parts.</p></div>
      </article>` : ''}
    </section>` : '';
  const renderCaseHighlight = (label, content, className = '') => `
    <aside class="case-highlight ${className}" aria-label="${escapeHtml(label)}">
      <span class="case-highlight-label">${escapeHtml(label)}</span>
      ${content}
    </aside>`;
  const researchMarkup = isPetSpot ? `
    <h3 class="research-subheading">Primary research</h3>
    <p>${escapeHtml(project.interviews)}</p>
    ${project.interviewQuotes?.length ? `<h3 class="research-subheading">Interview excerpts</h3><div class="interview-quotes">${project.interviewQuotes.map(({ quote, source }) => `<blockquote><p>“${escapeHtml(quote)}” <cite>— ${escapeHtml(source)}</cite></p></blockquote>`).join('')}</div>` : ''}
    <h3 class="research-subheading">Secondary research</h3>
    <p>${escapeHtml(project.research)}</p>
    ${renderCaseHighlight('Research takeaway', '<p>Make cleanup easier while keeping the pet’s health and care in view.</p>')}
    ${project.researchSources?.length ? `<h3 class="research-subheading">Research articles</h3>${researchTable}` : researchTable}
    <div class="research-data-grid" aria-label="Secondary research findings">
      <figure class="research-data-card">
        <figcaption><span class="research-data-label">Dog house-soiling</span><strong>About 1 in 5</strong><span>dogs are estimated to experience house-soiling issues.</span></figcaption>
        <div class="research-data-track" role="img" aria-label="About 20 percent of pet dogs are estimated to have house-soiling issues"><span style="width:20%"></span></div>
        <div class="research-data-scale"><span>0%</span><span>20%</span><span>100%</span></div>
        <small>Estimate from <a href="https://todaysveterinarypractice.com/behavior/canine-house-soiling-back-basics" target="_blank" rel="noopener noreferrer">Ballantyne (2017)</a>.</small>
      </figure>
      <figure class="research-data-card">
        <figcaption><span class="research-data-label">Shelter relinquishment records</span><strong>2,836 records</strong><span>from one U.S. open-admission shelter.</span></figcaption>
        <div class="research-data-metrics">
          <div><span>Reasons recorded as behavior-related</span><strong>28%</strong><i role="img" aria-label="28 percent" style="--research-value:28%"><b></b></i></div>
          <div><span>Behavior-related reasons involving soiling</span><strong>13%</strong><i role="img" aria-label="13 percent" style="--research-value:13%"><b></b></i></div>
        </div>
        <small>Of all recorded reasons, 28% were behavior-related. Of those behavior-related reasons, 13% involved soiling. Source: <a href="https://www.mdpi.com/2076-2615/14/17/2606" target="_blank" rel="noopener noreferrer">Kisley, Chung &amp; Levitt (2024)</a>.</small>
      </figure>
    </div>
    ${project.existingProducts?.length ? `<h3 class="research-subheading">Existing products</h3><p>${escapeHtml(project.existingProductsIntro)}</p>${existingProductsTable}` : ''}` : '';
  const referencesAppendix = project.referenceSections?.length ? `
    <section class="references-appendix" id="references-appendix" aria-labelledby="references-appendix-title">
      <span class="case-section-number">APPENDIX</span>
      <h2 id="references-appendix-title">References</h2>
    <p>Here are the sources behind the research, design, and testing. Repeated links are listed once.</p>
      <div class="references-appendix-grid">${project.referenceSections.map((section) => `
        <section class="references-appendix-group" aria-label="${escapeHtml(section.title)}">
          <h3>${escapeHtml(section.title)}</h3>
          <ul>${section.items.map((item) => `<li><a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} ↗</a><p>${escapeHtml(item.description)}</p></li>`).join('')}</ul>
        </section>`).join('')}
      </div>
    </section>` : '';
  const petspotAppConcept = isPetSpot ? `
    <section class="petspot-app-concept" aria-labelledby="petspot-app-concept-title">
      <div class="petspot-app-concept-heading">
        <h3 id="petspot-app-concept-title">Interactive app concept</h3>
        <p>Try the PetSpot app concept: start a cleanup, manage modules, browse supplies, and find care guides. This is a demo, so it does not connect to a robot or take payments.</p>
      </div>
      <div class="petspot-app-concept-layout">
        <div class="petspot-app-preview">
        <div class="petspot-app-device" data-petspot-app role="region" aria-label="Interactive PetSpot app prototype">
          <div class="petspot-app-screen-frame">
          <div class="petspot-app-statusbar"><span>9:41</span><span aria-hidden="true">● ● ● ▰</span></div>
          <header class="petspot-app-topbar"><button type="button" data-app-nav="home" aria-label="Go to PetSpot home">PetSpot<span class="petspot-app-mark" aria-hidden="true">●</span></button><span class="petspot-app-connected"><i></i> Spot online</span></header>
          <div class="petspot-app-page-title"><p data-app-eyebrow>HOME BASE</p><h4 data-app-heading>Good evening, Tim</h4></div>
          <div class="petspot-app-pages">
            <section data-app-screen="home" class="petspot-app-screen">
              <article class="petspot-app-status-card petspot-app-home-robot">
                <div class="petspot-app-home-robot-art" aria-hidden="true"><span class="petspot-app-home-robot-mark"><i></i></span><span class="petspot-app-home-dock"></span></div>
                <div class="petspot-app-home-robot-info">
                  <small>Spot · PetSpot Cleaner</small><strong data-home-cleaner-status>Docked · Charging</strong>
                  <span class="petspot-app-home-battery">ϟ&nbsp; 86% · Last clean 2:14 PM</span>
                  <span class="petspot-app-home-battery-track" role="progressbar" aria-label="Battery charge" aria-valuemin="0" aria-valuemax="100" aria-valuenow="86"><i></i></span>
                  <div class="petspot-app-home-actions"><button type="button" class="petspot-app-primary" data-app-nav="clean">Start a clean</button><button type="button" class="petspot-app-home-edit" data-app-nav="my-cleaner">Edit</button></div>
                </div>
              </article>
              <article class="petspot-app-home-base">
                <div class="petspot-app-home-base-heading"><h5>Home base</h5><span>1 needs attention</span></div>
                <div class="petspot-app-home-supplies">
                  <div class="petspot-app-home-supply">
                    <span class="petspot-app-home-ring" role="img" aria-label="Fresh water: 72 percent remaining" style="--ring-progress:72%;--ring-color:#43a8df"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5S6.5 10 6.5 14a5.5 5.5 0 0 0 11 0c0-4-5.5-10.5-5.5-10.5Z"/></svg></span>
                    <strong>72%</strong><small>Fresh water</small>
                  </div>
                  <div class="petspot-app-home-supply">
                    <span class="petspot-app-home-ring" role="img" aria-label="Poop bags: 3 left, running low" style="--ring-progress:16%;--ring-color:#ff7868"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7h8l1.5 13h-11L8 7Zm2-3h4l1 3H9l1-3Z"/><path d="M10 10v7m4-7v7"/></svg></span>
                    <strong>3 left</strong><small>Poop bags</small>
                  </div>
                  <div class="petspot-app-home-supply">
                    <span class="petspot-app-home-ring" role="img" aria-label="Liner roll: 60 percent remaining" style="--ring-progress:60%;--ring-color:#34c994"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/></svg></span>
                    <strong>60%</strong><small>Liner roll</small>
                  </div>
                </div>
              </article>
              <div class="petspot-app-quick-grid"><button type="button" data-app-nav="mess-report"><span class="petspot-app-icon">↗</span><strong>Mess report</strong><small>7 found this week</small></button><button type="button" data-app-nav="care-guides"><span class="petspot-app-icon">＋</span><strong>Pet care guides</strong><small>Cleaning how-tos</small></button></div>
            </section>

            <section data-app-screen="clean" class="petspot-app-screen" hidden>
              <div class="petspot-app-segmented" role="group" aria-label="Cleaning mode"><button type="button" data-clean-mode="spot">Spot clean</button><button type="button" data-clean-mode="rooms" aria-pressed="true">By room</button><button type="button" data-clean-mode="whole">Whole home</button></div>
              <p class="petspot-app-section-label">CHOOSE ROOMS</p>
              <div class="petspot-app-room-map" role="group" aria-label="Choose rooms to clean">
                <button type="button" data-room="Living room" aria-pressed="true"><span>Living room</span><small>Mess found</small></button><button type="button" data-room="Kitchen" aria-pressed="false"><span>Kitchen</span><small>Clear</small></button><button type="button" data-room="Bedroom" aria-pressed="false"><span>Bedroom</span><small>Mess found</small></button><button type="button" data-room="Hall &amp; bath" aria-pressed="false"><span>Hall &amp; bath</span><small>Clear</small></button>
              </div>
              <div class="petspot-app-map-legend"><span><i class="is-dock"></i>Dock</span><span><i class="is-found"></i>Mess found</span><span><i class="is-cleaned"></i>Cleaned</span></div>
              <article class="petspot-app-schedule-card"><div><strong>Scheduled cleaning</strong><small>Auto-run every day</small></div><button type="button" class="petspot-app-switch is-on" data-app-toggle="auto-run" aria-label="Toggle automatic cleaning" aria-pressed="true"><i></i></button><div class="petspot-app-time-fields"><label>Start<input type="time" data-time-start value="08:00"></label><span>to</span><label>End<input type="time" data-time-end value="19:00"></label></div><button type="button" class="petspot-app-text-button" data-app-action="save-schedule">Save schedule</button></article>
              <p class="petspot-app-clean-status" data-clean-status hidden></p><button type="button" class="petspot-app-primary" data-app-action="start-clean">Clean up now</button>
            </section>

            <section data-app-screen="my-cleaner" class="petspot-app-screen" hidden>
              <article class="petspot-app-status-card"><div class="petspot-app-card-heading"><div><small>ROBOT STATUS</small><h5 data-robot-status>Not cleaning</h5></div><button type="button" class="petspot-app-switch is-on" data-app-toggle="robot-power" aria-label="Turn Spot on or off" aria-pressed="true"><i></i></button></div><div class="petspot-app-mini-robot"><span class="petspot-app-robot-dot"></span><span>Docked</span><strong>8 AM – 7 PM</strong></div></article>
              <div class="petspot-app-segmented petspot-app-cleaner-tabs" role="group" aria-label="Cleaner details"><button type="button" data-cleaner-tab="robot" aria-pressed="true">Robot</button><button type="button" data-cleaner-tab="base">Base</button><button type="button" data-cleaner-tab="modules">Modules</button></div>
              <div data-cleaner-panel="robot" class="petspot-app-cleaner-panel"><div class="petspot-app-data-row"><span>Battery</span><strong>86%</strong></div><div class="petspot-app-data-row"><span>Last clean</span><strong>Today · Living room</strong></div><div class="petspot-app-info-card"><strong>Drive system</strong><small>Swap wheels for tread on rugs and rough floors.</small></div></div>
              <div data-cleaner-panel="base" class="petspot-app-cleaner-panel" hidden><div class="petspot-app-data-row"><span>Fresh water tank</span><button type="button" data-app-action="refill-water">Refilled</button></div><div class="petspot-app-data-row"><span>Waste bags</span><strong>3 of 20 left</strong></div><div class="petspot-app-info-card"><strong>Charging dock</strong><small>Connected · Wi-Fi strong. Empties and refills after each clean.</small></div></div>
              <div data-cleaner-panel="modules" class="petspot-app-cleaner-panel" hidden><p class="petspot-app-section-label">MODULE CONTROLS</p><div class="petspot-app-module-row"><span><strong>Hair module</strong><small>Installed · 70% life left</small></span><button type="button" class="petspot-app-switch is-on" data-module-toggle="Hair module" aria-label="Toggle hair module" aria-pressed="true"><i></i></button></div><div class="petspot-app-module-row"><span><strong>Sanitation module</strong><small>Installed · 92% life left</small></span><button type="button" class="petspot-app-switch is-on" data-module-toggle="Sanitation module" aria-label="Toggle sanitation module" aria-pressed="true"><i></i></button></div><div class="petspot-app-module-row"><span><strong>Carpet brush</strong><small>Replace soon · 18% life left</small></span><button type="button" class="petspot-app-switch" data-module-toggle="Carpet brush" aria-label="Toggle carpet brush module" aria-pressed="false"><i></i></button></div></div>
            </section>

            <section data-app-screen="shop" class="petspot-app-screen" hidden>
              <div class="petspot-app-segmented" role="group" aria-label="Shop category"><button type="button" data-shop-category="Modules" aria-pressed="true">Modules</button><button type="button" data-shop-category="Refills">Refills</button></div>
              <div class="petspot-app-product-grid" data-product-list="Modules"><article><span class="petspot-app-product-icon">✳</span><strong>Hair module</strong><small>Lifts pet hair from carpets and floors</small><b>$34.99</b><button type="button" data-add-item="Hair module">Add</button></article><article><span class="petspot-app-product-icon">✳</span><strong>Sanitation module</strong><small>Helps sanitize after a mess</small><b>$39.99</b><button type="button" data-add-item="Sanitation module">Add</button></article><article><span class="petspot-app-product-icon">✳</span><strong>Carpet brush</strong><small>Deep clean for rugs and carpet</small><b>$29.99</b><button type="button" data-add-item="Carpet brush">Add</button></article><article><span class="petspot-app-product-icon">✳</span><strong>Tread kit</strong><small>Swap wheels for extra grip</small><b>$44.99</b><button type="button" data-add-item="Tread kit">Add</button></article></div>
              <div class="petspot-app-product-grid" data-product-list="Refills" hidden><article><span class="petspot-app-product-icon">＋</span><strong>Poop bags · 60 ct</strong><small>Compostable bags for the base</small><b>$12.99</b><button type="button" data-add-item="Poop bags">Add</button></article><article><span class="petspot-app-product-icon">＋</span><strong>Biodegradable liners</strong><small>Fresh liners for the robot</small><b>$14.99</b><button type="button" data-add-item="Liners">Add</button></article><article><span class="petspot-app-product-icon">＋</span><strong>Pet-safe solution</strong><small>Enzyme cleaner for urine and vomit</small><b>$16.99</b><button type="button" data-add-item="Pet-safe solution">Add</button></article><article><span class="petspot-app-product-icon">＋</span><strong>Tank filter · 2 pack</strong><small>Keeps the water tank fresh</small><b>$9.99</b><button type="button" data-add-item="Tank filter">Add</button></article></div>
              <button type="button" class="petspot-app-primary" data-app-nav="cart">View cart <span data-cart-badge>0</span></button>
            </section>

            <section data-app-screen="settings" class="petspot-app-screen" hidden>
              <article class="petspot-app-setting-row"><span><strong>Auto run</strong><small>Clean on a schedule</small></span><button type="button" class="petspot-app-switch is-on" data-app-toggle="auto-run" aria-label="Toggle auto run" aria-pressed="true"><i></i></button></article>
              <div class="petspot-app-info-card"><strong>Schedule</strong><small>Set cleaning times on the Clean page.</small><button type="button" data-app-nav="clean">Edit schedule →</button></div>
              <p class="petspot-app-section-label">ALERTS</p><div class="petspot-app-setting-row"><span><strong>Low water or bags</strong><small>Get a reminder when supplies run low</small></span><button type="button" class="petspot-app-switch is-on" data-app-toggle="low-alerts" aria-label="Toggle low supply alerts" aria-pressed="true"><i></i></button></div><div class="petspot-app-setting-row"><span><strong>Mess found</strong><small>Get notified when Spot needs help</small></span><button type="button" class="petspot-app-switch is-on" data-app-toggle="mess-alerts" aria-label="Toggle mess alerts" aria-pressed="true"><i></i></button></div><div class="petspot-app-setting-row"><span><strong>Walk reminders</strong><small>Support your pet’s daily routine</small></span><button type="button" class="petspot-app-switch" data-app-toggle="walk-alerts" aria-label="Toggle walk reminders" aria-pressed="false"><i></i></button></div>
            </section>

            <section data-app-screen="care-guides" class="petspot-app-screen" hidden>
              <p class="petspot-app-section-label">CLEANING HOW-TOS</p><div class="petspot-app-guide-filters" role="group" aria-label="Filter care guides"><button type="button" data-guide-filter="All" aria-pressed="true">All</button><button type="button" data-guide-filter="Pee">Pee</button><button type="button" data-guide-filter="Vomit">Vomit</button><button type="button" data-guide-filter="Digestive">Digestive</button><button type="button" data-guide-filter="Hair">Hair</button></div><article class="petspot-app-guide-card"><span class="petspot-app-icon">↗</span><div><small>4 MIN · MOST COMMON</small><h5 data-guide-heading>Vomit on carpet</h5><ol data-guide-steps><li>Lift off solids with a paper towel or scoop.</li><li>Blot the spot. Don’t rub it deeper into the carpet.</li><li>Apply an enzyme pet cleaner. Keep it damp, not soaked.</li><li>Repeated vomiting? Call your vet.</li></ol></div></article><p class="petspot-app-guide-note">These guides offer general tips. If you’re worried about your pet’s health, check with your vet.</p></section>

            <section data-app-screen="mess-report" class="petspot-app-screen" hidden><div class="petspot-app-stat-grid"><article><strong>7</strong><small>Found this week</small></article><article><strong>6</strong><small>Cleaned by Spot</small></article><article><strong>4.5/5</strong><small>Your rating</small></article></div><p class="petspot-app-section-label">RECENT MESS REPORTS</p><div class="petspot-app-report-row"><span>◉</span><div><strong>Vomit · Carpet</strong><small>Bedroom · Today, 9:42 AM</small></div><b>Needs you</b></div><div class="petspot-app-report-row"><span>◉</span><div><strong>Pee · Hardwood</strong><small>Kitchen · Yesterday, 11:05 AM</small></div><b class="is-done">Cleaned</b></div><div class="petspot-app-report-row"><span>◉</span><div><strong>Pet hair · Rug</strong><small>Living room · Yesterday</small></div><b class="is-done">Cleaned</b></div><button type="button" class="petspot-app-primary" data-app-nav="clean">Clean a mess</button></section>

            <section data-app-screen="cart" class="petspot-app-screen" hidden><p class="petspot-app-section-label">YOUR CART</p><div data-cart-items class="petspot-app-cart-items"><div class="petspot-app-empty-cart"><span>⌑</span><strong>Your cart is empty</strong><small>Add modules or refills from the Shop.</small><button type="button" class="petspot-app-text-button" data-app-nav="shop">Browse the shop</button></div></div><div class="petspot-app-cart-total" data-cart-total hidden><span>Prototype total</span><strong data-cart-total-value>$0.00</strong></div><p class="petspot-app-checkout-note">Prototype checkout. No payment or personal information needed.</p><button type="button" class="petspot-app-primary" data-app-action="checkout" disabled>Place order</button></section>

            <section data-app-screen="order-confirmed" class="petspot-app-screen petspot-app-order" hidden><span class="petspot-app-order-check">✓</span><p class="petspot-app-section-label">ORDER CONFIRMED</p><h5>Order placed!</h5><p>Thanks! Spot’s supplies are on the way.</p><div class="petspot-app-info-card"><span>Order number</span><strong>PS-20481</strong><small>Spot will remind you when it’s time to reorder.</small></div><button type="button" class="petspot-app-primary" data-app-nav="home">Back to home</button><button type="button" class="petspot-app-text-button" data-app-nav="shop">Keep shopping</button></section>
          </div>
          <nav class="petspot-app-bottom-nav" aria-label="PetSpot app navigation"><button type="button" data-app-nav="home" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10.5 8.5-7 8.5 7v10h-6v-6h-5v6h-6z"/></svg><span>Home</span></button><button type="button" data-app-nav="my-cleaner" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.3"/><path d="M12 3.5v2M3.5 12h2M18.5 12h2"/></svg><span>My Cleaner</span></button><button type="button" class="is-clean-tab" data-app-nav="clean" aria-pressed="false" aria-label="Clean"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5L10 13l-6.5-2L10 9zM19 2v4M17 4h4M5 17v4M3 19h4"/></svg><span>Clean</span></button><button type="button" data-app-nav="shop" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 3.5h2l2.4 11.2a2 2 0 0 0 2 1.6h9.5a2 2 0 0 0 1.9-1.5L22 8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg><span>Shop</span></button><button type="button" data-app-nav="settings" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="1.8"/><circle cx="16" cy="12" r="1.8"/><circle cx="10" cy="18" r="1.8"/></svg><span>Settings</span></button></nav>
          <div class="petspot-app-home-indicator" aria-hidden="true"><i></i></div>
          <div class="petspot-app-toast" role="status" aria-live="polite" hidden></div>
          </div>
        </div>
        </div>
        <aside class="petspot-app-concept-notes"><span class="petspot-app-note-label">TRY THE APP</span><h4>Everyday pet care, in one place.</h4><p>The app brings cleaning controls, modules, supplies, and care guides together.</p><ul><li>Choose rooms and set a cleaning schedule.</li><li>Manage modules from My Cleaner.</li><li>Browse supplies and try a sample checkout.</li><li>Read mess reports and care guides.</li></ul></aside>
      </div>
    </section>` : '';
  return innerPage(`projects / ${escapeHtml(project.id)}`, hasPageImage ? null : escapeHtml(project.title), `
    ${hero}
    ${project.sample ? '<p class="sample-note">Sample case study · replace these prompts with your project details</p>' : ''}
    <div class="case-study-layout">
      <nav class="case-nav" aria-label="Case study sections">${caseSections.map(([id, title]) => isPetSpot ? `<div class="case-nav-group"><a href="#${id}">${escapeHtml(title)}</a></div>` : `<a href="#${id}">${escapeHtml(title)}</a>`).join('')}${referencesAppendix ? (isPetSpot ? '<div class="case-nav-group"><a href="#references-appendix">Appendix</a></div>' : '<a href="#references-appendix">Appendix</a>') : ''}</nav>
      <div class="case-sections">${caseSections.map(([id, title, body], index) => `
        <section class="case-section" id="${id}" aria-labelledby="case-title-${index}">
          <span class="case-section-number">${String(index + 1).padStart(2, '0')}</span>
          <div>
            <h2 id="case-title-${index}">${escapeHtml(title)}</h2>
            ${id === 'introduction' && project.introQuestion ? `<div class="petspot-intro-story"><p class="petspot-intro-context">${escapeHtml(body)}</p><div class="petspot-intro-question-card"><p class="case-intro-prompt">That led us to ask:</p><p class="case-intro-question">${escapeHtml(project.introQuestion)}</p></div></div>`
              : id === 'research' && isPetSpot ? researchMarkup
                : id === 'research' ? `<p>${escapeHtml(body)}</p>${project.researchSources?.length ? `<h3 class="research-subheading">Research articles</h3>${researchTable}` : researchTable}${project.existingProducts?.length ? `<h3 class="research-subheading">Existing products</h3><p>${escapeHtml(project.existingProductsIntro)}</p>${existingProductsTable}` : ''}`
                : id === 'interviews' && project.interviewQuotes?.length ? `<p>${escapeHtml(body)}</p><h3 class="research-subheading">Selected excerpts from written interview notes</h3><div class="interview-quotes">${project.interviewQuotes.map(({ quote, source }) => `<blockquote><p>“${escapeHtml(quote)}” <cite>— ${escapeHtml(source)}</cite></p></blockquote>`).join('')}</div>`
                    : id === 'user-tests' && project.userTestCases?.length ? `<div class="user-test-intro-layout"><p>${escapeHtml(body)}</p>${isPetSpot ? `<div class="user-test-overview-layout">${renderCaseHighlight('Testing snapshot', '<div class="case-highlight-metrics"><div><strong>24/28</strong><span>app task attempts completed</span></div><div><strong>0/4</strong><span>participants completed scheduling because a prototype bug blocked the task</span></div></div>', 'case-highlight-stats')}${userTestPhoneMarkup}</div>` : userTestPhoneMarkup}</div>${userTestMarkup}`
                    : id === 'prototyping' && project.conceptIterations?.length ? `${conceptIterations}${midFidelityPrototype}`
                      : id === 'final-design' && project.finalDesignConcept ? `<p>${escapeHtml(body)}</p>${petspotAppConcept}${finalDesignConceptMarkup}`
                        : id === 'insight' && isPetSpot ? `<p>${escapeHtml(body)}</p>${renderCaseHighlight('Core insight', '<p>Not all messes are the same, and pets require specific treatment to take care of.</p>')}<figure class="insight-image"><img src="${root}Image%20Board%20optimized.webp" alt="PetSpot image board showing visual references and inspiration for the cleaner robot concept" loading="lazy"><figcaption>We gathered examples of pet-related challenges here as we explored which problem to focus on.</figcaption></figure>`
                          : id === 'opportunity' && isPetSpot ? `<p>${escapeHtml(body)}</p>${renderCaseHighlight('Design direction', '<p>Make cleanup easier and give owners clear advice when they need it.</p>')}`
                            : `<p>${escapeHtml(body)}</p>`}
          </div>
        </section>`).join('')}</div>
    </div>
    ${referencesAppendix}`);
}

const pages = { home, about, resume, project: projectPage };
document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div id="top">${navigation()}</div>
  <main id="main" tabindex="-1">${pages[page]()}</main>
  ${footer()}`;

const caseNav = document.querySelector('.case-nav');
const isPetSpotCaseStudy = page === 'project' && new URLSearchParams(window.location.search).get('id') === 'petspot-cleaner-robot';
if (caseNav && isPetSpotCaseStudy) {
  document.querySelectorAll('.case-section').forEach((section) => {
    const parentLink = [...caseNav.querySelectorAll(':scope > .case-nav-group > a')]
      .find((link) => link.hash === `#${section.id}`);
    if (!parentLink) return;

    const group = parentLink.parentElement;
    const subnav = document.createElement('div');
    subnav.className = 'case-nav-subitems';
    const subnavContent = document.createElement('div');
    subnavContent.className = 'case-nav-subitems-content';

    section.querySelectorAll('h3, h4').forEach((heading) => {
      if (heading.closest('.petspot-app-device')) return;
      if (!heading.id) {
        const slug = heading.textContent.trim().toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'subsection';
        const baseId = `${section.id}-${slug}`;
        let headingId = baseId;
        let suffix = 2;
        while (document.getElementById(headingId)) headingId = `${baseId}-${suffix++}`;
        heading.id = headingId;
      }

      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent.trim();
      subnavContent.append(link);
    });

    if (subnavContent.childElementCount) {
      subnav.append(subnavContent);
      group.append(subnav);
    }
  });
}

if (page !== 'project') {
  const pageTitles = { home: 'Work', about: 'About', resume: 'Resume' };
  document.title = `${pageTitles[page]} | ${profile.name}`;
}

if (page === 'project' && new URLSearchParams(window.location.search).get('id') === 'petspot-cleaner-robot') {
  document.body.classList.add('petspot-theme');
  document.querySelectorAll('[data-concept-carousel]').forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.concept-carousel-slides figure')];
    const count = carousel.querySelector('[data-carousel-count]');
    let current = 0;
    let requested = 0;
    let transitionId = 0;
    let fallbackTimer;
    const controls = [...carousel.querySelectorAll('[data-carousel-prev], [data-carousel-next]')];
    const preload = (index) => {
      const image = slides[(index + slides.length) % slides.length]?.querySelector('img');
      if (!image) return;
      image.loading = 'eager';
      image.fetchPriority = 'low';
      if (!image.complete) image.decode().catch(() => {});
    };
    const preloadNeighbors = (index) => {
      preload(index + 1);
      preload(index - 1);
    };
    const show = (index, direction) => {
      requested = (index + slides.length) % slides.length;
      if (requested === current) return;
      const requestId = ++transitionId;
      const nextSlide = slides[requested];
      const nextImage = nextSlide.querySelector('img');
      nextImage.loading = 'eager';
      const reveal = () => {
        if (requestId !== transitionId) return;
        const previousSlide = slides[current];
        const previousImage = previousSlide.querySelector('img');
        current = requested;
        nextSlide.hidden = false;
        count.textContent = `${current + 1} / ${slides.length}`;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          previousSlide.hidden = true;
          return;
        }
        controls.forEach((button) => { button.disabled = true; });
        nextImage.classList.remove('is-entering');
        previousImage.classList.remove('is-leaving');
        nextImage.dataset.direction = direction;
        previousImage.dataset.direction = direction;
        void nextImage.offsetWidth;
        nextImage.classList.add('is-entering');
        previousImage.classList.add('is-leaving');
        preloadNeighbors(current);
        const finish = () => {
          window.clearTimeout(fallbackTimer);
          previousSlide.hidden = true;
          nextImage.classList.remove('is-entering');
          previousImage.classList.remove('is-leaving');
          controls.forEach((button) => { button.disabled = false; });
        };
        nextImage.addEventListener('animationend', finish, { once: true });
        fallbackTimer = window.setTimeout(finish, 520);
      };
      if (nextImage.complete && nextImage.naturalWidth > 0) reveal();
      else nextImage.decode().then(reveal).catch(reveal);
    };
    const collapsedDetails = carousel.closest('details:not([open])');
    if (collapsedDetails) collapsedDetails.addEventListener('toggle', () => {
      if (collapsedDetails.open) preloadNeighbors(current);
    });
    else preloadNeighbors(current);
    carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => show(requested - 1, 'previous'));
    carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => show(requested + 1, 'next'));
  });
  const app = document.querySelector('[data-petspot-app]');
  if (app) {
    const appFrame = app.querySelector('.petspot-app-screen-frame');
    const resizeAppFrame = () => {
      appFrame.style.setProperty('--petspot-screen-scale', String(app.getBoundingClientRect().width / 390));
    };
    resizeAppFrame();
    if ('ResizeObserver' in window) new ResizeObserver(resizeAppFrame).observe(app);
    else window.addEventListener('resize', resizeAppFrame);
    const state = {
      screen: 'home', mode: 'rooms', selectedRooms: new Set(['Living room']), cleanerTab: 'robot',
      shopCategory: 'Modules', cart: new Map(), cleaning: false,
      toggles: { 'auto-run': true, 'robot-power': true, 'low-alerts': true, 'mess-alerts': true, 'walk-alerts': false },
      modules: { 'Hair module': true, 'Sanitation module': true, 'Carpet brush': false },
    };
    const productPrices = {
      'Hair module': 34.99, 'Sanitation module': 39.99, 'Carpet brush': 29.99, 'Tread kit': 44.99,
      'Poop bags': 12.99, Liners: 14.99, 'Pet-safe solution': 16.99, 'Tank filter': 9.99,
    };
    let toastTimer;
    const showToast = (message) => {
      const toast = app.querySelector('.petspot-app-toast');
      toast.textContent = message;
      toast.hidden = false;
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => { toast.hidden = true; }, 2600);
    };
    const showScreen = (screen) => {
      state.screen = screen;
      app.querySelectorAll('[data-app-screen]').forEach((panel) => { panel.hidden = panel.dataset.appScreen !== screen; });
      const heading = app.querySelector('[data-app-heading]');
      const eyebrow = app.querySelector('[data-app-eyebrow]');
      const titles = {
        home: ['Good evening, Tim', 'HOME BASE'], clean: ['Clean', 'CLEANING'],
        'my-cleaner': ['My Cleaner', 'YOUR PETSPOT'], shop: ['Shop', 'SUPPLIES'],
        settings: ['Settings', 'PREFERENCES'], 'care-guides': ['Pet care guides', 'CLEANING HOW-TOS'],
        'mess-report': ['Mess report', 'CLEANING HISTORY'], cart: ['Cart', 'SHOPPING'],
        'order-confirmed': ['Order placed!', 'ORDER CONFIRMED'],
      };
      [heading.textContent, eyebrow.textContent] = titles[screen] || titles.home;
      const activeTab = ['care-guides', 'mess-report', 'order-confirmed'].includes(screen) ? 'home' : screen === 'cart' ? 'shop' : screen;
      app.querySelectorAll('[data-app-nav]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.appNav === activeTab));
      });
    };
    const updateCart = () => {
      const quantity = [...state.cart.values()].reduce((sum, count) => sum + count, 0);
      const total = [...state.cart.entries()].reduce((sum, [name, count]) => sum + (productPrices[name] || 0) * count, 0);
      const badge = app.querySelector('[data-cart-badge]');
      badge.textContent = String(quantity);
      const items = app.querySelector('[data-cart-items]');
      const totalBox = app.querySelector('[data-cart-total]');
      const checkout = app.querySelector('[data-app-action="checkout"]');
      if (!quantity) {
        items.innerHTML = '<div class="petspot-app-empty-cart"><span>⌑</span><strong>Your cart is empty</strong><small>Add modules or refills from the Shop.</small><button type="button" class="petspot-app-text-button" data-app-nav="shop">Browse the shop</button></div>';
        totalBox.hidden = true;
        checkout.disabled = true;
      } else {
        items.innerHTML = [...state.cart.entries()].map(([name, count]) => `<div class="petspot-app-cart-line"><span>${name} × ${count}</span><strong>$${((productPrices[name] || 0) * count).toFixed(2)}</strong><button type="button" data-remove-item="${name}">Remove</button></div>`).join('');
        totalBox.hidden = false;
        app.querySelector('[data-cart-total-value]').textContent = `$${total.toFixed(2)}`;
        checkout.disabled = false;
      }
    };
    const setRoomSelection = () => {
      app.querySelectorAll('[data-room]').forEach((button) => {
        button.setAttribute('aria-pressed', String(state.selectedRooms.has(button.dataset.room)));
      });
    };
    const formatTime = (value) => {
      if (!value) return '';
      const [hourText, minute] = value.split(':');
      const hour = Number(hourText);
      return `${hour % 12 || 12}:${minute} ${hour >= 12 ? 'PM' : 'AM'}`;
    };
    const guideContent = {
      All: ['Vomit on carpet', ['Lift off any solids with a paper towel or scoop.', 'Blot the spot. Don’t rub it deeper into the carpet.', 'Apply an enzyme pet cleaner. Keep it damp, not soaked.', 'Repeated vomiting? Call your vet.']],
      Pee: ['Pee on carpet or fabric', ['Blot up as much liquid as you can.', 'Use an enzyme pet cleaner according to its directions.', 'Let the area dry fully before your pet returns.', 'Recurring accidents may need veterinary advice.']],
      Vomit: ['Vomit on carpet', ['Lift off any solids with a paper towel or scoop.', 'Blot the spot. Don’t rub it deeper into the carpet.', 'Apply an enzyme pet cleaner. Keep it damp, not soaked.', 'Repeated vomiting? Call your vet.']],
      Digestive: ['Digestive upset', ['Clean the area with gloves and absorbent towels.', 'Use a pet-safe cleaner suitable for the surface.', 'Wash your hands and launder soiled fabrics.', 'Contact your vet if symptoms continue.']],
      Hair: ['Shedding & pet hair', ['Remove loose hair with a brush or lint tool.', 'Vacuum rugs and upholstery with a pet-hair attachment.', 'Wash removable covers regularly.', 'Ask your groomer about a suitable brushing routine.']],
    };
    app.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button || !app.contains(button)) return;
      if (button.dataset.appNav) {
        showScreen(button.dataset.appNav);
        return;
      }
      if (button.dataset.cleanMode) {
        state.mode = button.dataset.cleanMode;
        app.querySelectorAll('[data-clean-mode]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        if (state.mode === 'whole') state.selectedRooms = new Set(['Living room', 'Kitchen', 'Bedroom', 'Hall & bath']);
        else if (state.mode === 'spot') state.selectedRooms = new Set(['Bedroom']);
        setRoomSelection();
        return;
      }
      if (button.dataset.room) {
        if (state.mode === 'whole') {
          state.mode = 'rooms';
          app.querySelectorAll('[data-clean-mode]').forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.cleanMode === 'rooms')));
        }
        if (state.mode === 'spot') state.selectedRooms = new Set([button.dataset.room]);
        else if (state.selectedRooms.has(button.dataset.room)) state.selectedRooms.delete(button.dataset.room);
        else state.selectedRooms.add(button.dataset.room);
        setRoomSelection();
        return;
      }
      if (button.dataset.cleanerTab) {
        state.cleanerTab = button.dataset.cleanerTab;
        app.querySelectorAll('[data-cleaner-tab]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        app.querySelectorAll('[data-cleaner-panel]').forEach((panel) => { panel.hidden = panel.dataset.cleanerPanel !== state.cleanerTab; });
        return;
      }
      if (button.dataset.shopCategory) {
        state.shopCategory = button.dataset.shopCategory;
        app.querySelectorAll('[data-shop-category]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        app.querySelectorAll('[data-product-list]').forEach((list) => { list.hidden = list.dataset.productList !== state.shopCategory; });
        return;
      }
      if (button.dataset.guideFilter) {
        const [title, steps] = guideContent[button.dataset.guideFilter] || guideContent.All;
        app.querySelectorAll('[data-guide-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        app.querySelector('[data-guide-heading]').textContent = title;
        app.querySelector('[data-guide-steps]').innerHTML = steps.map((step) => `<li>${step}</li>`).join('');
        return;
      }
      if (button.dataset.appToggle) {
        const key = button.dataset.appToggle;
        state.toggles[key] = !state.toggles[key];
        app.querySelectorAll(`[data-app-toggle="${key}"]`).forEach((toggle) => {
          toggle.classList.toggle('is-on', state.toggles[key]);
          toggle.setAttribute('aria-pressed', String(state.toggles[key]));
        });
        if (key === 'robot-power') {
          app.querySelector('[data-robot-status]').textContent = state.toggles[key] ? 'Not cleaning' : 'Off';
          app.querySelector('[data-home-cleaner-status]').textContent = state.cleaning ? 'Cleaning · active' : state.toggles[key] ? 'Docked · Charging' : 'Off';
        }
        showToast(`${key === 'robot-power' ? 'Spot' : key.replaceAll('-', ' ')} ${state.toggles[key] ? 'on' : 'off'}`);
        return;
      }
      if (button.dataset.moduleToggle) {
        const key = button.dataset.moduleToggle;
        state.modules[key] = !state.modules[key];
        button.classList.toggle('is-on', state.modules[key]);
        button.setAttribute('aria-pressed', String(state.modules[key]));
        showToast(`${key} ${state.modules[key] ? 'on' : 'off'}`);
        return;
      }
      if (button.dataset.addItem) {
        const key = button.dataset.addItem;
        state.cart.set(key, (state.cart.get(key) || 0) + 1);
        updateCart();
        showToast(`${key} added to cart`);
        return;
      }
      if (button.dataset.removeItem) {
        const key = button.dataset.removeItem;
        const count = state.cart.get(key) || 0;
        if (count <= 1) state.cart.delete(key);
        else state.cart.set(key, count - 1);
        updateCart();
        return;
      }
      if (button.dataset.appAction === 'save-schedule') {
        const start = formatTime(app.querySelector('[data-time-start]').value);
        const end = formatTime(app.querySelector('[data-time-end]').value);
        showToast(start && end ? `Schedule saved · ${start} to ${end}` : 'Choose a start and end time');
        return;
      }
      if (button.dataset.appAction === 'start-clean') {
        if (state.cleaning) {
          state.cleaning = false;
          app.querySelector('[data-clean-status]').hidden = true;
          button.textContent = 'Clean up now';
          app.querySelector('[data-robot-status]').textContent = state.toggles['robot-power'] ? 'Not cleaning' : 'Off';
          app.querySelector('[data-home-cleaner-status]').textContent = state.toggles['robot-power'] ? 'Docked · Charging' : 'Off';
          showToast('Spot is heading back to base');
        } else if (!state.selectedRooms.size) {
          showToast('Choose a room to clean');
        } else if (!state.toggles['robot-power']) {
          showToast('Turn Spot on first');
        } else {
          state.cleaning = true;
          const status = app.querySelector('[data-clean-status]');
          status.textContent = `Cleaning ${[...state.selectedRooms].join(', ')} · about 24 min left`;
          status.hidden = false;
          button.textContent = 'Return to base';
          app.querySelector('[data-robot-status]').textContent = 'Cleaning';
          app.querySelector('[data-home-cleaner-status]').textContent = 'Cleaning · active';
          showToast('Cleaning has begun');
        }
        return;
      }
      if (button.dataset.appAction === 'refill-water') {
        showToast('Water tank marked as refilled');
        return;
      }
      if (button.dataset.appAction === 'checkout') {
        if (![...state.cart.values()].some(Boolean)) return;
        state.cart.clear();
        updateCart();
        showScreen('order-confirmed');
      }
    });
    updateCart();
  }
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

    const updateCurrentSection = () => {
      const marker = window.innerHeight * 0.25;
      const currentSection = sections.reduce((best, section) => {
        const rect = section.getBoundingClientRect();
        const distance = rect.top <= marker && rect.bottom > marker
          ? 0
          : Math.min(Math.abs(rect.top - marker), Math.abs(rect.bottom - marker));
        return !best || distance < best.distance ? { section, distance } : best;
      }, null)?.section;
      if (!currentSection) return;
      sectionLinks.forEach((link) => {
        if (link.hash === `#${currentSection.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      caseNav.querySelectorAll('.case-nav-group').forEach((group) => {
        const parentLink = group.querySelector(':scope > a');
        const active = parentLink?.hash === `#${currentSection.id}`;
        group.classList.toggle('is-active', active);
        if (active) group.setAttribute('aria-current', 'location');
        else group.removeAttribute('aria-current');
      });
    };
    let sectionUpdatePending = false;
    window.addEventListener('scroll', () => {
      if (sectionUpdatePending) return;
      sectionUpdatePending = true;
      window.requestAnimationFrame(() => {
        sectionUpdatePending = false;
        updateCurrentSection();
      });
    }, { passive: true });
    window.addEventListener('resize', updateCurrentSection);
    updateCurrentSection();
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
        item.textContent = `- ${name}: open ${name} project`;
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
