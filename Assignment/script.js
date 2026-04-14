const themeToggle = document.getElementById('theme-toggle');
const modeText = document.getElementById('mode-text');
const body = document.body;

// Add the click event listener
themeToggle.addEventListener('click', () => {
    // Toggle the 'data-theme' attribute on the body
    if (body.getAttribute('data-theme') === 'light') {
        body.removeAttribute('data-theme');
        modeText.innerText = "Light Mode";
    } else {
        body.setAttribute('data-theme', 'light');
        modeText.innerText = "Dark Mode";
    }
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
const contactForm = document.querySelector('.contact-form');

if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents page reload
        alert('Thank you! Your engineering inquiry has been sent. Our team will contact you shortly.');
        contactForm.reset(); // Clears the form
    });
}
const newsletterForm = document.querySelector('.footer-subscribe');
if(newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Subscription successful! Welcome to our newsletter.');
        newsletterForm.reset();
    });
}