// ============================
//  DOT NAV ACTIVE ON SCROLL
// ============================
const navDots = document.querySelectorAll('.nav-dot');
const allSections = document.querySelectorAll('section[id]');

function updateActiveDot() {
  const scrollMid = window.scrollY + window.innerHeight / 2;
  let current = '';
  allSections.forEach(section => {
    if (scrollMid >= section.offsetTop) {
      current = section.id;
    }
  });
  navDots.forEach(dot => {
    dot.classList.toggle('active', dot.dataset.section === current);
  });
}

window.addEventListener('scroll', updateActiveDot);
updateActiveDot();

// ============================
//  SCROLL ANIMATION OBSERVER
// ============================
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => {
        el.classList.add('visible');
      }, parseInt(delay));
      observer.unobserve(el);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
});

animateElements.forEach(el => {
  observer.observe(el);
});

// ============================
//  SKILL BAR ANIMATION
// ============================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-fill');
      fills.forEach((fill, i) => {
        const targetWidth = fill.dataset.width + '%';
        setTimeout(() => {
          fill.style.width = targetWidth;
        }, 200 + (i * 150));
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ============================
//  NAVBAR HIGHLIGHT ON SCROLL
// ============================
const sections = document.querySelectorAll('section[id], footer');
const dotSpans = document.querySelectorAll('.dots-right span');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Dots animation based on scroll
  const heroHeight = document.querySelector('.hero').offsetHeight;
  const progress = Math.min(scrollY / heroHeight, 1);
  dotSpans.forEach((dot, i) => {
    if (progress > i * 0.2) {
      dot.style.background = 'rgba(255,255,255,0.9)';
      dot.style.transform = 'scale(1.2)';
    } else {
      dot.style.background = 'rgba(255,255,255,0.4)';
      dot.style.transform = 'scale(1)';
    }
  });
});

// ============================
//  SEND MESSAGE (TOAST)
// ============================
function sendMessage() {
  const name = document.querySelector('.contact-form input[type="text"]').value.trim();
  const email = document.querySelector('.contact-form input[type="email"]').value.trim();
  const msg = document.querySelector('.contact-form textarea').value.trim();

  if (!name || !email || !msg) {
    showToast('⚠️ Harap isi semua field!', '#e67e22');
    return;
  }

  showToast('✅ Pesan berhasil dikirim!', '#e91e8c');
  document.querySelector('.contact-form input[type="text"]').value = '';
  document.querySelector('.contact-form input[type="email"]').value = '';
  document.querySelector('.contact-form textarea').value = '';
}

function showToast(message, color = '#e91e8c') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background = color;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// ============================
//  HERO PHOTO PARALLAX
// ============================
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-photo');
  if (hero) {
    const scrolled = window.scrollY;
    hero.style.transform = `translateY(${scrolled * 0.08}px)`;
  }
});

// ============================
//  WORK CARDS HOVER TILT
// ============================
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * 5;
    const rotY = ((x - cx) / cx) * -5;
    card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});

// ============================
//  ANIMATE.CSS ON HERO LOAD
// ============================
document.addEventListener('DOMContentLoaded', () => {
  const heroContent = document.querySelector('.hero-content');
  heroContent.classList.add('animate__animated', 'animate__fadeInDown');

  // Stagger skill items
  document.querySelectorAll('.skill-item').forEach((item, i) => {
    item.style.transitionDelay = (i * 0.1) + 's';
  });

  // Smooth link scrolling for footer
  document.querySelectorAll('.footer-right a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

// ============================
//  LEARN MORE BUTTON RIPPLE
// ============================
document.querySelectorAll('.btn-learn, .btn-work, .btn-send').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.35);
      width:${size}px;height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
      transform:scale(0);
      animation:rippleAnim 0.55s linear;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `
@keyframes rippleAnim {
  to { transform: scale(2.5); opacity: 0; }
}
`;
document.head.appendChild(style);