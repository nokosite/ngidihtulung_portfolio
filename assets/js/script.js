// Mobile Menu Toggle dengan Web3 effects
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: rgba(135, 206, 235, 0.6);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 1000;
        animation: rippleEffect 0.6s ease-out;
    `;
    hamburger.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Tutup mobile menu ketika link diklik
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Enhanced hover effects untuk nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        // Add floating particles around the link
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(135, 206, 235, 0.8);
                border-radius: 50%;
                pointer-events: none;
                animation: floatParticle 2s ease-out forwards;
            `;
            
            const rect = this.getBoundingClientRect();
            particle.style.left = rect.left + Math.random() * rect.width + 'px';
            particle.style.top = rect.top + Math.random() * rect.height + 'px';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    });
});

// Add CSS for particle animation
const particleStyles = document.createElement('style');
particleStyles.textContent = `
    @keyframes floatParticle {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(0);
        }
    }
`;
document.head.appendChild(particleStyles);

// Smooth scrolling untuk semua link anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect dengan Web3 theme
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    if (scrolled > 100) {
        header.style.background = 'rgba(30, 60, 114, 0.95)';
        header.style.backdropFilter = 'blur(25px)';
        header.style.borderBottom = '1px solid rgba(135, 206, 235, 0.3)';
        header.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.background = 'rgba(30, 60, 114, 0.1)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        header.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
    }
    
    // Parallax effect untuk floating elements
    const floatingElements = header.querySelector('::after');
    if (floatingElements) {
        floatingElements.style.transform = `translateY(${rate}px)`;
    }
});

// Active navigation state
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Web3 Logo Animation
function animateLogo() {
    const logo = document.querySelector('.nav-logo h2');
    if (logo) {
        const text = logo.textContent;
        logo.textContent = '';
        logo.style.borderRight = '2px solid #87ceeb';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                logo.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    logo.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        typeWriter();
    }
}

// Initialize logo animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateLogo, 1000);
});

// Add cyberpunk-style cursor effect
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(135, 206, 235, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        transition: all 0.1s ease;
        mix-blend-mode: screen;
    `;
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Add trail effect
    document.addEventListener('mousemove', (e) => {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(135, 206, 235, 0.6);
            border-radius: 50%;
            left: ${e.clientX - 2}px;
            top: ${e.clientY - 2}px;
            pointer-events: none;
            z-index: 9999;
            animation: fadeTrail 0.5s ease-out forwards;
        `;
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.remove();
        }, 500);
    });
});

// Add CSS for trail animation
const trailStyles = document.createElement('style');
trailStyles.textContent = `
    @keyframes fadeTrail {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(trailStyles);

// Animasi scroll untuk elemen
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe semua elemen yang perlu animasi
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .review-card, .feature, .contact-item');
    animatedElements.forEach(el => observer.observe(el));
});

// Form handling (Web3Forms)
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
            showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email.trim())) {
            showNotification('Format email tidak valid', 'error');
            return;
        }
        
        const accessKey = formData.get('access_key');
        if (!accessKey) {
            showNotification('Access key Web3Forms belum disetel.', 'error');
            return;
        }
        
        formData.set('name', data.name.trim());
        formData.set('email', data.email.trim());
        formData.set('phone', data.phone ? data.phone.trim() : 'Tidak dicantumkan');
        formData.set('service', data.service || 'Tidak memilih layanan');
        formData.set('message', data.message.trim());
        formData.set('website', window.location.hostname || 'Local Preview');
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : null;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Mengirim...';
        }
        
        showNotification('Mengirim pesan ke email kami...', 'info');
        
        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            
            const result = await response.json();
            if (result.success) {
                showNotification('Pesan berhasil dikirim! Cek email untuk balasan dari kami.', 'success');
                this.reset();
            } else {
                throw new Error(result.message || 'Web3Forms mengembalikan error');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            showNotification('Gagal mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Hapus notifikasi yang sudah ada
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Buat notifikasi baru
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Tambahkan styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Event listener untuk tombol close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove setelah 5 detik
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Tambahkan CSS untuk animasi notifikasi
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(notificationStyles);

// Counter animation untuk stats
function animateCounter(element, target, duration = 2000, suffix = '') {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = Math.floor(target) + suffix;
        }
    }
    
    updateCounter();
}

function animateCounterDecimal(element, target, suffix = '', duration = 2000) {
    let startTimestamp = null;

    function step(timestamp) {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = progress * target;
        element.textContent = current.toFixed(1) + suffix;
        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            element.textContent = target.toFixed(1) + suffix;
        }
    }

    requestAnimationFrame(step);
}

// Trigger counter animation ketika section terlihat
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const targetValue = parseFloat(stat.dataset.target || stat.textContent);
                const suffix = stat.dataset.suffix || (stat.textContent.trim().endsWith('+') ? '+' : '');
                if (!isNaN(targetValue)) {
                    if (String(targetValue).includes('.')) {
                        animateCounterDecimal(stat, targetValue, suffix);
                    } else {
                        animateCounter(stat, targetValue, 2000, suffix);
                    }
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

document.addEventListener('DOMContentLoaded', () => {
    const aboutStats = document.querySelector('.about-overview');
    if (aboutStats) statsObserver.observe(aboutStats);
});

// Parallax effect untuk hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Hover effect untuk service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Lazy loading untuk gambar (jika ada)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Keyboard navigation untuk accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Tutup mobile menu jika terbuka
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Tutup notifikasi
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});

// Preloader (jika diperlukan)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// Video logo optimization
document.addEventListener('DOMContentLoaded', () => {
    const heroVideo = document.querySelector('.hero-logo-video');
    if (heroVideo) {
        // Optimize video loading
        heroVideo.addEventListener('loadeddata', () => {
            console.log('Hero logo video loaded successfully! 🎬');
        });
        
        // Handle video errors
        heroVideo.addEventListener('error', () => {
            console.log('Video failed to load, using fallback image');
            const fallback = document.querySelector('.hero-logo-fallback');
            if (fallback) {
                fallback.style.display = 'block';
            }
        });
        
        // Pause video on mobile to save data
        if (window.innerWidth <= 768) {
            heroVideo.pause();
            heroVideo.muted = true;
        }
    }
});

// Console log untuk debugging
console.log('NGIDIH TULUNG ID Website Loaded Successfully! 🚀');
console.log('Version: 1.0.0');
console.log('Features: Responsive Design, Smooth Scrolling, Form Validation, Animations, Video Logo'); 