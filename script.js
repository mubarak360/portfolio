const root = document.documentElement;
const btn = document.getElementById('theme');
function setTheme(t) {
  root.dataset.theme = t;
  btn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
}
let saved;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
btn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }));
  document.querySelectorAll('section > .wrap').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Typing effect: edit these lines to match your own roles and interests
const roles = ['Aspiring Software Developer', 'Web Developer', 'Problem Solver'];
const typed = document.getElementById('typed');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let r = 0, i = roles[0].length, del = true;
  (function type() {
    i += del ? -1 : 1;
    typed.textContent = roles[r].slice(0, i);
    let wait = del ? 40 : 80;
    if (!del && i === roles[r].length) { del = true; wait = 1800; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
    setTimeout(type, wait);
  })();
}

addEventListener('scroll', () => {
  const max = root.scrollHeight - innerHeight;
  document.getElementById('progress').style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
}, { passive: true });