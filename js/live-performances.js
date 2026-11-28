/* live-performances.js — page-scoped, wrapped in an IIFE so nothing leaks to global scope. */
(function () {
  'use strict';

  var body = document.body;
  if (!body || !body.classList.contains('page-live-performances')) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return; // content stays fully visible

  var targets = document.querySelectorAll('.page-live-performances .line, .page-live-performances .lp-curtain');

  // Hide-then-reveal only runs when JS works, so the page stays readable without it.
  body.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  targets.forEach(function (el) { io.observe(el); });
})();