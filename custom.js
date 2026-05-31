// Typewriter Effect
document.addEventListener('DOMContentLoaded', function() {
    
    setTimeout(() => {
        const titleElement = document.querySelector('#typed-title');
        const subtitleElement = document.querySelector('#typed-subtitle');

        if (titleElement) {
            
            titleElement.textContent = '';
            
            new Typed('#typed-title', {
                strings: ['Yasmine Klein', 'Yasklein'],
                typeSpeed: 100,
                startDelay: 500,
                backSpeed: 70,
                backDelay: 3000,
                loop: true,
                showCursor: false,
                fadeOut: false,
            });
        }

        if (subtitleElement) {
            
            subtitleElement.textContent = 'Front-end Developer';
            
            setTimeout(() => {
                new Typed('#typed-subtitle', {
                    strings: [
                        'Business Administrator',
                        'Front-end Developer',
                        '<span style="white-space: nowrap;">Functional Programming <span style="color: #eb87e4ff; font-size: 1.2em;">❤️</span></span>',
                        'Automation Enthusiast'
                    ],
                    typeSpeed: 60,
                    backSpeed: 40,
                    backDelay: 2000,
                    startDelay: 500,
                    loop: true,
                    showCursor: false,
                    fadeOut: false,
                    contentType: 'html',
                    smartBackspace: false,
                    onBegin: function(self) {
                       
                        const preloadSpan = document.createElement('span');
                        preloadSpan.innerHTML = '❤️';
                        preloadSpan.style.position = 'absolute';
                        preloadSpan.style.opacity = '0';
                        preloadSpan.style.pointerEvents = 'none';
                        document.body.appendChild(preloadSpan);
                        setTimeout(() => document.body.removeChild(preloadSpan), 100);
                    }
                });
            }, 2500); 
        }
    }, 100);
});

// Navigation & Smooth Scrolling
class Navigation {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.navToggle = document.querySelector('.nav-toggle');
        this.navLinks = document.querySelector('.nav-links');
        
        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupSmoothScrolling();
        this.setupMobileMenu();
        this.setupActiveNavLinks();
    }

    setupScrollEffect() {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                this.nav.classList.add('scrolled');
                this.nav.style.background = 'rgba(23, 15, 42, 0.95)';
                this.nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
            } else {
                this.nav.classList.remove('scrolled');
                this.nav.style.background = 'transparent';
                this.nav.style.boxShadow = 'none';
            }
            
            lastScroll = currentScroll;
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    this.closeMobileMenu();
                } else {
                    console.error(`Elemento ${targetId} não encontrado! Verifique o ID no HTML.`);
                }    
                
            });
        });
    }

    setupMobileMenu() {
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
        
        document.addEventListener('click', (e) => {
            if (this.navLinks.classList.contains('active') && 
                !this.nav.contains(e.target)) {
                this.closeMobileMenu();
            }
        });
    }

    toggleMobileMenu() {
        this.navLinks.classList.toggle('active');
        this.navToggle.classList.toggle('active');
    }

    closeMobileMenu() {
        if(this.navLinks.classList.contains('active')) {
            this.navLinks.classList.remove('active');
            this.navToggle.classList.remove('active');
        }
    }

    setupActiveNavLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        }, { threshold: 0.3 });
        
        sections.forEach(section => observer.observe(section));
    }
}

class AnimationOnScroll {
    constructor() {
        this.observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.observerOptions);
        this.observeElements();
    }

    observeElements() {
        const elements = document.querySelectorAll([
            '.project-details',
            '.project-links',
            '.hero-text h1',
            '.hero-text p',
            '.contact-text',
            '.social-link'
        ].join(','));
        
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            this.observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                this.observer.unobserve(entry.target);
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
    new AnimationOnScroll();
    document.body.style.opacity = '1';
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    }
    

    if (e.altKey) {
        const sections = ['home', 'projects', 'contact']; 
        // ------------------------------------
        
        let currentSectionIndex = 0;
        
        sections.forEach((id, index) => {
            const el = document.getElementById(id);
            if (el) {
                const rect = el.getBoundingClientRect();
                
                if (rect.top >= -200 && rect.top < 400) {
                    currentSectionIndex = index;
                }
            }
        });

        if (e.key === 'ArrowDown' && currentSectionIndex < sections.length - 1) {
            e.preventDefault();
            const nextSection = document.getElementById(sections[currentSectionIndex + 1]);
            if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
            
        } else if (e.key === 'ArrowUp' && currentSectionIndex > 0) {
            e.preventDefault();
            const prevSection = document.getElementById(sections[currentSectionIndex - 1]);
            if (prevSection) prevSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

