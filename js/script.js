(function() {
  'use strict';

  // ===== Mobile Menu Toggle =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      const icon = this.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          const icon = menuToggle.querySelector('i');
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // ===== Active Nav Link Highlight (based on filename) =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== Navbar Scroll Effect =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 40, 80, 0.12)';
      } else {
        navbar.style.padding = '16px 0';
        navbar.style.boxShadow = '0 2px 16px rgba(0, 40, 80, 0.08)';
      }
    });
  }

  // ===== Scroll Animation =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-header, .service-card, .industry-card, .timeline-step, .solution-item, .faq-item, .contact-detail').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== FAQ Accordion =====
  document.querySelectorAll('.faq-item h3').forEach(question => {
    question.addEventListener('click', function() {
      const parent = this.parentElement;
      const wasOpen = parent.classList.contains('open');

      // Optional: close others
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
      });

      if (!wasOpen) {
        parent.classList.add('open');
      }
    });
  });

  // ===== Contact Form Handler =====
 

  // ===== Demo / Contact CTA Alerts =====
  document.querySelectorAll('.nav-cta').forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Let contact.html links work naturally
      const href = this.getAttribute('href');
      if (href && href.includes('contact')) return;

      if (this.textContent.trim().includes('Demo')) {
        e.preventDefault();
        window.location.href = 'contact.html?topic=demo';
      }
    });
  });

  // ===== Pre-fill form topic from URL =====
  const urlParams = new URLSearchParams(window.location.search);
  const topic = urlParams.get('topic');
  if (topic && document.getElementById('topic')) {
    document.getElementById('topic').value = topic;
  }

})();