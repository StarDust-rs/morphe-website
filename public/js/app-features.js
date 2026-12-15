// App Features Carousel — configuration constants
// Slides are the .app-features-page elements in index.html
const APP_CONFIG = {
    // Autoplay interval in milliseconds. Set to 0 to disable autoplay.
    AUTOPLAY_MS: 0
};

// Carousel logic
(function () {
    'use strict';

    const AUTOPLAY_MS = APP_CONFIG.AUTOPLAY_MS;

    let currentIndex = 0;
    let autoplayTimer = null;

    let tabs, pages, panel;

    function getCount() { return pages.length; }

    function goTo(index, animate = true) {
        const count = getCount();
        currentIndex = ((index % count) + count) % count;

        tabs.forEach((tab, i) => {
            tab.classList.toggle('active', i === currentIndex);
            tab.setAttribute('aria-selected', i === currentIndex);
            tab.tabIndex = i === currentIndex ? 0 : -1;
        });

        // Handle RTL direction
        const isRTL = document.documentElement.dir === 'rtl';
        const translateX = isRTL ? currentIndex * 100 : -currentIndex * 100;

        panel.style.transition = animate
            ? 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)'
            : 'none';
        panel.style.transform = `translateX(${translateX}%)`;

        // Only the visible slide is in the accessibility tree
        pages.forEach((page, i) => page.toggleAttribute('inert', i !== currentIndex));
    }

    function next() { goTo(currentIndex + 1); }
    function prev() { goTo(currentIndex - 1); }

    function startAutoplay() {
        stopAutoplay();
        if (!AUTOPLAY_MS) return;
        autoplayTimer = setInterval(next, AUTOPLAY_MS);
    }
    function stopAutoplay() { clearInterval(autoplayTimer); }
    function resetAutoplay() { stopAutoplay(); startAutoplay(); }

    function init() {
        tabs  = Array.from(document.querySelectorAll('.app-tab'));
        pages = Array.from(document.querySelectorAll('.app-features-page'));
        panel = document.querySelector('.app-features-panel');

        if (!tabs.length || !panel) return;

        // Layout (a flex row of full-width pages) is in css/styles.css; this only moves it
        panel.style.willChange = 'transform';
        pages.forEach(page => page.classList.add('active'));

        // Tab clicks
        tabs.forEach((tab, i) => {
            tab.addEventListener('click', () => { goTo(i); resetAutoplay(); });
            // Arrow keys, Home and End move between tabs, as a tablist should
            tab.addEventListener('keydown', e => {
                const rtl = document.documentElement.dir === 'rtl';
                const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
                const back = rtl ? 'ArrowRight' : 'ArrowLeft';
                let target = null;
                if (e.key === forward) target = i + 1;
                else if (e.key === back) target = i - 1;
                else if (e.key === 'Home') target = 0;
                else if (e.key === 'End') target = tabs.length - 1;
                if (target === null) return;
                e.preventDefault();
                goTo(target);
                resetAutoplay();
                tabs[currentIndex].focus();
            });
        });

        // Initial render
        goTo(0, false);
        startAutoplay();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
