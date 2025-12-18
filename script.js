/**
 * Barakah Modest Wear - Main JavaScript
 * Handles navigation, forms, and interactive features
 */

// ==========================================
// Navigation Module
// ==========================================

const Navigation = {
    init() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navLinks = document.getElementById('navLinks');
        this.navContainer = document.querySelector('.nav-container');

        this.attachEventListeners();
    },

    attachEventListeners() {
        // Toggle mobile menu
        this.menuToggle?.addEventListener('click', () => this.toggleMenu());

        // Smooth scrolling for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => this.handleAnchorClick(e));
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
    },

    toggleMenu() {
        this.navLinks.classList.toggle('active');
    },

    closeMenu() {
        this.navLinks.classList.remove('active');
    },

    handleAnchorClick(e) {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            this.closeMenu();
        }
    },

    handleOutsideClick(e) {
        if (!this.navContainer.contains(e.target) && this.navLinks.classList.contains('active')) {
            this.closeMenu();
        }
    }
};

// ==========================================
// Forms Module
// ==========================================

const Forms = {
    init() {
        this.attachFormListeners();
    },

    attachFormListeners() {
        // Contact form
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => this.handleNewsletterSubmit(e));
        }
    },

    handleContactSubmit(e) {
        e.preventDefault();
        this.showMessage('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    },

    handleNewsletterSubmit(e) {
        e.preventDefault();
        this.showMessage('Thank you for subscribing to our newsletter!');
        e.target.reset();
    },

    showMessage(message) {
        alert(message);
    }
};

// ==========================================
// App Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    Navigation.init();
    Forms.init();
});

// ==========================================
// Legacy Support Functions
// ==========================================
// These functions are kept for backward compatibility with inline event handlers

function toggleMenu() {
    Navigation.toggleMenu();
}

function handleSubmit(e) {
    Forms.handleContactSubmit(e);
}

function subscribeNewsletter(e) {
    Forms.handleNewsletterSubmit(e);
}
