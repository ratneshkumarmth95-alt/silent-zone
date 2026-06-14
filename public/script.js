document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-xmark');
            menuToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // --- Sticky Header & Active Nav Link on Scroll ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = 'none';
        }

        // Active Nav Link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // --- Form Submissions ---
    
    // Booking Form
    const bookingForm = document.getElementById('booking-form');
    const bookingMessage = document.getElementById('booking-message');

    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());

            // Disable button during submission
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Processing...';
            btn.disabled = true;

            try {
                const response = await fetch('/api/book-seat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (response.ok) {
                    bookingMessage.textContent = 'Booking request submitted successfully! We will contact you soon.';
                    bookingMessage.className = 'form-message success';
                    bookingForm.reset();
                } else {
                    bookingMessage.textContent = result.error || 'Something went wrong. Please try again.';
                    bookingMessage.className = 'form-message error';
                }
            } catch (error) {
                console.error('Error:', error);
                bookingMessage.textContent = 'Failed to connect to server.';
                bookingMessage.className = 'form-message error';
            } finally {
                btn.innerText = originalText;
                btn.disabled = false;
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    bookingMessage.textContent = '';
                    bookingMessage.className = 'form-message';
                }, 5000);
            }
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    const contactMessage = document.getElementById('contact-message');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Sending...';
            btn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (response.ok) {
                    contactMessage.textContent = 'Message sent successfully! We will get back to you.';
                    contactMessage.className = 'form-message success';
                    contactForm.reset();
                } else {
                    contactMessage.textContent = result.error || 'Something went wrong. Please try again.';
                    contactMessage.className = 'form-message error';
                }
            } catch (error) {
                console.error('Error:', error);
                contactMessage.textContent = 'Failed to connect to server.';
                contactMessage.className = 'form-message error';
            } finally {
                btn.innerText = originalText;
                btn.disabled = false;

                setTimeout(() => {
                    contactMessage.textContent = '';
                    contactMessage.className = 'form-message';
                }, 5000);
            }
        });
    }
});
