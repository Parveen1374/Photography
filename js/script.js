document.addEventListener('DOMContentLoaded', () => {

    // ---------- Mobile Nav Toggle ----------
    const navToggler = document.getElementById('navToggler');
    const navCenter  = document.querySelector('.nav-center');

    if (navToggler && navCenter) {
        navToggler.addEventListener('click', () => {
            navCenter.classList.toggle('open');
        });
    }

    // ---------- Navbar Scroll Effect (Glassmorphism + Shrink) ----------
    const navbar = document.querySelector('.navbar-custom');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // ---------- Services Carousel Logic ----------
    const carouselTrack = document.getElementById('servicesCarouselTrack');
    const prevBtn = document.querySelector('.carousel-btn.prev-btn');
    const nextBtn = document.querySelector('.carousel-btn.next-btn');

    if (carouselTrack && prevBtn && nextBtn) {
        const updateButtonStates = () => {
            const atStart = Math.ceil(carouselTrack.scrollLeft) <= 0;
            const atEnd = Math.ceil(carouselTrack.scrollLeft + carouselTrack.clientWidth) >= carouselTrack.scrollWidth;

            prevBtn.classList.toggle('is-edged', atStart);
            nextBtn.classList.toggle('is-edged', atEnd);
        };

        updateButtonStates();

        carouselTrack.addEventListener('scroll', updateButtonStates);

        prevBtn.addEventListener('click', () => {
            const cardWidth = carouselTrack.querySelector('.service-card').offsetWidth + 24; 
            carouselTrack.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            const cardWidth = carouselTrack.querySelector('.service-card').offsetWidth + 24;
            carouselTrack.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
    }


    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute("data-count");
                const duration = 2000; 
                const increment = target / (duration / 16);

                let current = 0;

                const updateCounter = () => {
                    current += increment;

                    if (current < target) {
                        counter.childNodes[0].nodeValue = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.childNodes[0].nodeValue = target;
                    }
                };

                updateCounter();
                
                // Stop observing once animated
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% visible
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });


    const photoCarouselTrack = document.getElementById('photoServicesTrack');
    const photoPrevBtn = document.querySelector('.services-btn.prev-btn');
    const photoNextBtn = document.querySelector('.services-btn.next-btn');


    if (photoCarouselTrack && photoPrevBtn && photoNextBtn) {
        const updateButtonStates = () => {
            const atStart = Math.ceil(photoCarouselTrack.scrollLeft) <= 0;
            const atEnd = Math.ceil(photoCarouselTrack.scrollLeft + photoCarouselTrack.clientWidth) >= photoCarouselTrack.scrollWidth;

            photoPrevBtn.classList.toggle('is-edged', atStart);
            photoNextBtn.classList.toggle('is-edged', atEnd);
        };

        updateButtonStates();

        photoCarouselTrack.addEventListener('scroll', updateButtonStates);

        photoPrevBtn.addEventListener('click', () => {
            const cardWidth = photoCarouselTrack.querySelector('.photo-card').offsetWidth + 24; 
            photoCarouselTrack.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });

        photoNextBtn.addEventListener('click', () => {
            const cardWidth = photoCarouselTrack.querySelector('.photo-card').offsetWidth + 24;
            photoCarouselTrack.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
    }

    // ---------- Gallery Filtering Logic ----------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active to clicked
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                        // Reset animations for fresh display
                        item.style.animation = 'none';
                        item.offsetHeight; /* trigger reflow */
                        item.style.animation = null; 
                    } else {
                        item.classList.add('hide');
                    }
                });
            });
        });
    }

    // ---------- Scroll Reveal Animations ----------
    const revealElements = document.querySelectorAll('.capturing-container, .journey-container, .gallery-container, .services-container, .why-choose-container, .stories-container, .client-reviews-container, .quote-section, .hero-footer-container');
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
});

