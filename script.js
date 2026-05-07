document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .stack-item, .section-title, .split-view').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Custom reveal class logic
    window.addEventListener('scroll', () => {
        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Neural interface points generation
    const pointsContainer = document.querySelector('.points');
    if (pointsContainer) {
        for (let i = 0; i < 20; i++) {
            const point = document.createElement('div');
            point.style.position = 'absolute';
            point.style.width = '4px';
            point.style.height = '4px';
            point.style.background = 'rgba(212, 175, 55, 0.5)';
            point.style.borderRadius = '50%';
            point.style.left = Math.random() * 100 + '%';
            point.style.top = Math.random() * 100 + '%';
            point.style.animation = `pulse ${2 + Math.random() * 2}s infinite`;
            pointsContainer.appendChild(point);
        }
    }
});

// Add pulse animation to head
const style = document.createElement('style');
style.textContent = `
@keyframes pulse {
    0% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.5); opacity: 1; }
    100% { transform: scale(1); opacity: 0.5; }
}
`;
document.head.appendChild(style);
