// stars.js - Generates subtle animated stars in #star-background
// Vanilla JS, no jQuery required.

(function () {
    'use strict';

    const container = document.getElementById('star-background');
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STAR_COUNT = prefersReduced ? 40 : 120;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < STAR_COUNT; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2.5 + 0.5; // 0.5-3px
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 8 + 4;
        const delay = Math.random() * 5;

        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.top = y + '%';
        star.style.left = x + '%';
        if (!prefersReduced) {
            star.style.animation = `twinkle ${duration}s ${delay}s infinite alternate`;
        }
        fragment.appendChild(star);
    }

    container.appendChild(fragment);
})();