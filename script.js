
// ==================================
// 1. TYPING ANIMATION
// ==================================

const roles = [
    "Data Science Student",
    "Web Developer",
    "Python Programmer",
    "Machine Learning Enthusiast"
];

const typingElement = document.querySelector(".home h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// ==================================
// 2. SMOOTH SCROLLING
// ==================================

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', function(event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });

});


// ==================================
// 3. ACTIVE NAVIGATION LINK
// ==================================

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }

    });

});


// ==================================
// 4. SCROLL REVEAL ANIMATION
// ==================================

const revealElements = document.querySelectorAll(
    '.section-title, .about-content, .skill-card, .project-card, .contact-content'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
});


// ==================================
// 5. DYNAMIC FOOTER YEAR
// ==================================

const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Riya Singh. All Rights Reserved.`;
}


// ==================================
// 6. WELCOME MESSAGE
// ==================================

console.log("Welcome to Riya Singh's Portfolio!");
console.log("JavaScript loaded successfully.");
