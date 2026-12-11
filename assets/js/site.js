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

  /* ========================================================================
     Publications Filter, Search, and BibTeX Copy (Home Page)
     ======================================================================== */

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
    if (countEl) {
      var isFiltered = activeFilter !== 'all' || q.length > 0;
      if (isFiltered) {
        countEl.hidden = false;
        countEl.textContent = shown === 1 ? '1 paper' : (shown + ' papers');
      } else {
        countEl.hidden = true;
        countEl.textContent = '';
      }
    }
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
    searchQuery = searchInput.value || '';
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

  /* ========================================================================
     Art-Book Gallery Figure Lightbox (#fig-lightbox)
     ======================================================================== */

  var lightbox = $('#fig-lightbox');
  var lbDialog = lightbox ? $('.fig-lightbox-dialog', lightbox) : null;
  var lbImg = $('#fig-lightbox-img');
  var lbCap = $('#fig-lightbox-cap');
  var lbCount = $('#fig-lightbox-count');
  var lbPrev = lightbox ? $('[data-lightbox-prev]', lightbox) : null;
  var lbNext = lightbox ? $('[data-lightbox-next]', lightbox) : null;
  var lbClose = lightbox ? ($('.fig-lightbox-close', lightbox) || $('[data-lightbox-close]', lightbox)) : null;

  function getZoomTriggers() {
    return $$('[data-zoom-src]').filter(function (el) {
      return Boolean(el.getAttribute('data-zoom-src'));
    });
  }

  var zoomTriggers = getZoomTriggers();
  var activeIndex = -1;
  var lastTrigger = null;
  var prevBodyOverflow = '';
  var preloadedSrcs = {};

  function preloadSrc(src) {
    if (!src || preloadedSrcs[src]) return;
    preloadedSrcs[src] = true;
    var img = new Image();
    img.src = src;
  }

  function showLightboxIndex(index) {
    if (!lightbox || !lbImg || !zoomTriggers.length) return;
    var total = zoomTriggers.length;
    var safeIndex = ((index % total) + total) % total;
    var trigger = zoomTriggers[safeIndex];
    if (!trigger) return;

    var src = trigger.getAttribute('data-zoom-src');
    if (!src) return;

    var cap = trigger.getAttribute('data-zoom-cap') || '';
    var innerImg = trigger.querySelector('img');
    var alt = (innerImg && innerImg.getAttribute('alt')) || cap || 'Zoomed figure preview';

    activeIndex = safeIndex;
    lastTrigger = trigger;

    lbImg.src = src;
    lbImg.alt = alt;
    if (lbCap) {
      lbCap.textContent = cap;
      lbCap.hidden = !cap;
    }

    var hasMultiple = total > 1;
    if (lbCount) {
      lbCount.textContent = hasMultiple ? ((safeIndex + 1) + ' / ' + total) : '';
      lbCount.hidden = !hasMultiple;
    }
    if (lbPrev) lbPrev.hidden = !hasMultiple;
    if (lbNext) lbNext.hidden = !hasMultiple;

    if (hasMultiple) {
      var nextTrigger = zoomTriggers[(safeIndex + 1) % total];
      var prevTrigger = zoomTriggers[(safeIndex - 1 + total) % total];
      if (nextTrigger) preloadSrc(nextTrigger.getAttribute('data-zoom-src'));
      if (prevTrigger) preloadSrc(prevTrigger.getAttribute('data-zoom-src'));
    }
  }

  function openLightbox(trigger) {
    if (!lightbox || !lbImg || !trigger) return;
    zoomTriggers = getZoomTriggers();
    var idx = zoomTriggers.indexOf(trigger);
    if (idx === -1) return;

    var wasHidden = lightbox.hidden;
    showLightboxIndex(idx);

    if (wasHidden) {
      lightbox.hidden = false;
      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      document.body.classList.add('lightbox-open');

      if (lbClose && typeof lbClose.focus === 'function') {
        lbClose.focus();
      }
    }
  }

  function stepLightbox(delta) {
    if (!lightbox || lightbox.hidden || zoomTriggers.length <= 1 || activeIndex < 0) return;
    showLightboxIndex(activeIndex + delta);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    var returnTarget = (activeIndex >= 0 && zoomTriggers[activeIndex]) ? zoomTriggers[activeIndex] : lastTrigger;

    lightbox.hidden = true;
    if (lbImg) {
      lbImg.removeAttribute('src');
      lbImg.alt = '';
    }
    document.body.style.overflow = prevBodyOverflow;
    document.body.classList.remove('lightbox-open');

    activeIndex = -1;
    lastTrigger = null;

    if (returnTarget && typeof returnTarget.focus === 'function') {
      returnTarget.focus();
    }
  }

  if (lightbox) {
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      var zoomTrigger = target.closest('[data-zoom-src]');
      if (zoomTrigger) {
        event.preventDefault();
        openLightbox(zoomTrigger);
        return;
      }

      if (lightbox.hidden) return;

      if (target.closest('[data-lightbox-prev]')) {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }

      if (target.closest('[data-lightbox-next]')) {
        event.preventDefault();
        stepLightbox(1);
        return;
      }

      if (target === lightbox || target.closest('[data-lightbox-close]')) {
        event.preventDefault();
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        stepLightbox(1);
      }
    });

    if (lbDialog) {
      var touchStartX = null;
      var touchStartY = null;

      lbDialog.addEventListener('touchstart', function (event) {
        if (lightbox.hidden || !event.touches || event.touches.length !== 1) {
          touchStartX = null;
          touchStartY = null;
          return;
        }
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
      }, { passive: true });

      lbDialog.addEventListener('touchcancel', function () {
        touchStartX = null;
        touchStartY = null;
      }, { passive: true });

      lbDialog.addEventListener('touchend', function (event) {
        if (lightbox.hidden || touchStartX === null || !event.changedTouches || event.changedTouches.length !== 1) {
          touchStartX = null;
          touchStartY = null;
          return;
        }
        var dx = event.changedTouches[0].clientX - touchStartX;
        var dy = event.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;

        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }
})();
