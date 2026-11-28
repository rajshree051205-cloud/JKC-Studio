/* dance-fitness.js — page-scoped, wrapped in an IIFE so nothing leaks to global scope. */
(function () {
  'use strict';

  var body = document.body;
  if (!body || !body.classList.contains('page-dance-fitness')) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines = document.querySelectorAll('.page-dance-fitness .line');

  // Without IntersectionObserver or with reduced motion, show everything immediately.
  if (reduce || !('IntersectionObserver' in window)) return;

  // Hide-then-reveal only runs when JS works, so the page stays readable without it.
  body.classList.add('js');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  lines.forEach(function (line) { io.observe(line); });
})();