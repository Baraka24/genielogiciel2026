const links = [...document.querySelectorAll('.nav-link')];
const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

function updateActiveSection() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections[sections.length - 1]
    : [...sections].reverse().find(section => section.getBoundingClientRect().top <= window.innerHeight * 0.3) || sections[0];
  if (current) {
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`));
  }
}

links.forEach(link => link.addEventListener('click', () => {
  links.forEach(item => item.classList.toggle('active', item === link));
}));
window.addEventListener('scroll', updateActiveSection, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();
