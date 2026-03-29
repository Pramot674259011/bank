// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializePrintButton();
    initializeSmoothScrolling();
    initializeAnimations();
});

// Navigation Functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active navigation link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
            
            // Scroll to top for better UX
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

// Print Functionality
function initializePrintButton() {
    const printBtn = document.getElementById('printBtn');
    
    if (printBtn) {
        printBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing Print...';
            this.style.opacity = '0.7';
            
            // Small delay to show loading state
            setTimeout(() => {
                window.print();
                
                // Restore original state
                this.innerHTML = originalText;
                this.style.opacity = '1';
            }, 500);
        });
    }
}

// Smooth Scrolling for Anchor Links
function initializeSmoothScrolling() {
    // Handle any anchor links within the page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Animation Effects
function initializeAnimations() {
    // Fade in elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards and other elements
    document.querySelectorAll('.card, .tech-category, .security-card, .phase').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Phase Timeline Interactions
function initializeTimelineInteractions() {
    const phases = document.querySelectorAll('.phase');
    
    phases.forEach(phase => {
        const header = phase.querySelector('.phase-header');
        const content = phase.querySelector('.phase-content');
        
        if (header && content) {
            header.style.cursor = 'pointer';
            header.addEventListener('click', function() {
                content.style.display = content.style.display === 'none' ? 'block' : 'none';
                
                // Add visual feedback
                this.style.backgroundColor = content.style.display === 'none' ? '#f8f9fa' : 'white';
            });
        }
    });
}

// Search Functionality (if needed in future)
function initializeSearch() {
    // This could be expanded for search functionality
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.placeholder = 'Search documentation...';
    searchInput.className = 'search-input';
    
    // Add to header or create search functionality
}

// Progress Tracking
function updateProgress() {
    const phases = document.querySelectorAll('.phase');
    const currentDate = new Date();
    
    phases.forEach(phase => {
        const endDateText = phase.querySelector('.phase-duration').textContent;
        const endDate = new Date(endDateText.split('-').reverse().join('-'));
        
        if (currentDate > endDate) {
            phase.classList.add('overdue');
        }
    });
}

// Theme Toggle (Dark/Light mode)
function initializeThemeToggle() {
    // Create theme toggle button
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.title = 'Toggle dark mode';
    
    // Add to header
    const header = document.querySelector('.header-content');
    if (header) {
        header.appendChild(themeToggle);
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            icon.className = document.body.classList.contains('dark-mode') 
                ? 'fas fa-sun' 
                : 'fas fa-moon';
        });
    }
}

// Export functionality for potential use
window.PHPDevPlan = {
    navigateTo: function(sectionId) {
        const link = document.querySelector(`a[href="#${sectionId}"]`);
        if (link) {
            link.click();
        }
    },
    
    print: function() {
        window.print();
    },
    
    getCurrentSection: function() {
        const activeSection = document.querySelector('.section.active');
        return activeSection ? activeSection.id : null;
    }
};

// Initialize additional features when page loads
window.addEventListener('load', function() {
    initializeTimelineInteractions();
    // initializeThemeToggle(); // Uncomment if you want dark mode
    // updateProgress(); // Uncomment for progress tracking
});