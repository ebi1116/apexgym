// Mobile navbar toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li');

let menuOpen = false;

function toggleMenu() {
  if (!hamburger) return;
  
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
  menuOpen = !menuOpen;
}

function closeMenu() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('active');
  menuOpen = false;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Navbar toggle
  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
    navItems.forEach(item => item.addEventListener('click', closeMenu));
  }
  
  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMenu(); // Close mobile menu
    });
  });

  // Simple form validation (Contact)
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.querySelector('#name').value;
      const email = document.querySelector('#email').value;
      const goal = document.querySelector('#goal').value;
      const status = document.querySelector('.form-status');
      if (name && email.includes('@') && goal) {
        status.textContent = `Thanks, ${name}. We will contact you about ${goal.toLowerCase()} soon.`;
        status.style.color = '#2f8f83';
        this.reset();
      } else {
        status.textContent = 'Please add your name, a valid email, and your training goal.';
        status.style.color = '#e64c2e';
      }
    });
  }

  // Fade in on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-on-scroll').forEach(el => {
    observer.observe(el);
  });
});
