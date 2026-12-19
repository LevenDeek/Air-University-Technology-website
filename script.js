'use strict';

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Scroll progress indicator.
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Highlight the navigation item for the visible section.
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

// Admission inquiry validation. This demo validates locally; it does not send data to a server.
const inquiryForm = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');

if (inquiryForm && formStatus) {
  const fields = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    mobile: document.getElementById('mobile'),
    program: document.getElementById('program'),
    message: document.getElementById('message')
  };

  const errorElements = {
    fullName: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    mobile: document.getElementById('mobileError'),
    program: document.getElementById('programError'),
    message: document.getElementById('messageError')
  };

  function setFieldError(fieldName, message) {
    const field = fields[fieldName];
    const error = errorElements[fieldName];
    if (field) field.classList.toggle('invalid', Boolean(message));
    if (error) error.textContent = message;
  }

  function validateForm() {
    let isValid = true;
    const nameValue = fields.fullName.value.trim();
    const emailValue = fields.email.value.trim();
    const mobileValue = fields.mobile.value.trim();
    const programValue = fields.program.value;
    const messageValue = fields.message.value.trim();

    const errors = {
      fullName: nameValue.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue) ? '' : 'Please enter a valid email address.',
      mobile: /^[+\d\s()-]+$/.test(mobileValue) && mobileValue.replace(/\D/g, '').length >= 7 && mobileValue.replace(/\D/g, '').length <= 15
        ? '' : 'Please enter a valid mobile number (7–15 digits).',
      program: programValue ? '' : 'Please select an academic program.',
      message: messageValue.length >= 10 ? '' : 'Please write at least 10 characters about your inquiry.'
    };

    Object.entries(errors).forEach(([fieldName, message]) => {
      setFieldError(fieldName, message);
      if (message) isValid = false;
    });
    return isValid;
  }

  Object.entries(fields).forEach(([fieldName, field]) => {
    if (!field) return;
    field.addEventListener('input', () => {
      setFieldError(fieldName, '');
      formStatus.textContent = '';
      formStatus.classList.remove('error');
    });
    field.addEventListener('change', () => {
      setFieldError(fieldName, '');
      formStatus.textContent = '';
      formStatus.classList.remove('error');
    });
  });

  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    formStatus.classList.remove('error');

    if (!validateForm()) {
      formStatus.textContent = 'Please review the highlighted fields and try again.';
      formStatus.classList.add('error');
      const firstInvalid = inquiryForm.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const firstName = fields.fullName.value.trim().split(/\s+/)[0];
    formStatus.textContent = `Thank you, ${firstName}! Your inquiry passed the demo validation. No information has been sent or stored.`;
    inquiryForm.reset();
    Object.keys(fields).forEach((fieldName) => setFieldError(fieldName, ''));
  });
}

// Keep the footer year current.
const currentYear = document.getElementById('currentYear');
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
