/* ==========================================
   FRESCOR CORE APPLICATION SCRIPT
   ========================================== */

const API_URL = window.location.origin;

document.addEventListener('DOMContentLoaded', () => {
  if (window.router) {
    window.router.init();
  }

  initTheme();
  initCustomCursor();
  initBackgroundParticles();
  initHeaderScroll();
  initMobileNav();
  initNewsletter();
  initMagneticButtons();
  hideLoadingScreen();
});

function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  if (!themeToggle) return;
  
  const savedTheme = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  const icon = themeToggle.querySelector('i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

function initCustomCursor() {
  const cursorDot = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');
  if (!cursorDot || !cursorRing) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  function addCursorHoverListeners() {
    const hoverables = 'a, button, select, input, textarea, .gallery-item, .rating-star, .service-card, .package-card';
    document.body.addEventListener('mouseenter', (e) => {
      if (e.target.matches && e.target.matches(hoverables)) {
        document.body.classList.add('cursor-hover');
      }
    }, true);

    document.body.addEventListener('mouseleave', (e) => {
      if (e.target.matches && e.target.matches(hoverables)) {
        document.body.classList.remove('cursor-hover');
      }
    }, true);
  }
  addCursorHoverListeners();
}

function initBackgroundParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  
  function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  setCanvasSize();
  window.addEventListener('resize', setCanvasSize);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.opacity = Math.random() * 0.5 + 0.15;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      const theme = document.documentElement.getAttribute('data-theme');
      let fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
      
      if (theme === 'light') {
        fillStyle = `rgba(59, 130, 246, ${this.opacity * 0.6})`;
      } else {
        const rand = Math.random();
        if (rand > 0.6) fillStyle = `rgba(236, 72, 153, ${this.opacity})`;
        else if (rand > 0.3) fillStyle = `rgba(234, 179, 8, ${this.opacity})`;
      }

      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    const particleCount = Math.floor((canvas.width * canvas.height) / 16000);
    for (let i = 0; i < Math.min(particleCount, 85); i++) {
      particlesArray.push(new Particle());
    }
  }
  initParticles();
  window.addEventListener('resize', initParticles);

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

function initHeaderScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileNav() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileClose = document.getElementById('mobile-close');
  const overlay = document.getElementById('mobile-nav-overlay');

  if (!mobileToggle || !overlay) return;

  mobileToggle.addEventListener('click', () => {
    overlay.classList.add('open');
  });

  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMobileMenu();
  });
}

function closeMobileMenu() {
  const overlay = document.getElementById('mobile-nav-overlay');
  if (overlay) {
    overlay.classList.remove('open');
  }
}
window.closeMobileMenu = closeMobileMenu;

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const msg = document.getElementById('newsletter-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');
    
    msg.textContent = 'Subscribing...';
    setTimeout(() => {
      msg.textContent = 'Welcome! You have successfully subscribed to FRESCOR.';
      if (emailInput) emailInput.value = '';
      setTimeout(() => { msg.textContent = ''; }, 5000);
    }, 1200);
  });
}

function hideLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  const loaderBar = loader.querySelector('.loader-bar');

  if (window.gsap && loaderBar) {
    gsap.to(loaderBar, {
      width: '100%',
      duration: 1.0,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            loader.style.display = 'none';
          }
        });
      }
    });
  } else {
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => { loader.style.display = 'none'; }, 500);
    }, 1000);
  }
}

function initMagneticButtons() {
  if (!window.gsap) return;

  const magneticBtns = document.querySelectorAll('.magnetic-btn');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.4)'
      });
    });
  });
}
window.initMagneticButtons = initMagneticButtons;

function updateHeaderAuthButton() {
  const authBtn = document.getElementById('auth-nav-btn');
  const mobileAuthBtn = document.getElementById('mobile-auth-link');
  if (!authBtn) return;

  const token = localStorage.getItem('token');
  const userJson = localStorage.getItem('user');

  if (token && userJson) {
    try {
      const user = JSON.parse(userJson);
      let redirectUrl = '/dashboard';
      let label = 'My Account';

      if (user.role === 'admin') {
        redirectUrl = '/admin';
        label = 'Admin Panel';
      } else if (user.role === 'organizer') {
        redirectUrl = '/organizer';
        label = 'Organizer Panel';
      }

      authBtn.setAttribute('href', redirectUrl);
      authBtn.innerHTML = `<span>${label}</span>`;
      
      if (mobileAuthBtn) {
        mobileAuthBtn.setAttribute('href', redirectUrl);
        mobileAuthBtn.textContent = label;
      }
    } catch (e) {
      console.error(e);
      resetAuthButtons(authBtn, mobileAuthBtn);
    }
  } else {
    resetAuthButtons(authBtn, mobileAuthBtn);
  }
}

function resetAuthButtons(desktopBtn, mobileBtn) {
  if (desktopBtn) {
    desktopBtn.setAttribute('href', '/login');
    desktopBtn.innerHTML = '<span>Login</span>';
  }
  if (mobileBtn) {
    mobileBtn.setAttribute('href', '/login');
    mobileBtn.textContent = 'Login / Register';
  }
}
window.updateHeaderAuthButton = updateHeaderAuthButton;
