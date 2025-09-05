// Portfolio JavaScript - Interactive Features

// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.setTheme(this.currentTheme);
        this.bindEvents();
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.updateThemeIcon();
        
        // Store theme preference (Note: Using localStorage here for demonstration)
        // In Claude.ai artifacts, you would typically use a variable instead
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            // Handle localStorage not being available
            console.log('Theme preference stored in memory');
        }
    }

    updateThemeIcon() {
        const icon = themeToggle.querySelector('i');
        if (this.currentTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    bindEvents() {
        themeToggle.addEventListener('click', () => this.toggleTheme());
    }
}

// Navigation Manager
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
    }

    bindEvents() {
        // Hamburger menu toggle
        hamburger.addEventListener('click', () => this.toggleMobileMenu());

        // Close mobile menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });

        // Smooth scrolling for nav links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleSmoothScroll(e));
        });

        // Handle scroll events
        window.addEventListener('scroll', () => this.handleScroll());
    }

    toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    }

    closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    handleScroll() {
        const navbar = document.querySelector('.navbar');
        const scrollTop = window.pageYOffset;

        // Add/remove scrolled class for navbar styling
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + 150; // Offset for better detection

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }
}

// Animation Manager
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.createIntersectionObserver();
        this.addScrollAnimations();
        this.initTypewriterEffect();
        this.initCountingAnimation();
    }

    createIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    this.observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.skill-category, .project-card, .certificate-card, .contact-item, .about-text, .stat-item'
        );
        
        animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }

    addScrollAnimations() {
        // Add stagger animation to skill tags
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach((tag, index) => {
            tag.style.animationDelay = `${index * 0.1}s`;
        });

        // Add hover effects to project cards
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    initTypewriterEffect() {
        const typewriterElements = document.querySelectorAll('.hero-subtitle');
        
        typewriterElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.borderRight = '2px solid var(--primary-color)';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    // Remove cursor after typing is complete
                    setTimeout(() => {
                        element.style.borderRight = 'none';
                    }, 1000);
                }
            };
            
            // Start typewriter effect after a delay
            setTimeout(typeWriter, 1500);
        });
    }

    initCountingAnimation() {
        const statNumbers = document.querySelectorAll('.stat-item h3');
        
        const animateNumber = (element, target) => {
            const increment = target / 50;
            let current = 0;
            
            const updateNumber = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current).toString();
                    requestAnimationFrame(updateNumber);
                } else {
                    element.textContent = target.toString();
                }
            };
            
            updateNumber();
        };

        // Observe stat items for counting animation
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const numberElement = entry.target.querySelector('h3');
                    const targetValue = parseFloat(numberElement.textContent);
                    
                    if (!isNaN(targetValue)) {
                        animateNumber(numberElement, targetValue);
                    }
                    
                    statObserver.unobserve(entry.target);
                }
            });
        });

        document.querySelectorAll('.stat-item').forEach(item => {
            statObserver.observe(item);
        });
    }
}

// Particle System for Enhanced Visual Effects
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.init();
    }

    init() {
        this.createCanvas();
        this.createParticles();
        this.animate();
        this.bindEvents();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.3';
        
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(108, 92, 231, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.particles = [];
            this.createParticles();
        });
    }
}

// Skill Progress Animation
class SkillProgressAnimator {
    constructor() {
        this.init();
    }

    init() {
        this.createProgressBars();
        this.animateOnScroll();
    }

    createProgressBars() {
        const skillCategories = document.querySelectorAll('.skill-category');
        
        skillCategories.forEach(category => {
            const skillItems = category.querySelectorAll('.skill-tag');
            const progressContainer = document.createElement('div');
            progressContainer.className = 'skill-progress-container';
            progressContainer.style.marginTop = '1rem';
            
            skillItems.forEach((skill, index) => {
                const progress = Math.random() * 30 + 70; // Random progress between 70-100%
                const progressBar = this.createProgressBar(skill.textContent, progress);
                progressContainer.appendChild(progressBar);
            });
            
            category.appendChild(progressContainer);
        });
    }

    createProgressBar(skillName, percentage) {
        const progressWrapper = document.createElement('div');
        progressWrapper.className = 'progress-wrapper';
        progressWrapper.style.marginBottom = '0.5rem';
        
        const progressLabel = document.createElement('div');
        progressLabel.className = 'progress-label';
        progressLabel.textContent = skillName;
        progressLabel.style.fontSize = '0.8rem';
        progressLabel.style.marginBottom = '0.2rem';
        progressLabel.style.color = 'var(--text-secondary)';
        
        const progressBarContainer = document.createElement('div');
        progressBarContainer.className = 'progress-bar-container';
        progressBarContainer.style.width = '100%';
        progressBarContainer.style.height = '4px';
        progressBarContainer.style.backgroundColor = 'rgba(108, 92, 231, 0.2)';
        progressBarContainer.style.borderRadius = '2px';
        progressBarContainer.style.overflow = 'hidden';
        
        const progressBarFill = document.createElement('div');
        progressBarFill.className = 'progress-bar-fill';
        progressBarFill.style.width = '0%';
        progressBarFill.style.height = '100%';
        progressBarFill.style.background = 'linear-gradient(90deg, #667eea, #764ba2)';
        progressBarFill.style.borderRadius = '2px';
        progressBarFill.style.transition = 'width 1.5s ease-out';
        progressBarFill.dataset.progress = percentage;
        
        progressBarContainer.appendChild(progressBarFill);
        progressWrapper.appendChild(progressLabel);
        progressWrapper.appendChild(progressBarContainer);
        
        return progressWrapper;
    }

    animateOnScroll() {
        const progressBars = document.querySelectorAll('.progress-bar-fill');
        
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const targetWidth = progressBar.dataset.progress;
                    
                    setTimeout(() => {
                        progressBar.style.width = `${targetWidth}%`;
                    }, 300);
                    
                    progressObserver.unobserve(progressBar);
                }
            });
        });

        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });
    }
}

// Contact Form Handler (if you want to add a contact form later)
class ContactFormHandler {
    constructor() {
        this.init();
    }

    init() {
        // This can be extended to handle contact form submissions
        this.addContactInteractions();
    }

    addContactInteractions() {
        const contactItems = document.querySelectorAll('.contact-item');
        
        contactItems.forEach(item => {
            item.addEventListener('click', () => {
                const text = item.querySelector('p').textContent;
                
                // Copy to clipboard functionality
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(text).then(() => {
                        this.showCopyNotification(item);
                    });
                }
            });
        });
    }

    showCopyNotification(element) {
        const notification = document.createElement('div');
        notification.textContent = 'Copied to clipboard!';
        notification.style.position = 'absolute';
        notification.style.top = '-40px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.background = 'var(--primary-color)';
        notification.style.color = 'white';
        notification.style.padding = '0.5rem 1rem';
        notification.style.borderRadius = '5px';
        notification.style.fontSize = '0.8rem';
        notification.style.zIndex = '1000';
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        
        element.style.position = 'relative';
        element.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize all systems when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all managers and systems
    new ThemeManager();
    new NavigationManager();
    new AnimationManager();
    new ParticleSystem();
    new SkillProgressAnimator();
    new ContactFormHandler();
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Console message
    console.log('🚀 Lavisha\'s Portfolio Loaded Successfully!');
    console.log('💼 Built with modern web technologies');
    console.log('🎨 Featuring advanced CSS animations and effects');
});

// Performance optimization
window.addEventListener('load', () => {
    // Preload images and optimize performance after initial load
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
    });
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.body.classList.add('paused');
    } else {
        // Resume animations when page becomes visible
        document.body.classList.remove('paused');
    }
});