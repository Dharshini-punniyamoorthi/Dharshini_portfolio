document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(section => {
        observer.observe(section);
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Here you would typically send the data to a server
            console.log('Form submitted:', data);
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
    
    // Scroll to top button
    const scrollToTopBtn = document.createElement('div');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);
    
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Add scroll-to-top button styles
    const style = document.createElement('style');
    style.textContent = `
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--primary-color);
            color: white;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        
        .scroll-to-top.show {
            opacity: 1;
            transform: translateY(0);
        }
        
        .scroll-to-top:hover {
            background: var(--secondary-color);
            transform: translateY(-3px) scale(1.05);
        }
    `;
    // Horizontal scroll functionality
document.addEventListener('DOMContentLoaded', function() {
    const certContainer = document.querySelector('.horizontal-scroll-container');
    
    if (certContainer) {
        // Enable mouse drag scrolling
        let isDown = false;
        let startX;
        let scrollLeft;
        
        certContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - certContainer.offsetLeft;
            scrollLeft = certContainer.scrollLeft;
            certContainer.style.cursor = 'grabbing';
        });
        
        certContainer.addEventListener('mouseleave', () => {
            isDown = false;
            certContainer.style.cursor = 'grab';
        });
        
        certContainer.addEventListener('mouseup', () => {
            isDown = false;
            certContainer.style.cursor = 'grab';
        });
        
        certContainer.addEventListener('mousemove', (e) => {
            if(!isDown) return;
            e.preventDefault();
            const x = e.pageX - certContainer.offsetLeft;
            const walk = (x - startX) * 2;
            certContainer.scrollLeft = scrollLeft - walk;
        });
        
        // Arrow navigation
        const leftArrow = document.querySelector('.scroll-hint .fa-arrow-left');
        const rightArrow = document.querySelector('.scroll-hint .fa-arrow-right');
        
        if (leftArrow && rightArrow) {
            leftArrow.addEventListener('click', () => {
                certContainer.scrollBy({ left: -300, behavior: 'smooth' });
            });
            
            rightArrow.addEventListener('click', () => {
                certContainer.scrollBy({ left: 300, behavior: 'smooth' });
            });
        }
    }
});
document.querySelectorAll('.description-preview').forEach(item => {
  item.addEventListener('click', function() {
    this.parentElement.classList.toggle('active');
  });
});

});