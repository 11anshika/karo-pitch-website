/* ============================================================
   KARO PITCH — APPLY PAGE JAVASCRIPT (apply.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── NAV SCROLL ── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 60
      ? 'rgba(13,13,13,0.97)'
      : 'rgba(13,13,13,0.95)';
  });

  /* ── FAQ ACCORDION ── */
  window.toggleFaq = function (el) {
    const answer = el.nextElementSibling;
    const isOpen = el.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-q').forEach(q => {
      q.classList.remove('open');
      q.nextElementSibling.classList.remove('open');
    });

    // Open clicked (if it was closed)
    if (!isOpen) {
      el.classList.add('open');
      answer.classList.add('open');
    }
  };

  /* ── FORM SUBMISSION ── */
  window.submitForm = function () {
    const requiredIds = [
      'f-name', 'f-email', 'f-phone',
      'f-startup', 'f-cat', 'f-stage',
      'f-city', 'f-funding', 'f-problem'
    ];

    let isValid = true;

    requiredIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.style.borderColor = '#FF4444';
        isValid = false;
      } else {
        el.style.borderColor = '';
      }
    });

    if (!isValid) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    // Show success screen
    document.getElementById('appForm').style.display = 'none';
    const successMsg = document.getElementById('successMsg');
    successMsg.style.display = 'block';

    // Smooth scroll to success
    window.scrollTo({
      top: successMsg.getBoundingClientRect().top + window.scrollY - 120,
      behavior: 'smooth'
    });
  };

  /* ── REAL-TIME FIELD VALIDATION (clear red on input) ── */
  document.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      if (el.value.trim()) el.style.borderColor = '';
    });
  });

});
