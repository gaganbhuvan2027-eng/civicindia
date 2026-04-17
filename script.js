const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const parallaxImg = document.getElementById('parallax-img');
if (parallaxImg) {
    window.addEventListener('scroll', () => {
        let scrollValue = window.scrollY;
        parallaxImg.style.transform = `translateY(${scrollValue * 0.4}px) scale(1.1)`;
    });
}

const revealElements = document.querySelectorAll('.scroll-reveal');
const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

const menuToggle = document.getElementById('mobile-menu');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        alert('Mobile menu click demo');
    });
}
