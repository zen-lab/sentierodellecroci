/**
 * Sentiero delle Croci di Azzarino - JavaScript
 */
(function() {
    'use strict';

    // DOM Ready
    document.addEventListener('DOMContentLoaded', function() {
        initMobileNavigation();
        initStickyHeader();
        initSmoothScrolling();
        initImageGallery();
        initAnimations();
        initLazyLoading();
        initFormValidation();
    });

    /**
     * Mobile Navigation
     */
    function initMobileNavigation() {
        const mobileToggle = document.getElementById('mobile-toggle');
        const navigation = document.getElementById('navigation');
        
        if (mobileToggle && navigation) {
            mobileToggle.addEventListener('click', function() {
                navigation.classList.toggle('open');
                mobileToggle.classList.toggle('active');
                
                // Toggle aria-expanded
                const isExpanded = navigation.classList.contains('open');
                mobileToggle.setAttribute('aria-expanded', isExpanded);
            });

            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navigation.contains(e.target) && !mobileToggle.contains(e.target)) {
                    navigation.classList.remove('open');
                    mobileToggle.classList.remove('active');
                    mobileToggle.setAttribute('aria-expanded', 'false');
                }
            });

            // Close menu when pressing Escape
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && navigation.classList.contains('open')) {
                    navigation.classList.remove('open');
                    mobileToggle.classList.remove('active');
                    mobileToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }
    }

    /**
     * Sticky Header
     */
    function initStickyHeader() {
        const header = document.getElementById('header');
        let lastScrollTop = 0;

        if (header) {
            window.addEventListener('scroll', function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // Add scrolled class when scrolling down
                if (scrollTop > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }

                // Hide header when scrolling down, show when scrolling up
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    header.style.transform = 'translateY(-100%)';
                } else {
                    header.style.transform = 'translateY(0)';
                }
                
                lastScrollTop = scrollTop;
            }, { passive: true });
        }
    }

    /**
     * Smooth Scrolling
     */
    function initSmoothScrolling() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(function(link) {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = document.getElementById('header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Scroll to top button
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollToTopBtn.className = 'scroll-to-top';
        scrollToTopBtn.setAttribute('aria-label', 'Torna in cima');
        document.body.appendChild(scrollToTopBtn);

        // Show/hide scroll to top button
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        // Scroll to top functionality
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * Image Gallery with Lightbox
     */
    function initImageGallery() {
        const galleryItems = document.querySelectorAll('.gallery-item img');
        
        if (galleryItems.length > 0) {
            // Create lightbox if it doesn't exist
            let lightbox = document.getElementById('lightbox');
            if (!lightbox) {
                lightbox = createLightbox();
            }

            const lightboxImage = lightbox.querySelector('.lightbox-image');
            const lightboxCaption = lightbox.querySelector('.lightbox-caption');
            const lightboxClose = lightbox.querySelector('.lightbox-close');
            const lightboxPrev = lightbox.querySelector('.lightbox-prev');
            const lightboxNext = lightbox.querySelector('.lightbox-next');
            
            let currentImageIndex = 0;
            const images = Array.from(galleryItems);

            // Add click event to gallery images
            images.forEach(function(img, index) {
                img.addEventListener('click', function() {
                    currentImageIndex = index;
                    openLightbox(img);
                });
                
                // Add keyboard navigation
                img.setAttribute('tabindex', '0');
                img.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        currentImageIndex = index;
                        openLightbox(img);
                    }
                });
            });

            // Lightbox controls
            if (lightboxClose) {
                lightboxClose.addEventListener('click', closeLightbox);
            }

            if (lightboxPrev) {
                lightboxPrev.addEventListener('click', function() {
                    currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : images.length - 1;
                    openLightbox(images[currentImageIndex]);
                });
            }

            if (lightboxNext) {
                lightboxNext.addEventListener('click', function() {
                    currentImageIndex = currentImageIndex < images.length - 1 ? currentImageIndex + 1 : 0;
                    openLightbox(images[currentImageIndex]);
                });
            }

            // Close lightbox when clicking outside image
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });

            // Keyboard navigation for lightbox
            document.addEventListener('keydown', function(e) {
                if (!lightbox.classList.contains('hidden')) {
                    switch(e.key) {
                        case 'Escape':
                            closeLightbox();
                            break;
                        case 'ArrowLeft':
                            lightboxPrev.click();
                            break;
                        case 'ArrowRight':
                            lightboxNext.click();
                            break;
                    }
                }
            });

            function openLightbox(img) {
                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;
                
                const caption = img.nextElementSibling;
                if (caption && caption.classList.contains('image-caption')) {
                    lightboxCaption.textContent = caption.textContent;
                } else {
                    lightboxCaption.textContent = img.alt;
                }
                
                lightbox.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                lightboxImage.focus();
            }

            function closeLightbox() {
                lightbox.classList.add('hidden');
                document.body.style.overflow = '';
            }
        }
    }

    /**
     * Create Lightbox HTML
     */
    function createLightbox() {
        const lightboxHTML = `
            <div id="lightbox" class="lightbox hidden">
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img class="lightbox-image" src="" alt="">
                    <div class="lightbox-caption"></div>
                    <div class="lightbox-nav">
                        <button class="lightbox-prev"><i class="fas fa-chevron-left"></i></button>
                        <button class="lightbox-next"><i class="fas fa-chevron-right"></i></button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', lightboxHTML);
        return document.getElementById('lightbox');
    }

    /**
     * Animations on Scroll
     */
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe elements that should animate
        const animatedElements = document.querySelectorAll('.section, .card, .timeline-item');
        animatedElements.forEach(function(el) {
            observer.observe(el);
        });
    }

    /**
     * Lazy Loading for Images
     */
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if (images.length > 0 && 'IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Form Validation
     */
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(function(form) {
            form.addEventListener('submit', function(e) {
                if (!validateForm(form)) {
                    e.preventDefault();
                }
            });

            // Real-time validation
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(function(input) {
                input.addEventListener('blur', function() {
                    validateField(input);
                });
            });
        });
    }

    /**
     * Validate Form
     */
    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        
        inputs.forEach(function(input) {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    /**
     * Validate Field
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Questo campo è obbligatorio';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Inserisci un indirizzo email valido';
            }
        }

        // Phone validation
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Inserisci un numero di telefono valido';
            }
        }

        // Update field appearance
        if (!isValid) {
            field.classList.add('error');
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = errorMessage;
            field.parentNode.appendChild(errorElement);
        } else {
            field.classList.remove('error');
        }

        return isValid;
    }

    /**
     * Utility Functions
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = function() {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Export functions for testing or external use
    window.SentieroAzzarino = {
        initMobileNavigation,
        initStickyHeader,
        initSmoothScrolling,
        initImageGallery,
        initAnimations,
        initLazyLoading,
        initFormValidation
    };

})();