// reveal.js - Scroll-triggered fade-in animations using IntersectionObserver.
// Progressive enhancement: if JS fails, content is visible by default.
// Only when this script runs, we add .js-reveal-ready to <html> which
// activates the hide-then-fade-in CSS rules.

(function () {
    'use strict';

    const html = document.documentElement;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // If user prefers reduced motion or no IntersectionObserver support,
    // skip the entire reveal flow — content stays visible.
    if (prefersReduced || !('IntersectionObserver' in window)) {
        return;
    }

    // Activate reveal-aware CSS rules
    html.classList.add('js-reveal-ready');

    // Failsafe: in 3.5s, forcibly reveal everything in case observer never fires
    const failsafeTimer = setTimeout(function () {
        document
            .querySelectorAll('.reveal:not(.is-visible), .products:not(.is-visible)')
            .forEach(function (el) {
                el.classList.add('is-visible');
            });
    }, 3500);

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const parent = entry.target.parentElement;
                    const siblings = parent ? Array.from(parent.children) : [];
                    const idx = siblings.indexOf(entry.target);
                    const delay = Math.min(idx * 60, 600);
                    entry.target.style.transitionDelay = delay + 'ms';
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -5% 0px',
        }
    );

    function observeAll() {
        document
            .querySelectorAll('.reveal:not(.is-visible), .products:not(.is-visible)')
            .forEach(function (el) {
                observer.observe(el);
            });
    }

    // Initial observation
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', observeAll);
    } else {
        observeAll();
    }

    // Re-observe when main.js finishes rendering products
    document.addEventListener('products:rendered', observeAll);

    // Catch anything that came in after load
    window.addEventListener('load', function () {
        setTimeout(observeAll, 200);
        // Also, after 3.5s cancel the failsafe if everything is visible by then
        setTimeout(function () {
            // intentionally let the failsafe finish; cheap insurance
        }, 3500);
    });

    // Expose for debugging
    window.__reveal = { observeAll: observeAll, failsafeTimer: failsafeTimer };
})();