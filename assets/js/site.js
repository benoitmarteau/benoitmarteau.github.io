(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.from((root || document).querySelectorAll(sel)); };

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2200);
  }

  var activeFilter = 'all';
  var searchQuery = '';

  function filterPubs() {
    var items = $$('.publication-item');
    if (!items.length) return;
    var shown = 0;
    var q = searchQuery.trim().toLowerCase();

    items.forEach(function (li) {
      var role = li.getAttribute('data-role') || '';
      var kind = li.getAttribute('data-kind') || '';
      var award = li.getAttribute('data-award') || 'no';
      var okFilter = activeFilter === 'all' ||
        (activeFilter === 'lead' && (role === 'first' || role === 'cofirst')) ||
        (activeFilter === 'award' && award === 'yes') ||
        (activeFilter === 'journal' && kind === 'journal');
      var okSearch = !q || [
        li.getAttribute('data-title'),
        li.getAttribute('data-authors-plain'),
        li.getAttribute('data-venue'),
        li.getAttribute('data-year'),
        li.getAttribute('data-doi')
      ].join(' ').toLowerCase().indexOf(q) !== -1;

      var vis = okFilter && okSearch;
      li.hidden = !vis;
      if (vis) shown += 1;
    });

    $$('.publication-year-group').forEach(function (grp) {
      grp.hidden = !$$('.publication-item', grp).some(function (li) { return !li.hidden; });
    });

    var countEl = $('#pub-count');
    if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + items.length;
    var emptyEl = $('#pub-empty');
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  function setFilter(next) {
    activeFilter = next || 'all';
    $$('#pub-role-filters [data-pub-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-pub-filter') === activeFilter);
    });
    filterPubs();
  }

  $$('#pub-role-filters [data-pub-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () { setFilter(btn.getAttribute('data-pub-filter')); });
  });

  var searchInput = $('#pub-search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      filterPubs();
    });
  }

  var resetBtn = $('#pub-reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      setFilter('all');
    });
  }

  function buildBibtex(li) {
    var id = li.getAttribute('data-id') || 'marteau';
    var kind = li.getAttribute('data-kind') || 'inproceedings';
    var type = kind === 'journal' ? 'article' : (kind === 'preprint' ? 'misc' : 'inproceedings');
    var field = type === 'article' ? 'journal' : (type === 'misc' ? 'howpublished' : 'booktitle');
    var authors = (li.getAttribute('data-authors-plain') || '').replace(/\*/g, '').split(/,\s*/).join(' and ');
    var venue = (li.getAttribute('data-venue') || '').replace(/^In:\s*/i, '').replace(/\.$/, '');
    var doi = li.getAttribute('data-doi') || '';
    var link = li.getAttribute('data-link') || '';
    var lines = [
      '@' + type + '{' + id + ',',
      '  title     = {' + (li.getAttribute('data-title') || '') + '},',
      '  author    = {' + authors + '},',
      '  ' + field + ' = {' + venue + '},',
      '  year      = {' + (li.getAttribute('data-year') || '') + '}' + (doi || link ? ',' : '')
    ];
    if (doi) lines.push('  doi       = {' + doi + '}' + (link ? ',' : ''));
    if (link) lines.push('  url       = {' + link + '}');
    lines.push('}');
    return lines.join('\n');
  }

  $$('[data-copy-bib]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.closest('.publication-item');
      if (!li) return;
      var bib = buildBibtex(li);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bib).then(function () { showToast('Copied BibTeX to clipboard'); }, function () { showToast('BibTeX ready'); });
        return;
      }
      var ta = document.createElement('textarea');
      ta.value = bib;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Copied BibTeX to clipboard'); } catch (e) {}
      document.body.removeChild(ta);
    });
  });

  filterPubs();
})();
