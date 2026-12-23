// Premium Styles - site behaviours
(function () {
    'use strict';

    // Mobile navigation toggle
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');

    if (navbar && navToggle) {
        navToggle.addEventListener('click', function () {
            const isOpen = navbar.classList.toggle('nav-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close the menu after a link is chosen
        navbar.querySelectorAll('.nav-menu a').forEach(function (link) {
            link.addEventListener('click', function () {
                navbar.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on Escape
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navbar.classList.contains('nav-open')) {
                navbar.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }

    // Mark the current page link in the navigation
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentFile) {
            link.setAttribute('aria-current', 'page');
        }
    });

    // Smooth scrolling for same-page links only
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (event) {
            const id = this.getAttribute('href');
            if (id.length < 2) {
                return;
            }
            const target = document.querySelector(id);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Scroll reveal animations
    const revealSelectors = [
        '.featured-item',
        '.industry-card',
        '.concept-card',
        '.process-card',
        '.product-showcase-card',
        '.value-card',
        '.feature-box',
        '.contact-form',
        '.contact-hero-content',
        '.contact-hero-image',
        '.contact-quick-item'
    ];

    const revealElements = document.querySelectorAll(revealSelectors.join(','));

    if ('IntersectionObserver' in window && revealElements.length) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(function (element) {
            element.classList.add('reveal');
            revealObserver.observe(element);
        });
    }

    // Product slideshow (one slide at a time, loops around)
    document.querySelectorAll('[data-carousel-wrapper]').forEach(function (wrapper) {
        const track = wrapper.querySelector('[data-carousel-track]');
        const prevBtn = wrapper.querySelector('[data-carousel-prev]');
        const nextBtn = wrapper.querySelector('[data-carousel-next]');
        const slides = track ? Array.from(track.querySelectorAll('[data-carousel-slide]')) : [];
        const dotsHost = wrapper.parentElement.querySelector('[data-carousel-dots]');

        if (!track || !prevBtn || !nextBtn || slides.length === 0) {
            return;
        }

        let index = 0;
        const dots = [];

        if (dotsHost) {
            slides.forEach(function (_, i) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot';
                dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
                dot.addEventListener('click', function () {
                    goTo(i);
                });
                dotsHost.appendChild(dot);
                dots.push(dot);
            });
        }

        function goTo(nextIndex) {
            index = (nextIndex + slides.length) % slides.length;
            track.style.transform = 'translateX(-' + (index * 100) + '%)';

            slides.forEach(function (slide, i) {
                slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
                slide.classList.toggle('is-active', i === index);
            });

            dots.forEach(function (dot, i) {
                dot.classList.toggle('is-active', i === index);
                dot.setAttribute('aria-current', i === index ? 'true' : 'false');
            });
        }

        prevBtn.addEventListener('click', function () {
            goTo(index - 1);
        });

        nextBtn.addEventListener('click', function () {
            goTo(index + 1);
        });

        // Keyboard arrows when focus is inside the slideshow
        wrapper.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goTo(index - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goTo(index + 1);
            }
        });

        // Swipe on touch screens
        let touchStartX = 0;
        wrapper.addEventListener('touchstart', function (event) {
            touchStartX = event.changedTouches[0].clientX;
        }, { passive: true });

        wrapper.addEventListener('touchend', function (event) {
            const deltaX = event.changedTouches[0].clientX - touchStartX;
            if (Math.abs(deltaX) > 45) {
                goTo(deltaX < 0 ? index + 1 : index - 1);
            }
        }, { passive: true });

        goTo(0);
    });
})();
