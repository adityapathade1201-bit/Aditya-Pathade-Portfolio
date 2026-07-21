// 1. LENIS SMOOTH SCROLL ENGINE
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. LOADING SCREEN LOGIC
window.addEventListener('load', () => {
    let p = 0;
    const bar = document.getElementById('loader-bar');
    const percent = document.getElementById('loader-percent');
    const interval = setInterval(() => {
        p += 5;
        if(bar) bar.style.width = p + '%';
        if(percent) percent.textContent = p + '%';
        if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                const loader = document.getElementById('loading-screen');
                if(loader) {
                    loader.style.opacity = '0';
                    loader.style.visibility = 'hidden';
                }
                initHeroTyping();
            }, 300);
        }
    }, 20);
});

// 3. THREE.JS 3D PARTICLE WAVE HERO BACKGROUND
let scene, camera, renderer, particles;
function initThreeHero() {
    const canvas = document.getElementById('three-hero-canvas');
    if (!canvas) return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 100;
        positions[i + 1] = (Math.random() - 0.5) * 100;
        positions[i + 2] = (Math.random() - 0.5) * 100;

        colors[i] = 0.2; // R
        colors[i + 1] = 0.74; // G (Cyan accent)
        colors[i + 2] = 0.97; // B
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.7,
        vertexColors: true,
        transparent: true,
        opacity: 0.65
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    function animateThree() {
        requestAnimationFrame(animateThree);
        particles.rotation.x += 0.0005;
        particles.rotation.y += 0.0008;
        renderer.render(scene, camera);
    }
    animateThree();
}
initThreeHero();

window.addEventListener('resize', () => {
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

// MOUSE REACTIVE 3D ROTATION
document.addEventListener('mousemove', (e) => {
    if (particles) {
        const mouseX = (e.clientX / window.innerWidth) - 0.5;
        const mouseY = (e.clientY / window.innerHeight) - 0.5;
        gsap.to(particles.rotation, {
            x: mouseY * 0.3,
            y: mouseX * 0.3,
            duration: 1.5,
            ease: "power2.out"
        });
    }
});

// 4. CUSTOM CURSOR TRAIL LOGIC
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    if(cursorDot) {
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
    }

    if(cursorOutline) {
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

document.querySelectorAll('a, button, .case-showcase-card, .true-dynamic-island, .zoomable-cert').forEach(item => {
    item.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    item.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// 5. TYPING EFFECT IN HERO
function initHeroTyping() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    const text = "Exploring Data Science, Software Systems, and Generative AI Architectures.";
    let idx = 0;
    el.textContent = "";

    function typeChar() {
        if (idx < text.length) {
            el.textContent += text.charAt(idx);
            idx++;
            setTimeout(typeChar, 35);
        }
    }
    typeChar();
}

// 6. AUTO HIDE/SHOW DYNAMIC ISLAND ON SCROLL
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const nav = document.getElementById('os-navbar');
    if (!nav) return;

    if (window.scrollY > lastScrollY && window.scrollY > 150) {
        nav.classList.add('nav-hidden');
    } else {
        nav.classList.remove('nav-hidden');
    }
    lastScrollY = window.scrollY;
    updateScrollProgress();
});

// 7. STAGE SWITCHER CONTROLLER
function switchStage(stageName) {
    document.querySelectorAll('.viewport-stage').forEach(s => s.classList.remove('active-stage'));
    document.querySelectorAll('.island-nav-item').forEach(t => t.classList.remove('active-view'));

    if (stageName === 'hero') {
        document.getElementById('stage-hero').classList.add('active-stage');
        document.getElementById('tab-hero').classList.add('active-view');
    } else if (stageName === 'about') {
        document.getElementById('stage-about').classList.add('active-stage');
        document.getElementById('tab-about').classList.add('active-view');
    } else if (stageName === 'contact') {
        document.getElementById('stage-contact').classList.add('active-stage');
        document.getElementById('tab-contact').classList.add('active-view');
    }
    window.scrollTo(0, 0);
    updateScrollProgress();
}

function scrollToProjects() {
    const target = document.getElementById('projects-anchor');
    if (target) lenis.scrollTo(target);
}

// 8. REAL-TIME CLOCK WIDGETS
function updateClock() {
    const node = document.getElementById('live-clock');
    const contactTimeNode = document.getElementById('contact-local-time');
    const d = new Date();
    let h = d.getHours();
    let m = d.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12; h = h ? h : 12;
    m = m < 10 ? '0' + m : m;
    const timeStr = `${h}:${m} ${ampm}`;
    
    if(node) node.textContent = timeStr;
    if(contactTimeNode) contactTimeNode.textContent = timeStr;
}
setInterval(updateClock, 1000);
updateClock();

// 9. DYNAMIC SCROLL PROGRESS RING LOGIC
function updateScrollProgress() {
    const circle = document.getElementById('scroll-progress-circle');
    if (!circle) return;

    const circumference = 2 * Math.PI * 8; // 50.265
    const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    if (totalScrollableHeight <= 0) {
        circle.style.strokeDashoffset = circumference;
        return;
    }

    const currentScroll = window.scrollY;
    const scrollFraction = Math.min(Math.max(currentScroll / totalScrollableHeight, 0), 1);
    const offset = circumference - (scrollFraction * circumference);
    
    circle.style.strokeDashoffset = offset;
}

// 10. CERTIFICATIONS CATEGORY FILTER LOGIC
function filterCerts(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active-filter'));
    btn.classList.add('active-filter');

    const items = document.querySelectorAll('.cert-card-node');
    items.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.style.display = 'grid';
        } else {
            card.style.display = 'none';
        }
    });
}

// 11. LIGHTBOX ZOOM FUNCTIONS
function openLightbox(imgSrc) {
    const modal = document.getElementById('cert-lightbox-modal');
    const zoomImg = document.getElementById('lightbox-zoom-img');
    if(modal && zoomImg) {
        zoomImg.src = imgSrc;
        modal.style.display = 'flex';
    }
}

function closeLightbox() {
    const modal = document.getElementById('cert-lightbox-modal');
    if(modal) {
        modal.style.display = 'none';
    }
}

// 12. CONTACT FORM & WHATSAPP HANDLERS
function handleContactSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('sender-name').value;
    const email = document.getElementById('sender-email').value;
    const subject = document.getElementById('sender-subject').value;
    const message = document.getElementById('sender-message').value;

    const alertBox = document.getElementById('contact-success-msg');
    alertBox.style.display = 'block';

    const mailtoUrl = `mailto:adityapathade1201@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;

    setTimeout(() => {
        window.location.href = mailtoUrl;
    }, 800);
}

function openWhatsApp() {
    const name = document.getElementById('sender-name')?.value || '';
    const msg = document.getElementById('sender-message')?.value || '';
    
    let text = "Hi Aditya, I visited your portfolio and would like to connect!";
    if (msg.trim().length > 0) {
        text = `Hi Aditya, I am ${name ? name : 'a visitor'}.\n\n${msg}`;
    }
    
    const whatsappUrl = `https://wa.me/918080595880?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
}

function copyEmailToClipboard() {
    navigator.clipboard.writeText("adityapathade1201@gmail.com");
    const toast = document.getElementById('toast-alert');
    if(toast) {
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 2500);
    }
}

function toggleFaq(btn) {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('span:last-child');
    if (content.style.display === 'block') {
        content.style.display = 'none';
        icon.textContent = '+';
    } else {
        content.style.display = 'block';
        icon.textContent = '−';
    }
}