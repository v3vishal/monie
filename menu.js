// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenuOverlay = document.querySelector('.nav-menu-overlay');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        const isActive = mobileMenuBtn.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
    
    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu when clicking outside
    navMenuOverlay.addEventListener('click', function(e) {
        if (e.target === navMenuOverlay) {
            closeMobileMenu();
        }
    });
    
    // Close menu with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenuBtn.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    function openMobileMenu() {
        mobileMenuBtn.classList.add('active');
        navMenuOverlay.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
        
        // Focus trap
        const firstNavLink = navMenuOverlay.querySelector('.nav-link');
        if (firstNavLink) {
            firstNavLink.focus();
        }
    }
    
    function closeMobileMenu() {
        mobileMenuBtn.classList.remove('active');
        navMenuOverlay.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Restore scrolling
        mobileMenuBtn.focus(); // Return focus to button
    }
    
    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
});
