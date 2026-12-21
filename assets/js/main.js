// ===================================================================
// Small helpers for the academic website. No editing needed here.
// ===================================================================

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Dark / light theme ----------
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const icon = btn.querySelector('i');

  function setIcon() {
    icon.className = root.getAttribute('data-theme') === 'dark'
      ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  setIcon();

  btn.addEventListener('click', function () {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setIcon();
  });
})();

// ---------- BibTeX toggle + copy ----------
document.querySelectorAll('.bib-toggle').forEach(function (btn) {
  const pre = btn.closest('.pub-body').querySelector('.bibtex');
  if (!pre) return;

  const copy = document.createElement('button');
  copy.className = 'copy-btn';
  copy.textContent = 'Copy';
  copy.addEventListener('click', function () {
    const text = pre.firstChild.textContent;
    navigator.clipboard.writeText(text).then(function () {
      copy.textContent = 'Copied!';
      setTimeout(function () { copy.textContent = 'Copy'; }, 1500);
    });
  });
  pre.appendChild(copy);

  btn.addEventListener('click', function () {
    pre.classList.toggle('open');
    btn.classList.toggle('open');
  });
});

// ---------- Publications filter (Selected / All) ----------
(function () {
  const buttons = document.querySelectorAll('.pub-filter button');
  const pubs = document.querySelectorAll('.pub');
  const years = document.querySelectorAll('.pub-year');

  function apply(filter) {
    pubs.forEach(function (p) {
      const show = filter === 'all' || p.dataset.selected === 'true';
      p.classList.toggle('hidden', !show);
    });
    // Hide year headings that have no visible papers under them
    years.forEach(function (y) {
      let el = y.nextElementSibling, any = false;
      while (el && !el.classList.contains('pub-year')) {
        if (el.classList.contains('pub') && !el.classList.contains('hidden')) any = true;
        el = el.nextElementSibling;
      }
      y.classList.toggle('hidden', !any);
    });
    buttons.forEach(function (b) { b.classList.toggle('active', b.dataset.filter === filter); });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.filter); });
  });
  apply('selected');
})();
