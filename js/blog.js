/* ==========================================================================
   VYKRA WEB STUDIO — BLOG INTERACTIVITY
   Handles blog category filter rail, TOC scroll-spy, share copy & reading pill
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBlogFilters();
  initArticleTocSpy();
  initCopyArticleLink();
  initReadingPill();
});

/* ================= BLOG INDEX FILTER RAIL ================= */
function initBlogFilters() {
  const rail = document.getElementById('blogFilterRail');
  const indicator = document.getElementById('blogFilterIndicator');
  if (!rail) return;

  const tabs = Array.from(rail.querySelectorAll('.filter-tab'));
  const cards = Array.from(document.querySelectorAll('[data-blog-category]'));
  if (!tabs.length) return;

  const syncPill = () => {
    const active = rail.querySelector('.filter-tab.is-active') || tabs[0];
    const padLeft = parseFloat(getComputedStyle(rail).paddingLeft) || 6;
    if (indicator && active) {
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft - padLeft}px)`;
    }
  };

  const applyFilter = (filter) => {
    cards.forEach((card) => {
      const cat = card.getAttribute('data-blog-category');
      const show = filter === 'all' || cat === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('is-in');
      }
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      requestAnimationFrame(syncPill);
      applyFilter(tab.getAttribute('data-filter'));
    });
  });

  syncPill();
  window.addEventListener('resize', syncPill);
  setTimeout(syncPill, 200);
}

/* ================= STICKY TOC SCROLL SPY ================= */
function initArticleTocSpy() {
  const tocLinks = Array.from(document.querySelectorAll('#articleToc a'));
  if (!tocLinks.length) return;

  const targets = tocLinks
    .map((link) => {
      const id = link.getAttribute('href');
      if (!id || !id.startsWith('#')) return null;
      return { link, el: document.querySelector(id) };
    })
    .filter((item) => item && item.el);

  if (!targets.length) return;

  const setActive = (activeLink) => {
    tocLinks.forEach((l) => l.classList.toggle('is-active', l === activeLink));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = targets.find((t) => t.el === entry.target);
          if (match) setActive(match.link);
        }
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );

  targets.forEach((t) => observer.observe(t.el));
  setActive(targets[0].link);
}

/* ================= COPY LINK SHARE BUTTON ================= */
function initCopyArticleLink() {
  const btn = document.getElementById('copyLinkBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const url = btn.getAttribute('data-url') || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      if (typeof showToast === 'function') {
        showToast('Article link copied to clipboard.');
      } else {
        const label = btn.querySelector('span');
        if (label) {
          const old = label.textContent;
          label.textContent = 'Copied!';
          setTimeout(() => (label.textContent = old), 2000);
        }
      }
    } catch {
      window.prompt('Copy article link:', url);
    }
  });
}

/* ================= FLOATING READING PROGRESS PILL ================= */
function initReadingPill() {
  const pill = document.getElementById('readingPill');
  const pctEl = document.getElementById('readingPct');
  const article = document.getElementById('articleContent');
  if (!pill || !article) return;

  const update = () => {
    const rect = article.getBoundingClientRect();
    const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.5);
    const read = Math.min(total, Math.max(0, window.innerHeight * 0.35 - rect.top));
    const pct = Math.round((read / total) * 100);
    if (pctEl) pctEl.textContent = `${pct}%`;
    pill.classList.toggle('is-show', window.scrollY > 520 && pct < 99);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}
