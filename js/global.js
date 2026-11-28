/* ==========================================================================
   THE JKC STUDIO: global.js
   Shared behaviour only. Loaded (deferred) BEFORE any page-specific script.
   1. Navbar solid-on-scroll   2. Mobile menu   3. Scroll reveal
   ========================================================================== */
(function () {
    'use strict';

    const root = document.documentElement;
    root.classList.add('js'); // safety net; pages also set it inline in <head>

    const header = document.querySelector('[data-header]');

    /* 1. Navbar: solid background after scrolling past the top */
    if (header) {
        const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 80);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* 2. Mobile menu */
    const toggle = document.querySelector('[data-menu-toggle]');
    const nav = document.getElementById('site-nav');
    const label = toggle ? toggle.querySelector('[data-menu-label]') : null;

    if (header && toggle && nav && label) {
        const isOpen = () => nav.classList.contains('is-open');

        const setOpen = (open) => {
            nav.classList.toggle('is-open', open);
            root.classList.toggle('nav-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            label.textContent = open ? 'Close' : 'Menu';
            if (open) {
                const first = nav.querySelector('a');
                if (first) first.focus();
            }
        };

        toggle.addEventListener('click', () => setOpen(!isOpen()));

        // Close when a link is chosen (same-page anchors keep the page loaded)
        nav.addEventListener('click', (e) => {
            if (isOpen() && e.target.closest('a')) setOpen(false);
        });

        document.addEventListener('keydown', (e) => {
            if (!isOpen()) return;

            if (e.key === 'Escape') {
                setOpen(false);
                toggle.focus();
                return;
            }

            // Keep Tab focus inside the header while the panel is open
            if (e.key === 'Tab') {
                const items = header.querySelectorAll('a[href], button');
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        // Resizing up to desktop closes the panel
        window.matchMedia('(max-width: 767.98px)').addEventListener('change', (e) => {
            if (!e.matches && isOpen()) setOpen(false);
        });
    }

    /* 3. Scroll reveal: add class="reveal" to any element.
       Optional stagger: style="--reveal-i: 1" (0, 1, 2 ...) */
    const items = document.querySelectorAll('.reveal');
    if (items.length) {
        if (!('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-visible'));
        } else {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
            items.forEach((el) => io.observe(el));
        }
    }
})();