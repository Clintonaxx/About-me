// Basic interactions and scroll animations

const header = document.getElementById('header');
const nav = document.getElementById('nav');
const toggle = document.getElementById('menuToggle');
const fadeItems = document.querySelectorAll('.fade-in');

// Header shadow after scroll
window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav toggle
toggle.addEventListener('click', function () {
    nav.classList.toggle('active');
    toggle.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-item').forEach(function (item) {
    item.addEventListener('click', function () {
        nav.classList.remove('active');
        toggle.classList.remove('active');
    });
});

// Intersection Observer for fade-in blocks
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

// observe each fade-in item
fadeItems.forEach(function (el) {
    observer.observe(el);
});

// Basic form submit handling (prevents actual submit in demo)
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        // simple feedback — replace with actual handling as needed
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            setTimeout(function () {
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
                form.reset();
                alert('Message sent (demo). Replace with real submit.');
            }, 900);
        }
    });
}
