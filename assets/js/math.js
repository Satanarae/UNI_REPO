/* =========================================================
   Uni Hub · math.js
   Typesets every formula on the page with KaTeX.
   Write maths in the HTML as  \( inline \)  or  \[ display \].
   ========================================================= */
(function () {
  function typeset(target) {
    if (!window.renderMathInElement) return;
    renderMathInElement(target || document.body, {
      delimiters: [
        {left: '\\[', right: '\\]', display: true},
        {left: '\\(', right: '\\)', display: false}
      ],
      ignoredClasses: ['prerendered', 'no-math'],
      throwOnError: false,
      strict: 'ignore'
    });
  }
  // pages that build content with JavaScript can call UniHubMath.typeset(element) afterwards
  window.UniHubMath = {typeset};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => typeset());
  else typeset();
})();
