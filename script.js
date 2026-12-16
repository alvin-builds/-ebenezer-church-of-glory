/* ==========================================================================
   EBENEZER CHURCH OF GLORY - INTERACTIVE FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Hamburger Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link on mobile
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // 2. Navbar Shadow & Back to Top Button on Scroll
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Fade-in Scroll Animations (Intersection Observer)
  const faders = document.querySelectorAll('.fade-in');
  const appearOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(fader => appearOnScroll.observe(fader));

  // 4. Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById('fullName');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');
      const feedback = document.getElementById('contactFeedback');

      // Reset errors
      [name, email, subject, message].forEach(field => {
        field.classList.remove('error');
        const errSpan = field.nextElementSibling;
        if (errSpan) errSpan.classList.remove('visible');
      });

      // Validate Name
      if (name.value.trim().length < 2) {
        showError(name, 'Please enter your full name.');
        isValid = false;
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        isValid = false;
      }

      // Validate Subject
      if (subject.value.trim() === '') {
        showError(subject, 'Please select a topic.');
        isValid = false;
      }

      // Validate Message
      if (message.value.trim().length < 10) {
        showError(message, 'Please enter a message of at least 10 characters.');
        isValid = false;
      }

      if (isValid) {
        feedback.textContent = 'Thank you for reaching out to Ebenezer Church of Glory. Our pastoral team will respond within 24 hours.';
        feedback.className = 'form-feedback success';
        contactForm.reset();
      }
    });
  }

  function showError(input, msg) {
    input.classList.add('error');
    const errSpan = input.nextElementSibling;
    if (errSpan) {
      errSpan.textContent = msg;
      errSpan.classList.add('visible');
    }
  }

  // 5. Newsletter Subscription Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const msg = document.getElementById('newsletterMsg');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(input.value.trim())) {
        msg.textContent = 'Please enter a valid email address.';
        msg.style.color = '#F87171';
        return;
      }

      msg.textContent = 'Welcome! You are subscribed to weekly devotionals and church updates.';
      msg.style.color = '#60A5FA';
      input.value = '';
    });
  }
});


