// FESTUS KYALO PORTFOLIO INTERACTIVITY (Comprehensive JS)

// 1. Responsive Navigation - Hamburger menu toggle for mobile
document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  
  // Toggle nav visibility on mobile
  menuToggle.addEventListener('change', function () {
    if (menuToggle.checked) {
      mainNav.classList.add('active');
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    } else {
      mainNav.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Close menu when a link is clicked (useful for single-page navigation)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function () {
      menuToggle.checked = false;
      mainNav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // 2. Smooth Scroll for internal nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // 3. Hero Section Animation (simple fade-in)
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.classList.add('fade-in');
  }

  // 4. Skills/Projects Animations on Scroll (Intersection Observer)
  const animatedSections = document.querySelectorAll('.skills-grid, .projects-grid, .about-content, .interests-grid, .education-timeline, .contact-form');
  const observerOptions = {
    threshold: 0.2
  };
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedSections.forEach(section => {
    sectionObserver.observe(section);
  });

  // 5. Contact Form Validation & Simulated Submission
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Simulate form processing (replace with actual back-end integration for production)
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      // Basic validation (HTML5 validation already in place)
      if (!name || !email || !message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
      }
      // Simulate sending (you could use EmailJS, Formspree, etc. for real submissions)
      showFormMessage('Thank you, your message has been sent! I will get back to you soon.', 'success');
      contactForm.reset();
    });
  }

  function showFormMessage(text, type = 'success') {
    let msg = document.querySelector('.form-message');
    if (!msg) {
      msg = document.createElement('div');
      msg.className = 'form-message';
      contactForm.appendChild(msg);
    }
    msg.textContent = text;
    msg.style.color = (type === 'success') ? 'limegreen' : 'crimson';
    msg.style.marginTop = '10px';
    msg.setAttribute('role', 'alert');
    setTimeout(() => {
      msg.textContent = '';
    }, 5000);
  }

  // 6. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  window.addEventListener('scroll', function () {
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100; // header height offset
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  });

  // 7. Animate social icons on hover (optional, could also use CSS)
  document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function () {
      link.classList.add('icon-bounce');
    });
    link.addEventListener('mouseleave', function () {
      link.classList.remove('icon-bounce');
    });
  });
});

// 8. Fallback for browsers that don't support IntersectionObserver
(function () {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.skills-grid, .projects-grid, .about-content, .interests-grid, .education-timeline, .contact-form').forEach(section => {
      section.classList.add('in-view');
    });
  }
})();

/* 
  NOTE: 
  - To enable project modals, lightboxes, or more advanced interactivity (like filtering projects), 
    additional JS can be added here.
  - For animations, corresponding CSS classes (.fade-in, .in-view, .icon-bounce, etc.) are required in your style.css.
*/