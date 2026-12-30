/* =========================================================
   Al Hassan Quran Academy - Complete JavaScript (script.js)
   Features:
   - WhatsApp Trial Form Submission & Validation
   - Smooth Scroll for Navigation Links
   - Sticky Header Scroll Shadow Effect
   - Dynamic Copyright Year
   - Course Card Click Auto-Select in Trial Form
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  const whatsappNumber = '923232498299';
  const form = document.getElementById('whatsappForm');
  const studentNameInput = document.getElementById('studentName');
  const courseSelect = document.getElementById('courseSelect');
  const teacherPrefSelect = document.getElementById('teacherPref');
  const header = document.querySelector('header');
  const courseCards = document.querySelectorAll('#courses .card');

  /* ---------------------------------------------------------
     1. WhatsApp Free Trial Form Submission
     --------------------------------------------------------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = studentNameInput ? studentNameInput.value.trim() : '';
      const course = courseSelect ? courseSelect.value : '';
      const teacherPref = teacherPrefSelect ? teacherPrefSelect.value : 'Any Qualified Teacher';

      if (!name) {
        alert('Please enter Student / Parent Name.');
        if (studentNameInput) studentNameInput.focus();
        return;
      }

      if (!course) {
        alert('Please select a course.');
        if (courseSelect) courseSelect.focus();
        return;
      }

      const message =
        `Assalamu Alaikum Al Hassan Quran Academy,\n` +
        `My name is ${name}.\n` +
        `Course: ${course}\n` +
        `Teacher Preference: ${teacherPref}\n` +
        `I would like to book the 3 Days Free Trial.`;

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Reset form after opening WhatsApp
      form.reset();
    });
  }

  /* ---------------------------------------------------------
     2. Course Card Click -> Auto-Select Course in Trial Form
     --------------------------------------------------------- */
  if (courseCards.length > 0 && courseSelect) {
    courseCards.forEach(function (card) {
      card.style.cursor = 'pointer';
      card.setAttribute('title', 'Click to select this course for Free Trial');

      card.addEventListener('click', function () {
        const heading = card.querySelector('h3');
        if (!heading) return;

        const courseTitle = heading.textContent.trim();

        // Match card title with <select> options
        for (let i = 0; i < courseSelect.options.length; i++) {
          if (courseSelect.options[i].value.toLowerCase() === courseTitle.toLowerCase()) {
            courseSelect.selectedIndex = i;
            break;
          }
        }

        // Smooth scroll to the Free Trial form
        const trialSection = document.getElementById('trial');
        if (trialSection) {
          trialSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        if (studentNameInput) {
          setTimeout(function () {
            studentNameInput.focus();
          }, 500);
        }
      });
    });
  }

  /* ---------------------------------------------------------
     3. Smooth Scroll for All Internal Anchor Links
     --------------------------------------------------------- */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------------------------------------------------------
     4. Sticky Header Shadow on Scroll
     --------------------------------------------------------- */
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) {
        header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.28)';
      } else {
        header.style.boxShadow = '0 6px 24px rgba(0, 0, 0, 0.18)';
      }
    });
  }

  /* ---------------------------------------------------------
     5. Auto-Update Copyright Year in Footer
     --------------------------------------------------------- */
  const copyEl = document.querySelector('footer .copy');
  if (copyEl) {
    const currentYear = new Date().getFullYear();
    copyEl.innerHTML = `&copy; ${currentYear} Al Hassan Quran Academy. All rights reserved.`;
  }
});