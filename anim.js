document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Testimonials Slider
    const dots = document.querySelectorAll('.dot');
    const testimonialItems = document.querySelectorAll('.testimonial-item');

    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));

            // Remove active class from all items and dots
            testimonialItems.forEach(item => item.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));

            // Add active class to current item and dot
            testimonialItems[slideIndex].classList.add('active');
            this.classList.add('active');
        });
    });

    // Auto-rotate testimonials
    let currentSlide = 0;

    function nextSlide() {
        testimonialItems[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        currentSlide = (currentSlide + 1) % testimonialItems.length;

        testimonialItems[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    // Change slide every 5 seconds
    setInterval(nextSlide, 5000);

    // Form submission
    const contactForm = document.querySelector('.contact-form form');
    const newsletterForm = document.querySelector('.newsletter-form');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Here you would normally send the form data to a server
        alert('Merci pour votre message. Nous vous répondrons dans les plus brefs délais.');
        this.reset();
    });

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Here you would normally send the form data to a server
        alert('Merci pour votre inscription à notre newsletter.');
        this.reset();
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.padding = '15px 0';
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });
});