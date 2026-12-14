/* =========================================================
   Electronic Technology · database.js
   Database: every table from the lectures, with search and lecture filter.
   ========================================================= */
(function () {
  /* ---------- database ---------- */
  let DBF = 'all';
  function dbRender() {
    const s = $('#dbq').value.trim().toLowerCase();
    const hl = t => {
      const e = esc(t);
      if (!s) return e;
      const i = e.toLowerCase().indexOf(esc(s).toLowerCase());
      return i < 0
        ? e
        : e.slice(0, i) + '<mark>' + e.slice(i, i + esc(s).length) + '</mark>' + e.slice(i + esc(s).length);
    };
    let html = '',
      n = 0;
    DB.forEach(d => {
      if (DBF !== 'all' && d.l !== DBF && d.l !== 'all') return;
      let rows = d.rl && DBF !== 'all' ? d.r.filter((r, i) => d.rl[i] === DBF) : d.r;
      if (s) rows = rows.filter(r => (d.t + ' ' + r.join(' ')).toLowerCase().includes(s));
      if (!rows.length) return;
      n += rows.length;
      html += `<div class="dbsec"><h2>${d.t}${d.q.length ? ` <span class="tag accent">Q${d.q.join(', Q')}</span>` : ''} <span class="tag outline">${d.l === 'all' ? 'All lectures' : LS[d.l]}</span></h2><div class="tw"><table><thead><tr>${d.h.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="n"' : ''}>${i === 0 ? '<b>' + hl(c) + '</b>' : hl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    });
    $('#dbout').innerHTML =
      html ||
      `<div class="panel"><p style="margin:0">Nothing matches "${esc(s)}". Try a shorter word, a part code like BC107, or switch the lecture filter to All.</p></div>`;
  }
  $('#dbchips').innerHTML = ['all', 'L1', 'L3', 'L4', 'L5']
    .map(
      l =>
        `<button class="chip${l === 'all' ? ' on' : ''}" data-f="${l}">${l === 'all' ? 'All' : LEC[l]}</button>`
    )
    .join('');
  $('#dbchips').addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    DBF = b.dataset.f;
    document.querySelectorAll('#dbchips .chip').forEach(c => c.classList.toggle('on', c === b));
    dbRender();
  });
  $('#dbq').addEventListener('input', dbRender);

  dbRender();
})();
