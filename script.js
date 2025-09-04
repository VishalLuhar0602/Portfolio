document.addEventListener('DOMContentLoaded', () => {

    // ========== THEME SWITCHER LOGIC ==========
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });

    // ========== HEADER SHADOW ON SCROLL ==========
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========== HAMBURGER MENU LOGIC ==========
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('nav-active');
        body.classList.toggle('nav-open');

        // Animate Links
        links.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Hamburger Animation
        hamburger.classList.toggle('toggle');
    });
    
    // Close nav when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('nav-active')){
                navLinks.classList.remove('nav-active');
                body.classList.remove('nav-open');
                hamburger.classList.remove('toggle');
                links.forEach(link => link.style.animation = '');
            }
        });
    });


    // ========== SCROLL-IN ANIMATION ==========
    const sections = document.querySelectorAll('.content-section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ========== HERO SUBTITLE TYPING EFFECT ==========
    const subtitleElement = document.getElementById('hero-subtitle');
    const subtitles = ["Full-Stack Web Developer", "MERN Stack Specialist", "Creative Problem Solver"];
    let subtitleIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (charIndex < subtitles[subtitleIndex].length) {
            subtitleElement.textContent += subtitles[subtitleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 2000);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            subtitleElement.textContent = subtitles[subtitleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            subtitleIndex = (subtitleIndex + 1) % subtitles.length;
            setTimeout(type, 500);
        }
    }
    
    // Add a small delay to start typing
    setTimeout(type, 500);

});

// Keyframes for link fade-in are needed in JS for dynamic calculation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes navLinkFade {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0px);
    }
}
`;
document.head.appendChild(styleSheet);
