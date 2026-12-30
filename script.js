
const root = document.documentElement;
const btn = document.getElementById('theme');

// Theme management: light mode is the default
function setTheme(theme) {
  root.dataset.theme = theme;
  btn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}

let savedTheme;

try {
  savedTheme = localStorage.getItem('theme');
} catch (e) {}

setTheme(savedTheme || 'light');

btn.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';

  setTheme(nextTheme);

  try {
    localStorage.setItem('theme', nextTheme);
  } catch (e) {}
});

// Reveal sections when they enter the viewport
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll('section > .wrap').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}

// Typing effect
const roles = [
  'Aspiring Software Developer',
  'Web Developer',
  'Problem Solver'
];

const typed = document.getElementById('typed');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  (function type() {
    charIndex += deleting ? -1 : 1;

    typed.textContent = roles[roleIndex].slice(0, charIndex);

    let delay = deleting ? 40 : 80;

    if (!deleting && charIndex === roles[roleIndex].length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300;
    }

    setTimeout(type, delay);
  })();
}

// Scroll progress bar
const progress = document.getElementById('progress');

function updateProgress() {
  const maxScroll = root.scrollHeight - window.innerHeight;

  const percentage = maxScroll > 0
    ? window.scrollY / maxScroll
    : 0;

  progress.style.transform = `scaleX(${percentage})`;
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

window.addEventListener('resize', updateProgress);

updateProgress();
