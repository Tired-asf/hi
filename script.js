document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // Header scrolled state
    // ==========================================================================
    const header = document.querySelector('.site-header');
    const handleScrollHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Initial check

    // ==========================================================================
    // Mobile Navigation Menu
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    };

    const openMenu = () => {
        navMenu.classList.add('open');
        menuToggle.classList.add('open');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Lock scrolling when menu is open
    };

    const closeMenu = () => {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Unlock scrolling
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
            
            // Smooth Scroll Fallback (in case CSS scroll-behavior: smooth isn't supported)
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - header.offsetHeight;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Close menu when clicking outside of the menu
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // ==========================================================================
    // Active Navigation Highlighting on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    const activeNavObserverOptions = {
        root: null,
        // Trigger highlight when section occupies middle 60% of viewport
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0
    };

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, activeNavObserverOptions);

    sections.forEach(section => {
        activeNavObserver.observe(section);
    });

    // ==========================================================================
    // Scroll Reveal Animations
    // ==========================================================================
    const revealItems = document.querySelectorAll('.reveal-item');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger reveal when item is 100px above screen bottom
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once it has loaded, we no longer need to watch it
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });
});
