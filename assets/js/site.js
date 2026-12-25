// Three small jobs: play videos in place, run the seven-frame dunk on scroll, close the menu after a tap.
document.addEventListener('click', (e) => {
  const v = e.target.closest('a[data-yt]');
  if (v && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0`;
    f.title = v.getAttribute('aria-label').replace('Play video: ', '');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    const box = document.createElement('div'); box.className = 'yt'; box.append(f); v.replaceWith(box); f.focus();
  }
  const m = e.target.closest('.menu a'); if (m) document.getElementById('menu').hidePopover?.();
});
const reel = document.querySelector('.reel');
if (reel && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const frames = [...reel.querySelectorAll('.frames li')], count = [...reel.querySelectorAll('.count i')];
  reel.classList.add('on');
  frames.forEach((f) => { f.firstElementChild.sizes = '(max-width:760px) 100vw, 55vw'; });
  new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { frames.forEach((f) => { f.firstElementChild.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '1800px' }).observe(reel);
  let at = -1, queued = false;
  const draw = () => {
    queued = false;
    const r = reel.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const i = Math.min(frames.length - 1, Math.floor(p * 1.08 * frames.length));
    if (i === at) return; at = i;
    frames.forEach((f, n) => f.classList.toggle('now', n === i)); count.forEach((c, n) => c.classList.toggle('now', n === i));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });
  addEventListener('resize', draw); draw();
}
