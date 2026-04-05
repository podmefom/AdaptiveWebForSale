const cursor = document.getElementById('cursor');
const magnetBtns = document.querySelectorAll('.magnet-btn');
const navItems = document.querySelectorAll('.nav-item, .footer-col a');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    requestAnimationFrame(animateCursor);
};
animateCursor();

const handleHover = (elements, scale = 5) => {
    elements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = `${scale * 8}px`;
            cursor.style.height = `${scale * 8}px`;
            cursor.style.background = 'transparent';
            cursor.style.border = '1px solid var(--accent)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            cursor.style.background = 'var(--accent)';
            cursor.style.border = 'none';
        });
    });
};

handleHover(magnetBtns, 6);
handleHover(navItems, 4);

magnetBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const pos = btn.getBoundingClientRect();
        const x = e.clientX - pos.left - pos.width / 2;
        const y = e.clientY - pos.top - pos.height / 2;
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach(item => {
    item.querySelector('.accordion-header').addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        accordionItems.forEach(el => el.classList.remove('active'));
        if (!isActive) item.classList.add('active');
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        btn.textContent = 'SENDING...';
        setTimeout(() => {
            btn.textContent = 'SENT ✓';
            form.reset();
            setTimeout(() => btn.textContent = 'SEND_INQUIRY', 2000);
        }, 1500);
    });
}