// Sliding testimonials functionality (only runs if testimonials are on the page)
let currentTestimonial = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const prevBtn = document.querySelector('.testimonial-prev');
const nextBtn = document.querySelector('.testimonial-next');

function showTestimonial(index) {
  if (slides.length === 0) return;
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextTestimonial() {
  if (slides.length === 0) return;
  currentTestimonial = (currentTestimonial + 1) % slides.length;
  showTestimonial(currentTestimonial);
}

function prevTestimonial() {
  if (slides.length === 0) return;
  currentTestimonial = (currentTestimonial - 1 + slides.length) % slides.length;
  showTestimonial(currentTestimonial);
}

if (slides.length > 0) {
  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
    nextBtn.addEventListener('click', nextTestimonial);
  }
  // Auto-slide every 6 seconds
  setInterval(nextTestimonial, 6000);
  // Show first testimonial on load
  showTestimonial(currentTestimonial);
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('show');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
      if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
        navLinks.classList.remove('show');
      }
    });
  }
});


// ---------------------------------------------------------------
// Forms: open the visitor's email app with the message filled in.
// Change CONTACT_EMAIL below if the school uses a different inbox.
// ---------------------------------------------------------------
const CONTACT_EMAIL = 'ittafrica@gmail.com';

function openMail(subject, body) {
  window.location.href = 'mailto:' + CONTACT_EMAIL +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
}

document.addEventListener('DOMContentLoaded', () => {
  // Contact page form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (id) => (document.getElementById(id) || {}).value || '';
      openMail(v('subject') || 'Enquiry from website',
        v('message') + '\n\nName: ' + v('name') + '\nEmail: ' + v('email'));
      const msg = document.getElementById('formMessage');
      if (msg) {
        msg.className = 'form-message success';
        msg.textContent = 'Thank you. Your email app should open with your message ready to send. If it does not, email us at ' + CONTACT_EMAIL + '.';
      }
    });
  }

  // Home page "Send Us a Message" form
  const homeForm = document.querySelector('.message-form');
  if (homeForm) {
    homeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (id) => (homeForm.querySelector('#' + id) || {}).value || '';
      openMail('Website message from ' + v('name'),
        v('message') + '\n\nName: ' + v('name') + '\nEmail: ' + v('email'));
      let note = homeForm.querySelector('.form-message');
      if (!note) { note = document.createElement('p'); note.className = 'form-message'; homeForm.appendChild(note); }
      note.className = 'form-message success';
      note.textContent = 'Thank you. Your email app should open with your message ready to send.';
    });
  }

  // Newsletter sign-up (footer)
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (form.querySelector('input[type="email"]') || {}).value || '';
      openMail('Newsletter subscription request', 'Please add this email to the ITT Africa newsletter: ' + email);
      let note = form.parentElement.querySelector('.newsletter-note');
      if (!note) { note = document.createElement('p'); note.className = 'newsletter-note'; form.after(note); }
      note.textContent = 'Thank you. Your email app should open to confirm your request.';
    });
  });
});
