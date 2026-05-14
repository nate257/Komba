// Carousel slide animations
const carousel = document.getElementById('carousel');
if (carousel) {
    carousel.addEventListener('slide.bs.carousel', function(e) {
        // Remove animation classes from old slide
        const oldSlide = e.relatedTarget;
        const oldElements = oldSlide.querySelectorAll('.carousel-caption p, .carousel-caption h1, .carousel-caption .btn');
        oldElements.forEach(element => {
            element.classList.remove('animated', 'fadeInRight', 'fadeInLeft', 'fadeInUp');
        });
    });
    
    carousel.addEventListener('slid.bs.carousel', function(e) {
        // Add animation classes to new slide
        const newSlide = e.relatedTarget;
        const captionP = newSlide.querySelector('.carousel-caption p');
        const captionH1 = newSlide.querySelector('.carousel-caption h1');
        const captionBtn = newSlide.querySelector('.carousel-caption .btn');
        
        if (captionP) {
            captionP.classList.add('animated', 'fadeInRight');
        }
        if (captionH1) {
            captionH1.classList.add('animated', 'fadeInLeft');
        }
        if (captionBtn) {
            captionBtn.classList.add('animated', 'fadeInUp');
        }
    });
}

// Smooth scrolling for navigation links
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

// Sticky Navbar
window.addEventListener('scroll', function() {
    const navBar = document.querySelector('.nav-bar');
    if (window.scrollY > 90) {
        navBar.classList.add('nav-sticky');
    } else {
        navBar.classList.remove('nav-sticky');
    }
});

// Counter animation
function animateCounter(element) {
    const targetValue = element.getAttribute('data-toggle');
    const target = parseInt(targetValue, 10);
    
    // Skip if target is not a valid number
    if (isNaN(target)) {
        return;
    }
    
    const duration = 2000;
    let current = 0;
    const increment = target / (duration / 50);

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 50);
}

// Initialize counters when they come into view
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.getAttribute('data-toggle') === 'counter-up') {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-toggle="counter-up"]').forEach(el => {
    observer.observe(el);
});

// Contact form submission
document.querySelectorAll('.contact-form form').forEach(form => {
    form.addEventListener('submit', function(e) {
        // Form will be submitted via FormSubmit.co
        // No need to prevent default - let the form submit naturally
    });
});

// Navbar active link
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('div[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Close mobile menu when a link is clicked
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
    const navbarCollapse = document.querySelector('#navbarCollapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarToggler && navbarToggler.offsetParent !== null) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
});

console.log('A&P GROUP Website loaded successfully!');