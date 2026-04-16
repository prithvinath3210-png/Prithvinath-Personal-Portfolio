// --- Navigation & Mobile Menu ---
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// Change navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Toggle mobile menu
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isExpanded = navLinks.classList.contains('active');
    mobileMenuBtn.innerHTML = isExpanded ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking a link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// --- Scroll Reveal Animation ---
const fadeElements = document.querySelectorAll('.fade-up');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: Stop observing once faded in for performance
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

fadeElements.forEach(element => {
    observer.observe(element);
});

// --- Contact Form Submission ---
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        // Show loading state
        btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ml-2"></i>';
        
        const formData = new FormData(contactForm);
        
        fetch(contactForm.action, {
            method: 'POST',
            mode: 'no-cors',
            body: formData
        }).then(() => {
            // Restore button
            btn.innerHTML = originalText;
            contactForm.reset();
            
            // Show Success Modal
            const modal = document.getElementById('successModal');
            if(modal) {
                modal.classList.add('active');
            }
        }).catch(err => {
            btn.innerHTML = 'Error! <i class="fas fa-times ml-2"></i>';
            btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = ''; // Reverts to CSS default
            }, 3000);
        });
    });
}

// --- Modal Close Logic ---
const closeModalBtn = document.getElementById('closeModalBtn');
const successModal = document.getElementById('successModal');

if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });
    
    // Close modal if clicking outside the modal content
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
}
