document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to reveal
    const revealElements = document.querySelectorAll('.hero-content, .about-text, .service-card, .contact-container, .process-step');
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
        revealObserver.observe(el);
    });

    // About Logic Grid Animation
    const gridBoxes = document.querySelectorAll('.grid-box');
    if (gridBoxes.length > 0) {
        setInterval(() => {
            const randomIndex = Math.floor(Math.random() * gridBoxes.length);
            gridBoxes.forEach(box => box.classList.remove('active'));
            gridBoxes[randomIndex].classList.add('active');
        }, 2000);
    }

    // Add CSS for revealed state dynamically
    const revealStyle = document.createElement('style');
    revealStyle.innerHTML = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(revealStyle);

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Initial Hero Animation
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroContent.style.transition = 'all 1s cubic-bezier(0.23, 1, 0.32, 1)';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    // Form Handling Logic
    const inquiryForm = document.getElementById('inquiryForm');
    const successMsg = document.getElementById('successMsg');
    const displayUserName = document.getElementById('displayUserName');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const message = document.getElementById('userMessage').value;

            // Construct mailto URL
            const subject = encodeURIComponent(`Project Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject Details:\n${message}`);
            const mailtoUrl = `mailto:hello@decktop.agency?subject=${subject}&body=${body}`;

            // Open mail client
            window.location.href = mailtoUrl;

            // Show success animation
            displayUserName.textContent = name;
            inquiryForm.classList.add('hidden');
            setTimeout(() => {
                successMsg.classList.add('visible');
            }, 300);
        });
    }

    window.resetForm = () => {
        if (inquiryForm && successMsg) {
            successMsg.classList.remove('visible');
            setTimeout(() => {
                inquiryForm.reset();
                inquiryForm.classList.remove('hidden');
            }, 300);
        }
    };

    // Mobile Menu Logic
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
});
