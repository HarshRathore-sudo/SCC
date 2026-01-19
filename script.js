/**
 * SHILLONG CHAMBER CHOIR - Portfolio Website
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initSmoothScroll();
    initScrollAnimations();
    initDustParticles();
    initContactForm();
});

/**
 * NAVBAR - Transparent to Solid on Scroll
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Change navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.remove('transparent');
            navbar.classList.add('solid');
        } else {
            navbar.classList.remove('solid');
            navbar.classList.add('transparent');
        }

        // Update active section highlighting
        updateActiveSection(sections, navLinks);
    });
}

/**
 * Update Active Section in Navbar
 */
function updateActiveSection(sections, navLinks) {
    let currentSection = '';
    const scrollPos = window.scrollY + 150; // Offset for navbar height

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

/**
 * SMOOTH SCROLL for Anchor Links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link, .btn-primary');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const navbarHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/**
 * SCROLL ANIMATIONS - Fade In on Scroll
 */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
}

/**
 * DUST PARTICLES - Subtle Floating Effect in Hero
 */
function initDustParticles() {
    const hero = document.getElementById('opening');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createDustParticle(hero);
    }
}

function createDustParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'dust-particle';

    // Random positioning
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // Random size
    const size = Math.random() * 3 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Random animation delay and duration
    particle.style.animationDelay = `${Math.random() * 15}s`;
    particle.style.animationDuration = `${Math.random() * 10 + 15}s`;

    // Random opacity
    particle.style.opacity = Math.random() * 0.5 + 0.2;

    container.appendChild(particle);
}

/**
 * CONTACT FORM - Basic Handling
 */
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // In a real implementation, you would send this to a server
            console.log('Form submitted:', data);

            // Show success message
            alert('Thank you for your inquiry! We will get back to you shortly.');

            // Reset form
            form.reset();
        });
    }
}

/**
 * PARALLAX EFFECT (Optional - Subtle)
 * Uncomment to enable parallax on hero section
 */
/*
function initParallax() {
  const hero = document.getElementById('opening');
  const heroContent = hero.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const rate = scrolled * 0.3;
    
    if (scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${rate}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
  });
}
*/
