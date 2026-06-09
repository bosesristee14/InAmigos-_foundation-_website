/**
 * InAmigos Foundation - Enhanced UI Interaction Controller
 * Includes advanced scroll animations, smooth parallax, and interactive effects
 */

document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initDonationEngine();
    initNavbarEffects();
    initParallaxEffect();
    initCounterAnimation();
    initSmoothScroll();
});

/**
 * Initialize Scroll Reveal Animation with Staggered Timing
 */
function initScrollReveal() {
    const animatedElements = document.querySelectorAll(".reveal");
    if (animatedElements.length === 0) return;

    const observerOptions = {
        root: null,             
        rootMargin: "-40px 0px", 
        threshold: 0.10         
    };

    const staggerGroups = new Map();

    const handleIntersection = (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const elementTop = element.getBoundingClientRect().top;

                if (!staggerGroups.has(elementTop)) {
                    staggerGroups.set(elementTop, []);
                }
                staggerGroups.get(elementTop).push(element);
                observer.unobserve(element);
            }
        });

        staggerGroups.forEach((elements) => {
            elements.forEach((element, index) => {
                const progressiveDelay = index * 120;

                window.requestAnimationFrame(() => {
                    setTimeout(() => {
                        element.classList.add("active");
                    }, progressiveDelay);
                });
            });
        });

        staggerGroups.clear();
    };

    const scrollRevealObserver = new IntersectionObserver(handleIntersection, observerOptions);

    animatedElements.forEach((element) => {
        element.style.backfaceVisibility = "hidden";
        element.style.perspective = "1000px";
        scrollRevealObserver.observe(element);
    });
}

/**
 * Counter Animation for Statistics
 */
function initCounterAnimation() {
    const statCards = document.querySelectorAll(".stat-card h3");
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/\d/g, '');

                if (!isNaN(number)) {
                    animateCounter(target, number, suffix);
                    counterObserver.unobserve(target);
                }
            }
        });
    }, observerOptions);

    statCards.forEach(card => counterObserver.observe(card));
}

function animateCounter(element, targetNumber, suffix) {
    let currentNumber = 0;
    const increment = Math.ceil(targetNumber / 50);
    const interval = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            element.textContent = targetNumber + suffix;
            clearInterval(interval);
        } else {
            element.textContent = currentNumber + suffix;
        }
    }, 30);
}

/**
 * Handle Amount Button Triggers in Donation Box Engine
 */
function initDonationEngine() {
    const amtButtons = document.querySelectorAll(".amt-btn");
    const customAmtInput = document.getElementById("custom-amt");

    if (amtButtons.length > 0 && customAmtInput) {
        amtButtons.forEach(button => {
            button.addEventListener("click", () => {
                amtButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");
                createRipple(button);
            });
        });

        customAmtInput.addEventListener("input", () => {
            amtButtons.forEach(btn => btn.classList.remove("active"));
        });
    }
}

/**
 * Navbar Effects and Sticky Behavior
 */
function initNavbarEffects() {
    const header = document.querySelector("header");
    const navLinks = document.querySelectorAll(".nav-link");
    let lastScrollTop = 0;

    window.addEventListener("scroll", () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            header.style.boxShadow = "0 8px 30px rgba(13, 148, 136, 0.15)";
        } else {
            header.style.boxShadow = "0 4px 20px rgba(13, 148, 136, 0.08)";
        }
        
        lastScrollTop = scrollTop;

        // Highlight active nav link based on scroll position
        highlightActiveNavLink();
    });

    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            navLinks.forEach(l => l.style.color = "");
            this.style.color = "var(--primary)";
        });
    });
}

function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary)';
        }
    });
}

/**
 * Parallax Scroll Effect for Hero Section
 */
function initParallaxEffect() {
    const heroSection = document.querySelector(".hero");
    if (!heroSection) return;

    window.addEventListener("scroll", () => {
        const scrollPosition = window.pageYOffset;
        heroSection.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    });
}

/**
 * Smooth Scroll Behavior Enhancement
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Create Ripple Effect on Button Click
 */
function createRipple(element) {
    const ripple = document.createElement("span");
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255, 255, 255, 0.6)";
    ripple.style.pointerEvents = "none";
    ripple.style.animation = "ripple-animation 0.6s ease-out";

    element.style.position = "relative";
    element.style.overflow = "hidden";
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}