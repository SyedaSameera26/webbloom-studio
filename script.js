
// WebBloom Studio - Interactive Features

// 1. Smooth scrolling for navigation links
document.querySelectorAll('nav a, .btn').forEach(link => {
  link.addEventListener('click', function(event) {
    const targetId = this.getAttribute('href');

    if (targetId && targetId.startsWith('#')) {
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// 2. Reveal sections when scrolling
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12
});

sections.forEach(section => {
  section.classList.add('reveal');
  observer.observe(section);
});

// 3. Automatically update footer year
const footerText = document.querySelector('footer p:last-child');

if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} WebBloom Studio. All rights reserved.`;
}

// 4. Back to top button
const topButton = document.createElement('button');

topButton.textContent = '↑';
topButton.className = 'top-button';
topButton.setAttribute('aria-label', 'Back to top');

document.body.appendChild(topButton);

window.addEventListener('scroll', () => {
  topButton.classList.toggle('show', window.scrollY > 400);
});

topButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
    }

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');

        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', isOpen);
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    });

    navLinks.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });
}


// CONTACT FORM

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('clientName').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const project = document.getElementById('projectType').value.trim();
  const message = document.getElementById('clientMessage').value.trim();

  const subject = encodeURIComponent('New Website Enquiry');
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject: ${project}\nMessage: ${message}`
  );

  const recipient = 'syedasameera262801@gmail.com';

  window.location.href =
    `mailto:${recipient}?subject=${subject}&body=${body}`;
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function () {
        loader.style.display = "none";
    }, 600);
});