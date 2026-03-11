// Theme Toggle Logic
document.addEventListener("DOMContentLoaded", function() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    // Check for saved theme preference or default to 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        // Add rotation animation to button
        themeToggleBtn.style.animation = 'none';
        moonIcon.style.transform = 'rotateY(360deg) rotateZ(180deg)';
        sunIcon.style.transform = 'rotateY(360deg) rotateZ(180deg)';

        setTimeout(() => {
            themeToggleBtn.style.animation = '';
            moonIcon.style.transform = 'rotateY(0deg)';
            sunIcon.style.transform = 'rotateY(180deg)';
        }, 300);

        // Switch theme
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcons(newTheme);
    });

    function updateThemeIcons(theme) {
        if (theme === 'light') {
            // Show moon, hide sun
            moonIcon.style.opacity = '1';
            moonIcon.style.transform = 'rotateY(0deg)';
            sunIcon.style.opacity = '0';
            sunIcon.style.transform = 'rotateY(180deg)';
        } else {
            // Show sun, hide moon
            moonIcon.style.opacity = '0';
            moonIcon.style.transform = 'rotateY(180deg)';
            sunIcon.style.opacity = '1';
            sunIcon.style.transform = 'rotateY(0deg)';
        }
    }
});

// Smooth Scroll to Sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.6s ease-out forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.custom-card, .contact-card, .service-card').forEach(card => {
    observer.observe(card);
});

// Add ripple effect to buttons
document.querySelectorAll('.btn-custom').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add active state to navbar links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Disable theme toggle bounce on hover, enable on load
window.addEventListener('load', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    themeToggleBtn.style.animation = 'smoothBounce 2s ease-in-out infinite';
});