document.addEventListener('DOMContentLoaded', () => {
    // Reveal elements on scroll
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(revealEl => {
            const elementTop = revealEl.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                revealEl.classList.add('active');
            }
        });
    }

    // Trigger on load
    reveal();

    // Trigger on scroll
    window.addEventListener('scroll', reveal);

    // Navbar scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(15, 16, 20, 0.95)';
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.background = 'rgba(15, 16, 20, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });

    // Mobile menu toggle (simple implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(15, 16, 20, 0.98)';
                navLinks.style.padding = '20px';
                navLinks.style.gap = '20px';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
            }
        });
    }

    // Modal Logic
    const modal = document.getElementById('booking-modal');
    const openBtns = document.querySelectorAll('.open-modal-btn');
    const closeBtn = document.querySelector('.close-modal');
    const bookingForm = document.getElementById('booking-form');
    const successMsg = document.getElementById('success-message');
    const submitBtn = document.getElementById('submit-booking');
    const dateInput = document.getElementById('date');
    const timeBtns = document.querySelectorAll('.time-btn');
    const selectedTimeInput = document.getElementById('selected-time');
    const barberCards = document.querySelectorAll('.barber-card');
    const selectedBarberInput = document.getElementById('selected-barber');

    // Function to dynamically update time slot availability
    function updateAvailability() {
        if (!selectedBarberInput.value || !dateInput.value) return;

        // Simple hash simulation based on barber name and date
        const seed = selectedBarberInput.value.length + dateInput.value.charCodeAt(dateInput.value.length - 1);

        timeBtns.forEach((btn, index) => {
            // Remove previous selection 
            btn.classList.remove('selected');
            selectedTimeInput.value = '';

            // Deterministic pseudo-random availability
            const isAvailable = (seed + index * 3) % 4 !== 0;
            btn.disabled = !isAvailable;
        });
    }

    // Set minimum date to today
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.addEventListener('change', updateAvailability);
    }

    // Time slots logic
    timeBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            if (this.disabled) return;

            // Remove selected class from all
            timeBtns.forEach(b => b.classList.remove('selected'));

            // Add to clicked
            this.classList.add('selected');
            selectedTimeInput.value = this.innerText;
        });
    });

    // Barber selection logic
    barberCards.forEach(card => {
        card.addEventListener('click', function () {
            // Remove selected class from all
            barberCards.forEach(c => c.classList.remove('selected'));

            // Add to clicked
            this.classList.add('selected');
            selectedBarberInput.value = this.dataset.barber;

            // Update time slots
            updateAvailability();
        });
    });

    // Open Modal
    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            // Reset form state if it was previously submitted
            bookingForm.style.display = 'block';
            successMsg.style.display = 'none';
            bookingForm.reset();
        });
    });

    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close Modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Close button on success view
    const closeSuccessBtn = document.querySelector('.close-modal-btn');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Handle Form Submission (Demo simulation)
    submitBtn.addEventListener('click', () => {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('selected-time').value;
        const barber = document.getElementById('selected-barber').value;

        // Simple validation
        if (name.trim() === '' || email.trim() === '' || phone.trim() === '' || date === '' || time === '' || barber === '') {
            alert('Por favor, selecciona a un barbero y completa todos los campos (Nombre, Email, Fecha, Hora y Teléfono).');
            return;
        }

        // Email simple validation
        if (!email.includes('@') || !email.includes('.')) {
            alert('Por favor, introduce un correo electrónico válido.');
            return;
        }

        // Phone regex validation (Spanish format)
        const phoneRegex = /^(\+34[ ]?)?[6789]\d{8}$/;
        if (!phoneRegex.test(phone.trim())) {
            alert('Por favor, introduce un número de teléfono español válido (ej. +34 600123456 o 600123456).');
            return;
        }

        // Simulate API call / delay
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Procesando...';
        submitBtn.disabled = true;

        setTimeout(() => {
            bookingForm.style.display = 'none';
            successMsg.style.display = 'block';
            submitBtn.innerHTML = 'RESERVAR';
            submitBtn.disabled = false;
        }, 800);
    });
});
