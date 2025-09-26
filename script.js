// Portfolio Website JavaScript
// Theme Management and Animations

document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeAnimations();
    initializePageTransitions();
    createFireworks();
    createRain();
    createLeaves();
    
    // Initialize theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('change', toggleTheme);
    }
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.checked = true;
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    
    // Add transition class for smooth theme change
    document.body.classList.add('theme-transitioning');
    setTimeout(() => {
        document.body.classList.remove('theme-transitioning');
    }, 300);
}

// Page Transition Animations
function initializePageTransitions() {
    // Add page transition class to main content
    const mainContent = document.querySelector('.main-content, .page-container');
    if (mainContent) {
        mainContent.classList.add('page-transition');
        
        // Trigger loaded state after a short delay
        setTimeout(() => {
            mainContent.classList.add('loaded');
        }, 100);
    }
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.chapter-card, .content-table, .content-image');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize general animations
function initializeAnimations() {
    // Stagger animation for chapter cards
    const cards = document.querySelectorAll('.chapter-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Smooth hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.cta-button, .chapter-card, .nav-home');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = this.classList.contains('cta-button') ? 'translateY(-2px)' : 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Fireworks Animation (for light mode)
function createFireworks() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    function createFirework() {
        // Only show fireworks in light mode
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') return;
        
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        // Random position
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        
        // Random colors
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Random size
        const size = Math.random() * 4 + 2;
        firework.style.width = size + 'px';
        firework.style.height = size + 'px';
        
        container.appendChild(firework);
        
        // Remove after animation
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 2000);
    }
    
    // Create fireworks at intervals
    setInterval(createFirework, 800);
}

// Rain Animation (for dark mode)
function createRain() {
    const container = document.getElementById('rain-container');
    if (!container) return;
    
    function createRaindrop() {
        const raindrop = document.createElement('div');
        raindrop.className = 'raindrop';
        
        // Random horizontal position
        raindrop.style.left = Math.random() * 100 + '%';
        
        // Random animation duration (fall speed)
        const duration = Math.random() * 0.5 + 0.5;
        raindrop.style.animationDuration = duration + 's';
        
        // Random delay
        raindrop.style.animationDelay = Math.random() * 0.5 + 's';
        
        container.appendChild(raindrop);
        
        // Remove after falling
        setTimeout(() => {
            if (raindrop.parentNode) {
                raindrop.parentNode.removeChild(raindrop);
            }
        }, (duration + 0.5) * 1000);
    }
    
    // Create raindrops at intervals
    setInterval(createRaindrop, 100);
}

// Falling Leaves Animation (for light mode)
function createLeaves() {
    const container = document.getElementById('birds-container');
    if (!container) return;
    
    function createLeaf() {
        // Only show leaves in light mode
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') return;
        
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        
        // Random leaf types for variety
        const leafTypes = ['', 'autumn', 'red', 'brown'];
        const randomType = leafTypes[Math.floor(Math.random() * leafTypes.length)];
        if (randomType) {
            leaf.classList.add(randomType);
        }
        
        // Random horizontal position
        leaf.style.left = Math.random() * 100 + '%';
        
        // Random fall duration (speed)
        const duration = Math.random() * 4 + 6; // 6-10 seconds
        leaf.style.animationDuration = duration + 's';
        
        // Random delay
        leaf.style.animationDelay = Math.random() * 1 + 's';
        
        // Random size variation for eye-catching effect
        const scale = Math.random() * 0.8 + 0.8; // 0.8 to 1.6 (bigger and more noticeable)
        leaf.style.transform = `scale(${scale})`;
        
        // Add slight wind effect
        const windDirection = Math.random() > 0.5 ? 1 : -1;
        leaf.style.setProperty('--wind-direction', windDirection);
        
        container.appendChild(leaf);
        
        // Remove after falling
        setTimeout(() => {
            if (leaf.parentNode) {
                leaf.parentNode.removeChild(leaf);
            }
        }, (duration + 1) * 1000);
    }
    
    // Create leaves at intervals (more frequent for better visual impact)
    setInterval(createLeaf, 800); // Every 0.8 seconds
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Enhanced page loading animation
window.addEventListener('load', function() {
    // Hide loading spinner if present
    const loader = document.querySelector('.loading-spinner');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
    
    // Trigger entrance animations
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('animated');
        }, index * 100);
    });
});

// Responsive navbar handling
window.addEventListener('scroll', debounce(function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}, 10));

// Image lazy loading
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Call lazy loading on DOM ready
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

// Error handling for missing images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
        console.warn('Image failed to load:', e.target.src);
    }
}, true);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Theme toggle with Ctrl+Shift+T
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.checked = !themeToggle.checked;
            toggleTheme();
        }
    }
    
    // Home navigation with Alt+H
    if (e.altKey && e.key === 'h') {
        e.preventDefault();
        window.location.href = 'index.html';
    }
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log('Page load time:', loadTime + 'ms');
        }, 0);
    });
}

// Add CSS class for smooth theme transitions
const style = document.createElement('style');
style.textContent = `
    .theme-transitioning * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
    }
    
    .navbar.scrolled {
        background: rgba(var(--bg-primary-rgb, 255, 255, 255), 0.95);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }
    
    .animated {
        opacity: 1;
        transform: translateY(0);
    }
    
    [data-animate] {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);