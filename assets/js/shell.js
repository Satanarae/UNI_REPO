/* =========================================================
   Uni Hub · shell.js
   Builds the parts every page shares, from the course list in
   courses.js: top bar, course sidebar, previous/next pager and
   footer. Also wires "Show all solutions" buttons and the
   mobile menu.

   Each page tells the shell where it is with three attributes:
     <body data-root="../../" data-course="analysis-2" data-page="laplace">
   ========================================================= */
(function () {
  const body = document.body;
  const root = body.dataset.root || '';
  const courseId = body.dataset.course || '';
  const pageId = body.dataset.page || 'index';
  const hub = window.UNI_HUB;
  const course = hub.courses.find(c => c.id === courseId);

  const pageUrl = (c, p) => root + c.path + (p.id === 'index' ? 'index.html' : p.id + '.html');
  const flatPages = c => c.groups.flatMap(g => g.pages);
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  /* ---------- top bar ---------- */
  const tabs = hub.courses.map(c =>
    `<a href="${root + c.path}index.html" class="${c.id === courseId ? 'on' : ''}">${c.short}</a>`).join('');
  const topbar = el(`
    <header class="topbar">
      <a class="brand" href="${root}index.html"><span class="brand-mark" aria-hidden="true"></span>Uni Hub</a>
      <nav class="course-tabs" aria-label="Courses">${tabs}</nav>
      ${course ? '<button class="menu-btn" type="button" aria-controls="sidebar" aria-expanded="false">Menu</button>' : ''}
    </header>`);
  body.prepend(topbar);

  const app = document.querySelector('.app');
  const sidebar = document.getElementById('sidebar');

  /* ---------- sidebar ---------- */
  if (course && sidebar) {
    let n = 0;
    const groups = course.groups.map(g => {
      const links = g.pages.map(p => {
        const num = p.id === 'index' ? '—' : (p.num || String(++n).padStart(2, '0'));
        return `<a href="${pageUrl(course, p)}" class="${p.id === pageId ? 'on' : ''}"><span class="n">${num}</span>${p.title}</a>`;
      }).join('');
      return `<div class="nav-group">${g.label ? `<div class="nav-group-label">${g.label}</div>` : ''}${links}</div>`;
    }).join('');
    const others = hub.courses.map(c =>
      `<a href="${root + c.path}index.html" class="${c.id === courseId ? 'on' : ''}"><span class="n">·</span>${c.short}</a>`).join('');
    sidebar.innerHTML = `
      <div class="sidebar-head">
        <a href="${root + course.path}index.html">
          <div class="eyebrow">${course.kicker}</div>
          <div class="sidebar-title">${course.title}</div>
        </a>
      </div>
      <nav aria-label="${course.title} pages">${groups}
        <div class="nav-group all-courses"><div class="nav-group-label">All courses</div>
          <a href="${root}index.html"><span class="n">⌂</span>Uni Hub home</a>${others}</div>
      </nav>`;
  } else {
    if (sidebar) sidebar.remove();
    if (app) app.classList.add('no-sidebar');
  }

  /* ---------- mobile menu ---------- */
  const btn = topbar.querySelector('.menu-btn');
  if (btn && sidebar) {
    const scrim = el('<div class="scrim"></div>');
    body.appendChild(scrim);
    const set = open => {
      sidebar.classList.toggle('open', open);
      scrim.classList.toggle('on', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!sidebar.classList.contains('open')));
    scrim.addEventListener('click', () => set(false));
  }

  /* ---------- page title ---------- */
  if (course) {
    const p = flatPages(course).find(x => x.id === pageId);
    document.title = (p && p.id !== 'index' ? p.title + ' · ' : '') + course.title + ' · Uni Hub';
  }

  /* ---------- previous / next ---------- */
  const page = document.querySelector('.page');
  if (course && page && !page.hasAttribute('data-no-pager')) {
    const all = flatPages(course);
    const i = all.findIndex(x => x.id === pageId);
    const prev = all[i - 1], next = all[i + 1];
    const pager = el(`<nav class="pager" aria-label="Previous and next page">
      ${prev ? `<a href="${pageUrl(course, prev)}"><span class="l">← Previous</span><span class="h">${prev.title}</span></a>` : ''}
      ${next ? `<a class="next" href="${pageUrl(course, next)}"><span class="l">Next →</span><span class="h">${next.title}</span></a>` : ''}
    </nav>`);
    page.appendChild(pager);
  }
  if (page && course && course.footer) page.appendChild(el(`<footer class="site-footer">${course.footer}</footer>`));

  /* ---------- "Show all solutions" ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-toggle-solutions]');
    if (!b) return;
    const scope = b.closest('section, .page') || document;
    const open = b.getAttribute('aria-pressed') !== 'true';
    scope.querySelectorAll('details').forEach(d => { d.open = open; });
    b.setAttribute('aria-pressed', String(open));
    b.textContent = open ? 'Hide all solutions' : 'Show all solutions';
  });
})();
