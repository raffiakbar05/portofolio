import './bootstrap';

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');
    const navAnchors = document.querySelectorAll('.navbar-links a[href^="#"]');
    const iconBars = menuToggle?.querySelector('.icon-bars');
    const iconClose = menuToggle?.querySelector('.icon-close');
    const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'contact'];

    const setMenuState = (open) => {
        if (!navbarLinks || !menuToggle) return;
        navbarLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (iconBars && iconClose) {
            iconBars.style.display = open ? 'none' : 'block';
            iconClose.style.display = open ? 'block' : 'none';
        }
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navbarLinks?.classList.contains('open');
            setMenuState(!isOpen);
        });
    }

    const updateNavbarOnScroll = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }

        const currentScrollPos = window.scrollY + 100;
        let currentActive = null;

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);
            if (
                section &&
                currentScrollPos >= section.offsetTop &&
                currentScrollPos < section.offsetTop + section.offsetHeight
            ) {
                currentActive = id;
            }
        });

        if (currentActive) {
            navAnchors.forEach((link) => {
                const target = link.getAttribute('href')?.replace('#', '');
                link.classList.toggle('active', target === currentActive);
            });
        }
    };

    window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });
    updateNavbarOnScroll();

    // Smooth scroll for navbar links & CTA buttons
    document.querySelectorAll('a[href^="#"], [data-scroll-target]').forEach((el) => {
        el.addEventListener('click', (e) => {
            const targetId =
                el.getAttribute('data-scroll-target') ||
                el.getAttribute('href')?.replace('#', '');
            if (!targetId) return;

            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
                setMenuState(false);
            }
        });
    });

    // Experience accordion
    const expButtons = document.querySelectorAll('.experience-row');
    expButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.experience-item');
            if (!item) return;
            const willOpen = !item.classList.contains('open');

            document.querySelectorAll('.experience-item').forEach((other) => {
                other.classList.remove('open');
                other.querySelector('.experience-row')?.setAttribute('aria-expanded', 'false');
            });

            if (willOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Scroll reveal animation (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal-section, .reveal-card');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }
});
