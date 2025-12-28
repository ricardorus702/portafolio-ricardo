/* =============================================
   INICIO/HERO JAVASCRIPT - Ricardo Sullca Portfolio
   Animaciones y efectos interactivos
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {
    // Typing effect for subtitle (optional enhancement)
    const subtitle = document.querySelector('.hero-subtitle');

    // Parallax effect on mouse move
    const hero = document.querySelector('.hero');
    const profileWrapper = document.querySelector('.profile-wrapper');

    if (hero && profileWrapper) {
        hero.addEventListener('mousemove', function (e) {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / 50;
            const y = (e.clientY - rect.top - rect.height / 2) / 50;

            profileWrapper.style.transform = `translate(${x}px, ${y}px)`;
        });

        hero.addEventListener('mouseleave', function () {
            profileWrapper.style.transform = 'translate(0, 0)';
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with animation class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = button.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;
            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function () {
            const nextSection = document.querySelector('#sobre-mi') || document.querySelector('section:nth-of-type(2)');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Console welcome message
    console.log('%c¡Bienvenido al portafolio de Ricardo Sullca!',
        'color: #AD46FF; font-size: 20px; font-weight: bold;');
    console.log('%cDesarrollador Frontend Junior',
        'color: #DAB2FF; font-size: 14px;');
});
