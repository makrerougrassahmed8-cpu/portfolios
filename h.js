// ❌ REMOVED - This was breaking the cards structure!
// function fixProjectStructure() { ... }

// Smooth Scroll Navigation
document.querySelectorAll('.me a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animated Cursor Trail
let mouseX = 0;
let mouseY = 0;
let cursorCircles = [];

function createCursorCircle() {
    const circle = document.createElement('div');
    circle.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.6), transparent);
        pointer-events: none;
        z-index: 9999;
        transition: all 0.3s ease;
    `;
    document.body.appendChild(circle);
    return circle;
}

for (let i = 0; i < 8; i++) {
    cursorCircles.push(createCursorCircle());
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    let x = mouseX;
    let y = mouseY;
    
    cursorCircles.forEach((circle, index) => {
        circle.style.left = x - 5 + 'px';
        circle.style.top = y - 5 + 'px';
        circle.style.transform = `scale(${(cursorCircles.length - index) / cursorCircles.length})`;
        
        const nextCircle = cursorCircles[index + 1] || cursorCircles[0];
        x += (parseInt(nextCircle.style.left) - x) * 0.3;
        y += (parseInt(nextCircle.style.top) - y) * 0.3;
    });
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .services li, h1[id], body > p').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px) scale(0.95)';
    el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Typing Effect for Name
const nameElement = document.querySelector('body > h1:first-of-type');
if (nameElement) {
    const originalText = nameElement.textContent;
    nameElement.textContent = '';
    let charIndex = 0;
    
    function typeText() {
        if (charIndex < originalText.length) {
            nameElement.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 100);
        }
    }
    
    setTimeout(typeText, 500);
}

// Glitch Effect on Hover for Headers
document.querySelectorAll('h1[id]').forEach(header => {
    const originalText = header.textContent;
    
    header.addEventListener('mouseenter', function() {
        let iterations = 0;
        const interval = setInterval(() => {
            this.textContent = this.textContent
                .split('')
                .map((char, index) => {
                    if (index < iterations) {
                        return originalText[index];
                    }
                    return String.fromCharCode(65 + Math.floor(Math.random() * 26));
                })
                .join('');
            
            iterations += 1 / 3;
            
            if (iterations >= originalText.length) {
                clearInterval(interval);
                this.textContent = originalText;
            }
        }, 30);
    });
});

// Floating Animation for Skills
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
    tag.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
});

const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(floatStyle);

// Parallax Effect - REMOVED to avoid card movement issues
// window.addEventListener('scroll', () => { ... });

// Active Navigation Indicator
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('h1[id]');
    const navLinks = document.querySelectorAll('.me a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.borderColor = 'rgba(99, 102, 241, 0.3)';
        link.style.background = 'rgba(255, 255, 255, 1)';
        
        if (link.getAttribute('href') === `#${current}`) {
            link.style.borderColor = 'var(--primary)';
            link.style.background = 'rgba(99, 102, 241, 0.1)';
        }
    });
});

// Button Ripple Effect
document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Magnetic Effect for Buttons
document.querySelectorAll('.button, .me a').forEach(element => {
    element.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        this.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = 'translate(0, 0)';
    });
});

// Random Background Particles
function createParticle() {
    const particle = document.createElement('div');
    const size = Math.random() * 3 + 1;
    
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        left: ${Math.random() * 100}vw;
        top: -20px;
        pointer-events: none;
        z-index: -1;
        animation: fall ${Math.random() * 10 + 10}s linear;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 20000);
}

const fallStyle = document.createElement('style');
fallStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(fallStyle);

setInterval(createParticle, 800);

// Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.8s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Console Message
console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped by Ahmed Makrerougrass', 'color: #ec4899; font-size: 14px;');