// ===== GTG PERFUMES - MAIN JAVASCRIPT =====

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== HAMBURGER MENU =====
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== PRODUCT GALLERY =====
    let currentIndex = 0;
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail img');
    const thumbnailContainers = document.querySelectorAll('.thumbnail');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Function to update gallery
    function updateGallery(index) {
        currentIndex = index;
        const fullSrc = thumbnails[index].dataset.full;
        
        // Fade effect for main image
        mainImage.style.opacity = '0';
        setTimeout(() => {
            mainImage.src = fullSrc;
            mainImage.style.opacity = '1';
        }, 150);

        // Update active states
        thumbnailContainers.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // Thumbnail click handlers
    thumbnailContainers.forEach((thumb, index) => {
        thumb.addEventListener('click', () => updateGallery(index));
    });

    // Dot navigation handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateGallery(index));
    });

    // Arrow navigation handlers
    prevBtn.addEventListener('click', () => {
        const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
        updateGallery(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        const newIndex = (currentIndex + 1) % thumbnails.length;
        updateGallery(newIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
            updateGallery(newIndex);
        }
        if (e.key === 'ArrowRight') {
            const newIndex = (currentIndex + 1) % thumbnails.length;
            updateGallery(newIndex);
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    mainImage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    mainImage.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                const newIndex = (currentIndex + 1) % thumbnails.length;
                updateGallery(newIndex);
            } else {
                // Swipe right - previous image
                const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
                updateGallery(newIndex);
            }
        }
    }

    // ===== PRODUCT OPTIONS & ADD TO CART =====
    const urlMap = {
        'floral-onetime': '/cart/add?product=floral&type=onetime',
        'floral-single': '/cart/add?product=floral&type=single-subscription',
        'floral-double': '/cart/add?product=floral&type=double-subscription',
        'woody-onetime': '/cart/add?product=woody&type=onetime',
        'woody-single': '/cart/add?product=woody&type=single-subscription',
        'woody-double': '/cart/add?product=woody&type=double-subscription',
        'citrus-onetime': '/cart/add?product=citrus&type=onetime',
        'citrus-single': '/cart/add?product=citrus&type=single-subscription',
        'citrus-double': '/cart/add?product=citrus&type=double-subscription'
    };

    const fragranceInputs = document.querySelectorAll('input[name="fragrance"]');
    const purchaseInputs = document.querySelectorAll('input[name="purchase"]');
    const addToCartBtn = document.getElementById('addToCart');
    const singleSub = document.getElementById('singleSub');
    const doubleSub = document.getElementById('doubleSub');

    // Function to update cart button and subscription details
    function updateCart() {
        const fragrance = document.querySelector('input[name="fragrance"]:checked').value;
        const purchase = document.querySelector('input[name="purchase"]:checked').value;
        const key = `${fragrance}-${purchase}`;
        
        // Update button text based on purchase type
        let btnText = 'Add to Cart';
        if (purchase === 'single') {
            btnText = 'Subscribe Now';
        } else if (purchase === 'double') {
            btnText = 'Subscribe to Double';
        }
        addToCartBtn.textContent = btnText;
        
        // Toggle subscription details
        singleSub.classList.remove('active');
        doubleSub.classList.remove('active');
        
        if (purchase === 'single') {
            singleSub.classList.add('active');
        } else if (purchase === 'double') {
            doubleSub.classList.add('active');
        }
        
        // Log the cart URL for debugging
        console.log('Selected:', fragrance, '-', purchase);
        console.log('Cart URL:', urlMap[key]);
        
        // In a real application, you would set the button's href or onclick handler here
        addToCartBtn.setAttribute('data-url', urlMap[key]);
    }

    // Add event listeners to all radio inputs
    fragranceInputs.forEach(input => {
        input.addEventListener('change', updateCart);
    });

    purchaseInputs.forEach(input => {
        input.addEventListener('change', updateCart);
    });

    // Add to cart button click handler
    addToCartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const url = this.getAttribute('data-url');
        
        // Show success message
        showAddedNotification();
        
        console.log('Adding to cart:', url);
        // In a real application, you would make an AJAX call to add the item to cart
        // Example: fetch(url, { method: 'POST' }).then(...)
    });

    // Function to show "Added to Cart" notification
    function showAddedNotification() {
        const notification = document.createElement('div');
        notification.textContent = '✓ Added to cart successfully!';
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary-green);
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
        `;

        // Add animation keyframes
        if (!document.querySelector('#notificationAnimation')) {
            const style = document.createElement('style');
            style.id = 'notificationAnimation';
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===== ANIMATED STATISTICS =====
    const statsSection = document.getElementById('stats');
    const statValues = document.querySelectorAll('.stat-value');
    let hasAnimated = false;

    // Function to animate counter
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100; // Will complete in ~100 iterations
        const duration = 2000; // 2 seconds
        const stepTime = duration / 100;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    // Intersection Observer for statistics animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                statValues.forEach(stat => {
                    const target = parseInt(stat.dataset.target);
                    animateCounter(stat, target);
                });
                hasAnimated = true;
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the section is visible
    });

    statsObserver.observe(statsSection);

    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== TABLE SCROLL HINT (Mobile) =====
    const tableWrapper = document.querySelector('.table-wrapper');
    const comparisonTable = document.querySelector('.comparison-table');

    if (tableWrapper && comparisonTable && window.innerWidth < 768) {
        const scrollHint = document.createElement('div');
        scrollHint.textContent = '← Scroll to see more →';
        scrollHint.style.cssText = `
            text-align: center;
            padding: 8px;
            background: #f8f9fa;
            color: #7f8c8d;
            font-size: 14px;
            border-radius: 8px 8px 0 0;
        `;
        tableWrapper.insertBefore(scrollHint, comparisonTable);

        // Remove hint after first scroll
        tableWrapper.addEventListener('scroll', function() {
            scrollHint.remove();
        }, { once: true });
    }

    // ===== LAZY LOADING FALLBACK =====
    // Modern browsers support native lazy loading, but this is a fallback
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Image will load automatically with native lazy loading
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ===== ACCESSIBILITY ENHANCEMENTS =====
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#products';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--primary-green);
        color: white;
        padding: 8px 16px;
        text-decoration: none;
        z-index: 10000;
        border-radius: 0 0 4px 0;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);

    // ===== PERFORMANCE OPTIMIZATION =====
    // Add will-change to elements that will animate (remove after animation)
    const animatedElements = document.querySelectorAll('.gallery-arrow, .thumbnail, .dot, .add-to-cart-btn');
    animatedElements.forEach(el => {
        el.style.willChange = 'transform';
    });

    // Remove will-change after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            animatedElements.forEach(el => {
                el.style.willChange = 'auto';
            });
        }, 3000);
    });

    // Log initialization
    console.log('✓ GTG Perfumes - All functionality initialized');
});