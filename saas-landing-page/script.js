document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', revealOnScroll);

    // Navbar transparency change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(2, 6, 23, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        } else {
            navbar.style.background = 'rgba(2, 6, 23, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mobile menu toggle (simple version)
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            alert('Mobile menu functionality can be added here!');
        });
    }

    // Modal Logic
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-btn');

    const openModal = (e) => {
        e.preventDefault();
        modal.style.display = 'block';
    };

    const closeModal = () => {
        modal.style.display = 'none';
    };

    // Attach listeners to all login/signup buttons
    document.querySelectorAll('.btn').forEach(btn => {
        const text = btn.innerText.toLowerCase();
        if (text.includes('login') || 
            text.includes('get started') || 
            text.includes('start for free') || 
            text.includes('join free') ||
            text.includes('sign in')) {
            btn.addEventListener('click', openModal);
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    window.onclick = (e) => {
        if (e.target == modal) closeModal();
    };
});
