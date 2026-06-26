/* ============================================
   DIGI WASH - Premium Cleaning Service Website
   Main JavaScript
   ============================================ */

'use strict';

// ==========================================
// DOCUMENT READY
// ==========================================
document.addEventListener('DOMContentLoaded', function() {

    // === LOADER ===
    initLoader();

    // === NAVIGATION ===
    initNavigation();

    // === HERO VIDEO ===
    initHeroVideo();

    // === AOS INIT ===
    initAOS();

    // === BEFORE & AFTER SLIDERS ===
    initBeforeAfterSliders();

    // === TESTIMONIALS SWIPER ===
    initTestimonialSwiper();

    // === ANIMATED COUNTERS ===
    initCounters();

    // === BACK TO TOP ===
    initBackToTop();

    // === LIGHTBOX ===
    initLightbox();

    // === FORMS ===
    initForms();
});

// ==========================================
// LOADER
// ==========================================
function initLoader() {
    const loader = document.getElementById('loader');

    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 2000);
    });

    // Fallback: hide loader after 4s if load event doesn't fire properly
    setTimeout(function() {
        if (!loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
        }
    }, 4000);
}

// ==========================================
// NAVIGATION
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Create overlay for mobile
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on overlay click
    overlay.addEventListener('click', function() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close menu on link click
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';

            // Update active link
            navLinks.forEach(function(l) { l.classList.remove('active'); });
            link.classList.add('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    });

    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
}

// ==========================================
// SITE VIDEO BACKGROUND — play on scroll, pause after 15s idle
// ==========================================
function initHeroVideo() {
    const video = document.getElementById('siteVideo');
    if (!video) return;

    let pauseTimer = null;

    function startVideo() {
        video.play().catch(function() {});

        // Reset the idle timer
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(function() {
            video.pause();
        }, 15000);
    }

    // Play on scroll, and keep extending the idle timer on each scroll
    window.addEventListener('scroll', startVideo, { passive: true });
}

// ==========================================
// AOS INITIALIZATION
// ==========================================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 100
        });
    }
}

// ==========================================
// BEFORE & AFTER SLIDERS
// ==========================================
function initBeforeAfterSliders() {
    const sliders = document.querySelectorAll('.ba-slider');

    sliders.forEach(function(slider) {
        const wrapper = slider.querySelector('.ba-slider-wrapper');
        const afterImg = slider.querySelector('.ba-after');
        const handle = slider.querySelector('.ba-handle');
        let isDragging = false;

        function updateSlider(x) {
            const rect = slider.getBoundingClientRect();
            let pos = (x - rect.left) / rect.width;
            pos = Math.max(0.1, Math.min(0.9, pos));
            const percent = pos * 100;

            afterImg.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
            handle.style.left = percent + '%';
        }

        function onStart(e) {
            isDragging = true;
            e.preventDefault();
        }

        function onMove(e) {
            if (!isDragging) return;
            e.preventDefault();

            let clientX;
            if (e.touches) {
                clientX = e.touches[0].clientX;
            } else {
                clientX = e.clientX;
            }
            updateSlider(clientX);
        }

        function onEnd() {
            isDragging = false;
        }

        // Mouse events
        slider.addEventListener('mousedown', onStart);
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onEnd);

        // Touch events
        slider.addEventListener('touchstart', onStart, { passive: false });
        window.addEventListener('touchmove', onMove, { passive: false });
        window.addEventListener('touchend', onEnd);

        // Click to move
        slider.addEventListener('click', function(e) {
            if (!isDragging) {
                updateSlider(e.clientX);
            }
        });

        // Initialize position
        const rect = slider.getBoundingClientRect();
        updateSlider(rect.left + rect.width * 0.5);
    });
}

// ==========================================
// TESTIMONIALS SWIPER
// ==========================================
function initTestimonialSwiper() {
    if (typeof Swiper === 'undefined') return;

    new Swiper('.testimonialSwiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            }
        }
    });
}

// ==========================================
// ANIMATED COUNTERS
// ==========================================
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    let animated = false;

    function animateCounters() {
        if (animated) return;

        counters.forEach(function(counter) {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = Math.max(1, Math.floor(target / 60));
            let current = 0;

            const interval = setInterval(function() {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(interval);
                }
                counter.textContent = current + (target === 99 ? '%' : '+');
            }, duration / (target / step));
        });

        animated = true;
    }

    // Trigger on scroll
    const counterRow = document.querySelector('.counter-row');
    if (counterRow) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counterRow);
    }

    // Also trigger hero stats on view
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const heroObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    heroObserver.disconnect();
                }
            });
        }, { threshold: 0.5 });

        heroObserver.observe(heroStats);
    }
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// LIGHTBOX CONFIG
// ==========================================
function initLightbox() {
    if (typeof lightbox !== 'undefined') {
        lightbox.option({
            'resizeDuration': 300,
            'wrapAround': true,
            'albumLabel': 'Image %1 of %2',
            'fadeDuration': 300,
            'imageFadeDuration': 300
        });
    }
}

// ==========================================
// FORM HANDLING
// ==========================================
function initForms() {
    const WHATSAPP_NUMBER = '919849308993';

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const location = document.getElementById('location').value.trim();
            const message = document.getElementById('message').value.trim();

            const whatsappMsg = encodeURIComponent(
                '*New Booking Enquiry – Digi Wash*%0A%0A' +
                '*Name:* ' + name + '%0A' +
                '*Phone:* ' + phone + '%0A' +
                '*Email:* ' + email + '%0A' +
                '*Service:* ' + service + '%0A' +
                '*Location:* ' + location + '%0A' +
                '*Message:* ' + message
            );

            const submitBtn = contactForm.querySelector('.contact-submit');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting to WhatsApp...';
            submitBtn.disabled = true;

            setTimeout(function() {
                window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + whatsappMsg, '_blank');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = '#10B981';

                setTimeout(function() {
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 800);
        });
    }

    // Corporate form
    const corporateForm = document.getElementById('corporateForm');
    if (corporateForm) {
        corporateForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const inputs = corporateForm.querySelectorAll('input, select, textarea');
            const labels = ['Company Name', 'Your Name', 'Email', 'Phone', 'Service Type', 'Requirements'];
            let whatsappMsg = '*Corporate Inquiry – Digi Wash*%0A%0A';

            inputs.forEach(function(input, index) {
                if (labels[index]) {
                    whatsappMsg += '*' + labels[index] + ':* ' + input.value.trim() + '%0A';
                }
            });

            const submitBtn = corporateForm.querySelector('.corporate-submit');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting to WhatsApp...';
            submitBtn.disabled = true;

            setTimeout(function() {
                window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(decodeURIComponent(whatsappMsg)), '_blank');
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Inquiry Sent!';
                submitBtn.style.background = '#10B981';

                setTimeout(function() {
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Inquiry';
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    corporateForm.reset();
                }, 3000);
            }, 800);
        });
    }
}
