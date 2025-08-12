// =========== toggle icon navbar ==============
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});

// =========== scroll section active link & sticky navbar ==============
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
  const top = window.scrollY;

  sections.forEach(sec => {
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`header nav a[href*=${id}]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });

  // sticky navbar
  const header = document.querySelector('header');
  header.classList.toggle('sticky', top > 100);

  // close mobile menu on scroll
  menuIcon.classList.remove('bx-x');
  navbar.classList.remove('active');
});

// =========== ScrollReveal setup ==============
if (typeof ScrollReveal !== 'undefined') {
  ScrollReveal({
    reset: false,
    distance: '60px',
    duration: 1200,
    delay: 150
  });

  ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
  ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
  ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
  ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
}

// =========== typed js setup ==============
if (typeof Typed !== 'undefined') {
  new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Full Stack Developer', 'Web Designer'],
    typeSpeed: 80,
    backSpeed: 60,
    backDelay: 1200,
    loop: true
  });
}

// =========== Vanilla Tilt for portfolio boxes ==============
if (typeof VanillaTilt !== 'undefined') {
  VanillaTilt.init(document.querySelectorAll('.portfolio-box'), {
    max: 12,
    speed: 400,
    glare: true,
    "max-glare": 0.15,
    scale: 1.02
  });
}

// =========== small niceties ==============
const yearElem = document.getElementById('year');
if (yearElem) {
  yearElem.textContent = new Date().getFullYear();
}

// =========== EmailJS Contact Form Submit ==============
emailjs.init("ujXo3-orUgt1L0J6k");  // Replace with your EmailJS User ID

const contactForm = document.querySelector('.contact form');

if (contactForm) {
  const submitBtn = contactForm.querySelector('input[type="submit"]');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    submitBtn.value = "Sending...";
    submitBtn.disabled = true;

    emailjs.sendForm('service_zh5urpg', 'template_xdbukvg', this)  // Replace with your service ID & template ID
      .then(() => {
        submitBtn.value = "Sent ✅";
        contactForm.reset();
        setTimeout(() => {
          submitBtn.value = "Send Message";
          submitBtn.disabled = false;
        }, 3000);
      }, (error) => {
        alert('Failed to send message: ' + error.text);
        submitBtn.value = "Send Message";
        submitBtn.disabled = false;
      });
  });

}
// =========== portfolio filters ==============
// Portfolio Filter Logic
document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const boxes = document.querySelectorAll('.portfolio-box');

  function setActive(btn) {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  function filterProjects(category) {
    boxes.forEach(box => {
      const match = category === 'all' || box.dataset.category === category;
      if (match) {
        box.style.display = 'block';
        box.classList.remove('hide-anim');
        box.classList.add('show-anim');
      } else {
        box.classList.remove('show-anim');
        box.classList.add('hide-anim');
        setTimeout(() => box.style.display = 'none', 300);
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setActive(btn);
      filterProjects(btn.dataset.filter);
    });
  });

  filterProjects('all'); // show all by default
});
