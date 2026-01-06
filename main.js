/*========================= HOME SPLIT TEXT =========================*/
const homeTitle = document.querySelector('.home__title');
if (homeTitle) {
    const text = homeTitle.textContent;
    homeTitle.innerHTML = text.replace('Makalo', '<span>Makalo</span>');
}

/*========================= SWIPER PROJECTS =========================*/
const swiper = new Swiper('.portfolio__container', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});

/*========================= WORK TABS =========================*/
// Assuming there are tabs, but not implemented in HTML yet.

/*========================= SERVICES ACCORDION =========================*/
const servicesCards = document.querySelectorAll('.services__card');
servicesCards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});

/*========================= TESTIMONIALS OF DUPLICATE CARDS=========================*/
// Not implemented

/*=========================COPY EMAIL IN CONTACT =========================*/
const emailCard = document.querySelector('.contact__card span');
if (emailCard && emailCard.textContent.includes('@')) {
    emailCard.addEventListener('click', () => {
        navigator.clipboard.writeText(emailCard.textContent);
        alert('Email copied to clipboard!');
    });
}

/*========================= CONTACT FORM =========================*/
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Prepare form data
        const formData = new FormData(this);

        // Send the form data to PHP
        fetch('contact.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                contactForm.reset();
            } else {
                let errorMessage = data.message;
                if (data.errors && data.errors.length > 0) {
                    errorMessage += '\n\nErrors:\n' + data.errors.join('\n');
                }
                alert(errorMessage);
            }
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        })
        .catch(error => {
            alert('Failed to send message. Please try again or contact me directly.');
            console.log('Error:', error);
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    });
}

/*========================= CURRENT YEAR OF THE FOOTER =========================*/
const footerYear = document.querySelector('.footer');
if (footerYear) {
    const year = new Date().getFullYear();
    footerYear.innerHTML = `&copy; ${year} My Portfolio. All rights reserved.`;
}

/*========================= QUALIFICATIONS TABS =========================*/
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target);

        tabContents.forEach(tabContent => {
            tabContent.classList.remove('qualifications__active');
        });
        target.classList.add('qualifications__active');

        tabs.forEach(tab => {
            tab.classList.remove('qualifications__active');
        });
        tab.classList.add('qualifications__active');
    });
});

/*========================= PORTFOLIO POPUP =========================*/
$('.portfolio__link').magnificPopup({
    type: 'image',
    gallery: {
        enabled: true
    },
    zoom: {
        enabled: true,
        duration: 300
    }
});

/*========================= SCROLL SECTIONS ACTIVE LINK =========================*/
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active-link');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active-link');
                }
            });
        }
    });
}

window.addEventListener('scroll', scrollActive);

/*========================= HIDE/SHOW HEADER ON SCROLL =========================*/
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        header.classList.add('hide');
    } else {
        // Scrolling up
        header.classList.remove('hide');
    }

    lastScrollTop = scrollTop;
});

/*========================= MOBILE MENU TOGGLE =========================*/
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');

navToggle.addEventListener('click', () => {
    header.classList.toggle('show-menu');
});

/*========================= CLOSE MENU ON LINK CLICK =========================*/
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        header.classList.remove('show-menu');
    });
});

/*========================= SCROLL REVEAL =========================*/
ScrollReveal().reveal('.home__title', { delay: 200 });
ScrollReveal().reveal('.home__subtitle', { delay: 400 });
ScrollReveal().reveal('.home__description', { delay: 600 });
ScrollReveal().reveal('.home__image', { delay: 800 });
ScrollReveal().reveal('.about__data', { delay: 200 });
ScrollReveal().reveal('.about__image', { delay: 400 });
ScrollReveal().reveal('.skills__content', { interval: 200 });
ScrollReveal().reveal('.qualifications__content', { delay: 200 });
ScrollReveal().reveal('.resume__content', { delay: 200 });
ScrollReveal().reveal('.resume__info', { delay: 400 });
ScrollReveal().reveal('.services__card', { interval: 200 });
ScrollReveal().reveal('.portfolio__card', { interval: 200 });
ScrollReveal().reveal('.explanation__card', { interval: 200 });
ScrollReveal().reveal('.data-science__subsection', { interval: 200 });
ScrollReveal().reveal('.contact__info', { delay: 200 });
ScrollReveal().reveal('.contact__form', { delay: 400 });
ScrollReveal().reveal('.testimonial', { interval: 200 });

  // Add scroll effect to navigation
        const nav = document.querySelector('nav');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });