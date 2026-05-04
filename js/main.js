// Generationally Handmade - Main JavaScript

const FORMSUBMIT_AJAX = 'https://formsubmit.co/ajax/bryleigh@genorationallyhandmade.com';

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);
            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Active navigation highlighting
    const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Scroll animations
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.product-card, .vendor-card, .about-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Newsletter forms
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button[type="submit"]');

            if (!validateEmail(emailInput.value)) {
                showFormMessage(this, 'Please enter a valid email address.', false);
                return;
            }

            setButtonLoading(submitBtn, 'Subscribing...', true);

            const data = new FormData();
            data.append('email', emailInput.value);
            data.append('_subject', 'New Newsletter Subscription - Generationally Handmade');

            const success = await postForm(data);

            if (success) {
                showFormMessage(this, "You're subscribed! Thanks for joining.", true);
                emailInput.value = '';
            } else {
                showFormMessage(this, 'Something went wrong. Please try again later.', false);
            }

            setButtonLoading(submitBtn, 'Subscribe', false);
        });
    });

    // Contact form
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('button[type="submit"]');

            setButtonLoading(submitBtn, 'Sending...', true);

            const success = await postForm(new FormData(this));

            if (success) {
                showFormMessage(this, "Message sent! I'll get back to you within 24-48 hours.", true);
                this.reset();
            } else {
                showFormMessage(this, 'Something went wrong. Please email bryleigh@genorationallyhandmade.com directly.', false);
            }

            setButtonLoading(submitBtn, 'Send Message', false);
        });
    }

    // Custom order form
    const customOrderForm = document.querySelector('.custom-form');
    if (customOrderForm) {
        customOrderForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('button[type="submit"]');

            setButtonLoading(submitBtn, 'Submitting...', true);

            const success = await postForm(new FormData(this));

            if (success) {
                showFormMessage(this, "Request submitted! I'll review your project and get back to you within 24-48 hours with a quote.", true);
                this.reset();
            } else {
                showFormMessage(this, 'Something went wrong. Please email bryleigh@genorationallyhandmade.com directly.', false);
            }

            setButtonLoading(submitBtn, 'Submit Custom Order Request', false);
        });
    }
});

// Form utility functions
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

function showFormMessage(form, message, isSuccess) {
    const existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.className = 'form-message';
    div.textContent = message;
    Object.assign(div.style, {
        padding: '1rem',
        marginTop: '1rem',
        borderRadius: '8px',
        textAlign: 'center',
        backgroundColor: isSuccess ? '#d4edda' : '#f8d7da',
        color: isSuccess ? '#155724' : '#721c24',
        border: `1px solid ${isSuccess ? '#c3e6cb' : '#f5c6cb'}`
    });

    form.appendChild(div);

    if (isSuccess) {
        setTimeout(() => {
            div.style.opacity = '0';
            div.style.transition = 'opacity 0.3s ease';
            setTimeout(() => div.remove(), 300);
        }, 8000);
    }
}

function setButtonLoading(btn, text, loading) {
    if (!btn) return;
    btn.textContent = text;
    btn.disabled = loading;
}

async function postForm(data) {
    try {
        const response = await fetch(FORMSUBMIT_AJAX, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });
        const result = await response.json();
        return result.success === 'true' || result.success === true;
    } catch {
        return false;
    }
}

// Snipcart ready event
document.addEventListener('snipcart.ready', () => {
    console.log('Snipcart is ready!');
});
