(function () {
  'use strict';

  // ===== Mobile Drawer Toggle =====
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');

  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    var icon = menuToggle.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      var icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-times', isOpen);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileMenu();
        document.querySelectorAll('.nav-item.open').forEach(function (item) {
          item.classList.remove('open');
        });
      }
    });

    document.addEventListener('click', function (e) {
      var header = document.querySelector('.site-header');
      if (header && !header.contains(e.target)) {
        closeMobileMenu();
        document.querySelectorAll('.nav-item.open').forEach(function (item) {
          item.classList.remove('open');
        });
      }
    });
  }

  // ===== Accessible Mobile & Touch Dropdown Toggles =====
  document.querySelectorAll('.dropdown-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var parent = btn.closest('.nav-item');
      if (!parent) return;

      var willOpen = !parent.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach(function (other) {
        if (other !== parent) {
          other.classList.remove('open');
          var otherBtn = other.querySelector('.dropdown-toggle');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      parent.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // ===== Active Nav Link Highlight =====
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== Sticky Header Shadow on Scroll =====
  var siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener(
      'scroll',
      function () {
        siteHeader.classList.toggle('scrolled', window.pageYOffset > 12);
      },
      { passive: true }
    );
  }

  // ===== Smooth Scroll for In-Page Anchors =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        closeMobileMenu();
        var headerHeight = siteHeader ? siteHeader.offsetHeight : 68;
        var top = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ===== Hero Trade Filter Tabs =====
  var filterTabs = document.querySelectorAll('.filter-tab');
  var tradeCards = document.querySelectorAll('.trade-card[data-status]');
  if (filterTabs.length && tradeCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-filter');
        filterTabs.forEach(function (t) {
          t.classList.remove('active');
        });
        tab.classList.add('active');

        tradeCards.forEach(function (card) {
          var status = card.getAttribute('data-status');
          card.style.display = filter === 'all' || status === filter ? 'block' : 'none';
        });
      });
    });
  }

  // ===== FAQ Accordion =====
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var wasOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('open');
        var q = other.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ===== Contact Form Topic Pre-Fill & Validation =====
  var contactForm = document.getElementById('contactForm');
  var topicSelect = document.getElementById('topic');
  var urlParams = new URLSearchParams(window.location.search);
  var topicParam = urlParams.get('topic');
  if (topicParam && topicSelect) {
    topicSelect.value = topicParam;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('fullName');
      var emailInput = document.getElementById('email');
      var messageInput = document.getElementById('message');
      var successBanner = document.getElementById('formSuccess');

      var nameErr = document.getElementById('fullNameError');
      var emailErr = document.getElementById('emailError');
      var msgErr = document.getElementById('messageError');

      var valid = true;
      if (nameErr) nameErr.textContent = '';
      if (emailErr) emailErr.textContent = '';
      if (msgErr) msgErr.textContent = '';

      if (!nameInput || !nameInput.value.trim()) {
        if (nameErr) nameErr.textContent = 'Please enter your full name.';
        valid = false;
      }

      var emailVal = emailInput ? emailInput.value.trim() : '';
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (emailErr) emailErr.textContent = 'Please enter a valid work email.';
        valid = false;
      }

      if (!messageInput || messageInput.value.trim().length < 10) {
        if (msgErr) msgErr.textContent = 'Please describe your requirements (min 10 characters).';
        valid = false;
      }

      if (valid && successBanner) {
        successBanner.classList.add('show');
        contactForm.reset();
      }
    });
  }
})();
