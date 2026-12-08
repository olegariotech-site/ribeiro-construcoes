/* Progressive visual layer. Business flows live in commerce.js. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animated = new Set();
  const play = (element, frames, duration = 850) => {
    if (reduced.matches || !element.animate) return;
    const animation = element.animate(frames, { duration, easing: 'cubic-bezier(.2,.7,.2,1)' });
    animated.add(animation);
    animation.onfinish = animation.oncancel = () => animated.delete(animation);
  };
  // Content starts visible. Animations never establish a hidden resting state.
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      play(entry.target, [{ opacity: 0, transform: 'translateY(32px)' }, { opacity: 1, transform: 'translateY(0)' }]);
      reveal.unobserve(entry.target);
    }), { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach(node => reveal.observe(node));
    const masks = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      play(entry.target, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], 1100);
      masks.unobserve(entry.target);
    }), { threshold: .16 });
    document.querySelectorAll('.department-photo,.storyportrait').forEach(node => masks.observe(node));
  }
  // Heading remains readable at paint; progressive motion ends at its original position.
  document.querySelectorAll('.title-line').forEach((line, i) => {
    if (i) play(line, [{ transform: 'translateY(35px)', clipPath: 'inset(0 0 100% 0)' }, { transform: 'translateY(0)', clipPath: 'inset(0)' }], 700 + i * 180);
  });
  const hero = document.querySelector('.hero');
  const planes = [...document.querySelectorAll('.department-photo')];
  const chapters = [...document.querySelectorAll('.milestone')];
  let visiblePlanes = new Set(planes);
  if ('IntersectionObserver' in window) {
    visiblePlanes = new Set();
    const visibility = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) visiblePlanes.add(entry.target); else visiblePlanes.delete(entry.target);
    }), { rootMargin: '80px' });
    planes.forEach(plane => visibility.observe(plane));
  }
  let frame = 0;
  const render = () => {
    frame = 0;
    const height = innerHeight;
    const total = document.documentElement.scrollHeight - height;
    document.documentElement.style.setProperty('--page-progress', String(total > 0 ? Math.min(1, scrollY / total) : 0));
    if (reduced.matches) return;
    const heroBox = hero.getBoundingClientRect();
    if (heroBox.bottom > 0) {
      hero.style.setProperty('--hero-shift', `${Math.min(65, Math.max(0, -heroBox.top) * .14).toFixed(1)}px`);
      hero.style.setProperty('--copy-shift', `${Math.min(24, Math.max(0, -heroBox.top) * .045).toFixed(1)}px`);
    }
    visiblePlanes.forEach(plane => {
      const box = plane.getBoundingClientRect();
      const position = Math.max(-1, Math.min(1, (height / 2 - box.top - box.height / 2) / height));
      plane.style.setProperty('--photo-shift', `${(position * 42).toFixed(1)}px`);
    });
    const current = chapters.reduce((best, chapter) => Math.abs(chapter.getBoundingClientRect().top - height * .45) < Math.abs(best.getBoundingClientRect().top - height * .45) ? chapter : best, chapters[0]);
    chapters.forEach(chapter => chapter.classList.toggle('is-current', chapter === current));
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  reduced.addEventListener('change', () => {
    animated.forEach(animation => animation.cancel());
    schedule();
  });
  document.querySelectorAll('details').forEach(group => group.addEventListener('toggle', schedule));
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  schedule();
})();
