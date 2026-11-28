// تظليل لينك القسم اللي انت واقف فيه في شريط التنقل
const sections = document.querySelectorAll('header[id], section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.style.background = a.getAttribute('href') === '#' + current ? '#eef1f5' : '';
    a.style.color = a.getAttribute('href') === '#' + current ? '#0d5bd7' : '';
  });
});
