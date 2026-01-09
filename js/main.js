/**
 * MAILTECH WEBSITE - MAIN JAVASCRIPT
 * Handles all interactive functionality
 */

// ============================================
// MOBILE MENU TOGGLE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.header-container')) {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });

        // Close menu when clicking a nav link
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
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

// ============================================
// MODAL FUNCTIONALITY (Email Capture)
// ============================================
const specSheetModal = document.getElementById('specSheetModal');
const downloadSpecBtn = document.getElementById('downloadSpecBtn');
const modalClose = document.getElementById('modalClose');
const specSheetForm = document.getElementById('specSheetForm');

if (downloadSpecBtn && specSheetModal) {
    // Open modal
    downloadSpecBtn.addEventListener('click', function() {
        specSheetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            specSheetModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close modal when clicking backdrop
    specSheetModal.addEventListener('click', function(e) {
        if (e.target === specSheetModal) {
            specSheetModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Handle form submission
    if (specSheetForm) {
        specSheetForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const company = document.getElementById('company').value;
            const phone = document.getElementById('phone').value;

            // Basic validation
            if (!name || !email) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate form submission (replace with actual API call)
            console.log('Form submitted:', { name, email, company, phone });

            // Show success message
            alert('Thank you! Your spec sheet download will begin shortly.');

            // Close modal
            specSheetModal.classList.remove('active');
            document.body.style.overflow = '';

            // Reset form
            specSheetForm.reset();

            // In a real implementation, trigger download here
            // window.location.href = '/downloads/product-spec-sheet.pdf';
        });
    }
}

// ============================================
// CAROUSEL FUNCTIONALITY
// ============================================
const carousel = document.getElementById('productCarousel');

if (carousel) {
    const carouselImages = carousel.querySelector('.carousel-images');
    const images = carousel.querySelectorAll('.carousel-image');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const thumbnails = document.querySelectorAll('.carousel-thumbnail');

    let currentIndex = 0;
    const totalImages = images.length;

    function updateCarousel(index) {
        currentIndex = index;
        const offset = -100 * currentIndex;
        carouselImages.style.transform = `translateX(${offset}%)`;

        // Update thumbnails
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === currentIndex);
        });
    }

    // Previous button
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            const newIndex = currentIndex === 0 ? totalImages - 1 : currentIndex - 1;
            updateCarousel(newIndex);
        });
    }

    // Next button
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const newIndex = currentIndex === totalImages - 1 ? 0 : currentIndex + 1;
            updateCarousel(newIndex);
        });
    }

    // Thumbnail clicks
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', function() {
            updateCarousel(index);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (carousel && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else {
                nextBtn.click();
            }
        }
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            // Swipe left
            nextBtn.click();
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe right
            prevBtn.click();
        }
    }
}

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(error => {
            error.textContent = '';
        });
        document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
            input.classList.remove('error');
        });

        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const company = document.getElementById('contactCompany').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        let isValid = true;

        // Validate name
        if (!name) {
            document.getElementById('contactNameError').textContent = 'Name is required';
            document.getElementById('contactName').classList.add('error');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            document.getElementById('contactEmailError').textContent = 'Email is required';
            document.getElementById('contactEmail').classList.add('error');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById('contactEmailError').textContent = 'Please enter a valid email';
            document.getElementById('contactEmail').classList.add('error');
            isValid = false;
        }

        // Validate company
        if (!company) {
            document.getElementById('contactCompanyError').textContent = 'Company is required';
            document.getElementById('contactCompany').classList.add('error');
            isValid = false;
        }

        // Validate message
        if (!message) {
            document.getElementById('contactMessageError').textContent = 'Message is required';
            document.getElementById('contactMessage').classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Simulate form submission (replace with actual API call)
            console.log('Contact form submitted:', {
                name,
                email,
                company,
                phone: document.getElementById('contactPhone').value,
                interest: document.getElementById('contactInterest').value,
                message
            });

            // Show success message
            const successMessage = document.getElementById('formSuccess');
            if (successMessage) {
                successMessage.style.display = 'block';
            }

            // Reset form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 5000);
        } else {
            // Scroll to first error
            const firstError = document.querySelector('.form-input.error, .form-textarea.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
}

// ============================================
// CATEGORY/FILTER FUNCTIONALITY
// ============================================
const pills = document.querySelectorAll('.pill');

if (pills.length > 0) {
    pills.forEach(pill => {
        pill.addEventListener('click', function() {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            this.classList.add('active');

            // Get category
            const category = this.getAttribute('data-category');

            // In a real implementation, filter content based on category
            console.log('Filter by category:', category);

            // Smooth scroll to filtered content
            const firstSection = document.querySelector('.section.section-bg-gray');
            if (firstSection) {
                firstSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ============================================
// TABS FUNCTIONALITY
// ============================================
const tabs = document.querySelectorAll('.tab');

if (tabs.length > 0) {
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tab
            this.classList.add('active');

            // Get tab content id
            const contentId = this.getAttribute('data-content');

            // Hide all tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.style.display = 'none';
            });

            // Show selected tab content
            const selectedContent = document.getElementById(contentId);
            if (selectedContent) {
                selectedContent.style.display = 'block';
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS (Fade-in on scroll)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and feature blocks
document.querySelectorAll('.card, .feature-block, .product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 10) {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// ============================================
// BACK TO TOP FUNCTIONALITY (Optional)
// ============================================
// Uncomment if you want to add a back-to-top button

/*
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '↑';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: var(--color-accent);
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 1000;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

backToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
});

backToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});
*/

// ============================================
// UTILITY: Debounce function
// ============================================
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

// ============================================
// LOG INITIALIZATION
// ============================================
console.log('Mailtech Website JavaScript loaded successfully');
console.log('Current page:', window.location.pathname);