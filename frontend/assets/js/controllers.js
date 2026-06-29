/* ==========================================
   FRESCOR PAGE CONTROLLERS (BUTTERY SMOOTH)
   ========================================== */

// --- 1. HOME CONTROLLER ---
function initHome() {
  const container = document.querySelector('.hero-slider-container');
  if (container) {
    new Swiper('.hero-slider-container', {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      pagination: {
        el: '.hero-swiper-pagination',
        clickable: true,
      },
      speed: 1200
    });
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.utils.toArray('.stat-number').forEach(stat => {
      const targetVal = parseInt(stat.getAttribute('data-target'), 10) || 0;
      gsap.fromTo(stat, 
        { textContent: 0 },
        {
          textContent: targetVal,
          duration: 2.2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    if (document.querySelector('.stats-grid')) {
      gsap.from('.stats-grid .glass-card', {
        opacity: 0,
        y: 35,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 85%'
        }
      });
    }
  }
}
window.initHome = initHome;

// --- 2. ABOUT CONTROLLER ---
function initAbout() {
  if (window.gsap && window.ScrollTrigger) {
    if (document.querySelector('.about-story-text')) {
      gsap.from('.about-story-text > *', {
        opacity: 0,
        x: -30,
        duration: 0.7,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.about-story-text',
          start: 'top 80%'
        }
      });
    }

    if (document.querySelector('.about-img-frame')) {
      gsap.from('.about-img-frame', {
        scale: 0.95,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-img-frame',
          start: 'top 80%'
        }
      });
    }

    if (document.querySelector('.values-grid')) {
      gsap.from('.value-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.values-grid',
          start: 'top 85%'
        }
      });
    }
  }
}
window.initAbout = initAbout;

// --- 3. SERVICES CONTROLLER ---
function initServices() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    let animationFrame;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (centerY - y) / 14;
      const rotateY = (x - centerX) / 14;
      
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        card.style.borderColor = 'rgba(139, 92, 246, 0.4)';
      });
    });

    card.addEventListener('mouseleave', () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
      card.style.borderColor = 'var(--surface-border)';
    });
  });
}
window.initServices = initServices;

// --- 4. EVENTS CONTROLLER ---
function initEvents() {
  if (window.gsap && window.ScrollTrigger) {
    const panels = gsap.utils.toArray('.event-horizontal-slide');
    if (panels.length === 0) return;

    const container = document.querySelector('.horizontal-scroll-container');
    if (!container) return;
    
    gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: '.horizontal-scroll-viewport',
        pin: true,
        scrub: 0.8,
        snap: 1 / (panels.length - 1),
        start: 'top top',
        end: () => '+=' + container.offsetWidth,
        invalidateOnRefresh: true
      }
    });
  }
}
window.initEvents = initEvents;

// --- 5. GALLERY CONTROLLER ---
async function initGallery() {
  const masonry = document.querySelector('.gallery-masonry');
  if (!masonry) return;

  try {
    masonry.innerHTML = '<p class="loader-text" style="grid-column: 1/-1; text-align:center; padding: 3rem 0;">Retrieving visual portfolio...</p>';
    
    const res = await fetch('/api/gallery');
    const data = await res.json();
    
    if (data.success && data.items.length > 0) {
      renderGalleryItems(data.items);
      setupGalleryFilters(data.items);
      setupLightbox();
    } else {
      masonry.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 3rem 0;">No images in the showcase.</p>';
    }
  } catch (error) {
    console.error(error);
    masonry.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:red; padding: 3rem 0;">Failed to retrieve gallery portfolio.</p>';
  }
}

function renderGalleryItems(items) {
  const masonry = document.querySelector('.gallery-masonry');
  if (!masonry) return;
  masonry.innerHTML = '';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'gallery-item glass-card';
    card.style.padding = '0.8rem';
    card.style.cursor = 'pointer';
    card.setAttribute('data-category', item.category);
    card.innerHTML = `
      <div style="position: relative; overflow: hidden; border-radius: 16px; height: 260px;">
        <img src="${item.image}" alt="${item.title}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease-out-cubic);">
        <div class="gallery-item-overlay" style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(10,10,15,0.9) 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem; opacity: 0; transition: opacity 0.4s ease;">
          <h4 style="font-family: 'Outfit', sans-serif; font-size: 1.2rem; color: #fff;">${item.title}</h4>
          <span style="font-size: 0.8rem; color: var(--gold); text-transform: uppercase; font-weight: 600;">${item.category}</span>
        </div>
      </div>
    `;

    card.addEventListener('mouseenter', () => {
      const img = card.querySelector('img');
      const overlay = card.querySelector('.gallery-item-overlay');
      if (img) img.style.transform = 'scale(1.08)';
      if (overlay) overlay.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
      const img = card.querySelector('img');
      const overlay = card.querySelector('.gallery-item-overlay');
      if (img) img.style.transform = 'scale(1)';
      if (overlay) overlay.style.opacity = '0';
    });

    masonry.appendChild(card);
  });
}

function setupGalleryFilters(allItems) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.style.background = 'var(--surface-color)';
        b.style.border = '1px solid var(--surface-border)';
        b.style.boxShadow = 'none';
      });
      
      btn.classList.add('active');
      btn.style.background = 'linear-gradient(135deg, var(--primary), var(--accent))';
      btn.style.border = 'none';
      btn.style.boxShadow = '0 10px 25px var(--primary-glow)';

      const filterVal = btn.getAttribute('data-filter');
      const items = document.querySelectorAll('.gallery-item');
      
      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filterVal === 'All' || cat === filterVal) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

function setupLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  if (!lightbox) return;
  const lightboxImg = lightbox.querySelector('.lightbox-content img');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('img').getAttribute('src');
      if (lightboxImg) lightboxImg.setAttribute('src', imgSrc);
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    });
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
}
window.initGallery = initGallery;

// --- 6. PACKAGES CONTROLLER ---
function initPackages() {
  const packageBtns = document.querySelectorAll('.package-card .glow-btn');
  packageBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const packageName = btn.closest('.package-card').querySelector('h3').textContent;
      localStorage.setItem('selected_package', packageName);
      window.router.navigateTo('/contact');
    });
  });
}
window.initPackages = initPackages;

// --- 7. TESTIMONIALS CONTROLLER ---
async function initTestimonials() {
  const testimonialWrapper = document.querySelector('.testimonials-slider-container .swiper-wrapper');
  const reviewForm = document.getElementById('add-review-form');

  const stars = document.querySelectorAll('.rating-star');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const val = parseInt(star.getAttribute('data-value'), 10);
      const input = document.getElementById('form-rating');
      if (input) input.value = val;
      
      stars.forEach(s => {
        const sVal = parseInt(s.getAttribute('data-value'), 10);
        if (sVal <= val) {
          s.classList.add('active');
          s.style.color = 'var(--gold)';
        } else {
          s.classList.remove('active');
          s.style.color = 'var(--text-muted)';
        }
      });
    });
  });

  try {
    if (testimonialWrapper) {
      testimonialWrapper.innerHTML = '<div class="swiper-slide loader-text" style="text-align:center; padding: 2rem 0;">Retrieving client reviews...</div>';
      
      const res = await fetch('/api/testimonials');
      const data = await res.json();

      if (data.success && data.testimonials.length > 0) {
        testimonialWrapper.innerHTML = '';
        data.testimonials.forEach(t => {
          const slide = document.createElement('div');
          slide.className = 'swiper-slide';
          
          let starsHtml = '';
          for (let i = 1; i <= 5; i++) {
            starsHtml += `<i class="${i <= t.rating ? 'fa-solid' : 'fa-regular'} fa-star" style="color: var(--gold);"></i> `;
          }

          slide.innerHTML = `
            <div class="testimonial-slide-card glass-card" style="padding: 2.5rem; height: 100%; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div class="stars-row" style="margin-bottom: 1.2rem; font-size: 1.1rem;">${starsHtml}</div>
                <p class="testimonial-text" style="color: var(--text-secondary); font-style: italic; line-height: 1.8; margin-bottom: 2rem;">"${t.review}"</p>
              </div>
              <div class="reviewer-profile" style="display: flex; align-items: center; gap: 1.2rem;">
                <img src="${t.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}" alt="${t.name}" style="width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary);">
                <div class="reviewer-details">
                  <h4 style="font-family: 'Outfit', sans-serif; font-size: 1.1rem;">${t.name}</h4>
                  <span style="font-size: 0.8rem; color: var(--gold); text-transform: uppercase; font-weight: 600;">Verified Client</span>
                </div>
              </div>
            </div>
          `;
          testimonialWrapper.appendChild(slide);
        });

        new Swiper('.testimonials-slider-container', {
          loop: true,
          slidesPerView: 1,
          spaceBetween: 30,
          breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }
        });
      } else {
        testimonialWrapper.innerHTML = '<div class="swiper-slide" style="text-align:center; padding: 2rem 0;">Be the first to review FRESCOR! Submit your experience below.</div>';
      }
    }
  } catch (error) {
    console.error(error);
    if (testimonialWrapper) testimonialWrapper.innerHTML = '<div class="swiper-slide" style="text-align:center; color:red; padding: 2rem 0;">Failed to retrieve reviews.</div>';
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = reviewForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting Review...</span>';
      }

      const formData = new FormData(reviewForm);

      try {
        const res = await fetch('/api/testimonials', {
          method: 'POST',
          body: formData
        });

        const data = await res.json();
        if (data.success) {
          alert(data.message);
          reviewForm.reset();
          stars.forEach(s => {
            s.classList.remove('active');
            s.style.color = 'var(--text-muted)';
          });
        } else {
          alert(data.message || 'Error submitting review');
        }
      } catch (error) {
        console.error(error);
        alert('Server connection error. Please try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Submit Review</span>';
        }
      }
    });
  }
}
window.initTestimonials = initTestimonials;

// --- 8. BLOG CONTROLLER ---
async function initBlog() {
  const grid = document.querySelector('.blog-grid');
  if (!grid) return;

  try {
    grid.innerHTML = '<p class="loader-text" style="grid-column: 1/-1; text-align:center; padding: 3rem 0;">Loading fresh insights...</p>';
    
    const res = await fetch('/api/blogs');
    const data = await res.json();

    if (data.success && data.blogs.length > 0) {
      grid.innerHTML = '';
      data.blogs.forEach(blog => {
        const card = document.createElement('div');
        card.className = 'blog-card glass-card';
        card.style.padding = '0';
        card.style.overflow = 'hidden';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.justifySpaceBetween = 'space-between';
        
        const dateStr = new Date(blog.createdAt).toLocaleDateString('en-US', {
          year: 'numeric', month: 'short', day: 'numeric'
        });

        card.innerHTML = `
          <div class="blog-card-img" style="height: 220px; overflow: hidden;">
            <img src="${blog.image || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'}" alt="${blog.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease-out-cubic);">
          </div>
          <div class="blog-card-content" style="padding: 2rem; display: flex; flex-direction: column; justify-content: space-between; flex-grow: 1;">
            <div>
              <div class="blog-meta" style="display: flex; gap: 1.2rem; font-size: 0.82rem; color: var(--text-muted); margin-bottom: 1rem;">
                <span><i class="fa-regular fa-calendar" style="color: var(--primary);"></i> ${dateStr}</span>
                <span><i class="fa-regular fa-user" style="color: var(--accent);"></i> By ${blog.author}</span>
              </div>
              <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; margin-bottom: 1rem; line-height: 1.3;">${blog.title}</h3>
              <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.8rem;">${blog.content.substring(0, 110)}...</p>
            </div>
            <a href="#" class="blog-readmore" style="color: var(--gold); font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.6rem;">Read Article <i class="fa-solid fa-arrow-right-long"></i></a>
          </div>
        `;

        card.addEventListener('mouseenter', () => {
          const img = card.querySelector('img');
          if (img) img.style.transform = 'scale(1.08)';
        });

        card.addEventListener('mouseleave', () => {
          const img = card.querySelector('img');
          if (img) img.style.transform = 'scale(1)';
        });

        grid.appendChild(card);
      });
    } else {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 3rem 0;">No blog posts published yet.</p>';
    }
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:red; padding: 3rem 0;">Failed to retrieve blogs feed.</p>';
  }
}
window.initBlog = initBlog;

// --- 9. CONTACT CONTROLLER ---
function initContact() {
  const contactForm = document.getElementById('contact-form');
  
  const cachedPackage = localStorage.getItem('selected_package');
  if (cachedPackage) {
    const messageText = document.getElementById('contact-message');
    if (messageText) {
      messageText.value = `I am interested in reserving your [${cachedPackage}] planning package. Please schedule a consultation.`;
    }
    localStorage.removeItem('selected_package');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting Inquiry...</span>';
      }

      const token = localStorage.getItem('token');

      const bookingData = {
        eventType: document.getElementById('contact-event-type') ? document.getElementById('contact-event-type').value : 'Wedding',
        venue: document.getElementById('contact-venue') ? document.getElementById('contact-venue').value : 'Grand Ballroom',
        date: document.getElementById('contact-date') ? document.getElementById('contact-date').value : new Date().toISOString(),
        guests: document.getElementById('contact-guests') ? document.getElementById('contact-guests').value : 100,
        budget: document.getElementById('contact-budget') ? document.getElementById('contact-budget').value : 10000,
        requirements: document.getElementById('contact-message') ? document.getElementById('contact-message').value : ''
      };

      if (!token) {
        alert('You must be logged in to request an event booking. Redirecting to Login...');
        localStorage.setItem('pending_booking', JSON.stringify(bookingData));
        window.router.navigateTo('/login');
        return;
      }

      try {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(bookingData)
        });

        const data = await res.json();
        if (data.success) {
          alert(`Success! Booking Request Registered.\nBooking ID: ${data.booking.bookingId}\nWe have sent details to your account dashboard.`);
          contactForm.reset();
          window.router.navigateTo('/dashboard');
        } else {
          alert(data.message || 'Error submitting booking inquiry.');
        }
      } catch (error) {
        console.error(error);
        alert('Network connection failed. Please try again.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Book Consultation</span>';
        }
      }
    });
  }
}
window.initContact = initContact;

// --- 10. AUTH CONTROLLER (AMAZON MULTI-STEP) ---
function initAuth() {
  const emailForm = document.getElementById('email-verification-form');
  const passwordForm = document.getElementById('login-password-form');
  const registerForm = document.getElementById('register-form');

  const errorBox = document.getElementById('amazon-login-error');
  const errorMsg = document.getElementById('amazon-error-message');

  const step1 = document.getElementById('login-step-1');
  const step2 = document.getElementById('login-step-2');
  const displayEmail = document.getElementById('display-email');
  const changeEmailLink = document.getElementById('change-email-link');

  let enteredEmail = '';

  const showError = (msg) => {
    if (errorBox && errorMsg) {
      errorMsg.textContent = msg;
      errorBox.classList.add('active');
    } else {
      alert(msg);
    }
  };

  const hideError = () => {
    if (errorBox) {
      errorBox.classList.remove('active');
    }
  };

  if (emailForm) {
    emailForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideError();

      const emailInput = document.getElementById('login-email');
      enteredEmail = emailInput ? emailInput.value.trim() : '';

      const submitBtn = emailForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Verifying...</span>';
      }

      try {
        const res = await fetch('/api/auth/check-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: enteredEmail })
        });
        const data = await res.json();

        if (data.success && data.exists) {
          if (displayEmail) displayEmail.textContent = enteredEmail;
          if (step1) step1.classList.remove('active');
          if (step2) step2.classList.add('active');
        } else {
          showError(data.message || 'We cannot find an account with that email address.');
        }
      } catch (err) {
        console.error(err);
        showError('Could not establish connection to the server.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Continue</span>';
        }
      }
    });
  }

  if (changeEmailLink) {
    changeEmailLink.addEventListener('click', () => {
      hideError();
      if (step2) step2.classList.remove('active');
      if (step1) step1.classList.add('active');
    });
  }

  if (passwordForm) {
    passwordForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideError();

      const passwordInput = document.getElementById('login-password');
      const password = passwordInput ? passwordInput.value : '';
      const submitBtn = passwordForm.querySelector('button[type="submit"]');
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Signing in...</span>';
      }

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: enteredEmail, password })
        });
        
        const data = await res.json();
        
        if (data.success) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          
          updateHeaderAuthButton();

          const pending = localStorage.getItem('pending_booking');
          if (pending) {
            submitPendingBooking(data.token, pending);
          } else {
            let redirect = '/dashboard';
            if (data.user.role === 'admin') {
              redirect = '/admin';
            } else if (data.user.role === 'organizer') {
              redirect = '/organizer';
            }
            window.router.navigateTo(redirect);
          }
        } else {
          showError(data.message || 'Incorrect password.');
        }
      } catch (error) {
        console.error(error);
        showError('Could not establish connection to the server.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Sign in</span>';
        }
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const phone = document.getElementById('reg-phone').value;
      const password = document.getElementById('reg-password').value;
      const confirmPassword = document.getElementById('reg-confirm-password').value;
      const role = document.getElementById('reg-role') ? document.getElementById('reg-role').value : 'user';
      const submitBtn = registerForm.querySelector('button[type="submit"]');

      if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Creating Account...</span>';
      }

      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, phone, password, role })
        });
        
        const data = await res.json();
        
        if (data.success) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
          
          updateHeaderAuthButton();
          
          const pending = localStorage.getItem('pending_booking');
          if (pending) {
            submitPendingBooking(data.token, pending);
          } else {
            let redirect = '/dashboard';
            if (data.user.role === 'admin') {
              redirect = '/admin';
            } else if (data.user.role === 'organizer') {
              redirect = '/organizer';
            }
            window.router.navigateTo(redirect);
          }
        } else {
          alert(data.message || 'Registration failed.');
        }
      } catch (error) {
        console.error(error);
        alert('Server connection error.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Create Account</span>';
        }
      }
    });
  }
}

async function submitPendingBooking(token, bookingJson) {
  try {
    const booking = JSON.parse(bookingJson);
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(booking)
    });
    
    const data = await res.json();
    localStorage.removeItem('pending_booking');
    
    if (data.success) {
      alert(`Account active & Booking Submitted!\nBooking ID: ${data.booking.bookingId}`);
    }
  } catch (error) {
    console.error(error);
  } finally {
    window.router.navigateTo('/dashboard');
  }
}
window.initAuth = initAuth;

// --- 11. DASHBOARD CONTROLLER ---
async function initDashboard() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.router.navigateTo('/login');
    return;
  }

  const userJson = localStorage.getItem('user');
  if (userJson) {
    const user = JSON.parse(userJson);
    const avatar = document.querySelector('.dash-profile-summary .avatar');
    const nameEl = document.getElementById('dash-user-name');
    const emailEl = document.getElementById('dash-user-email');
    const profileNameInput = document.getElementById('profile-name');
    const profilePhoneInput = document.getElementById('profile-phone');

    if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = user.name;
    if (emailEl) emailEl.textContent = user.email;
    if (profileNameInput) profileNameInput.value = user.name;
    if (profilePhoneInput) profilePhoneInput.value = user.phone;
  }

  const menuBtns = document.querySelectorAll('#user-dashboard .dash-menu-btn');
  const viewContents = document.querySelectorAll('#user-dashboard .dash-view-content');
  
  menuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');
      
      menuBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      viewContents.forEach(view => {
        if (view.id === targetView) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });

  const logoutBtn = document.getElementById('dash-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      updateHeaderAuthButton();
      window.router.navigateTo('/');
    });
  }

  await fetchUserBookings(token);

  const profileForm = document.getElementById('dash-profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Saving Changes...</span>';
      }

      const name = document.getElementById('profile-name').value;
      const phone = document.getElementById('profile-phone').value;
      const password = document.getElementById('profile-password').value;

      let payload = { name, phone };
      if (password) payload.password = password;

      try {
        const res = await fetch('/api/auth/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success) {
          localStorage.setItem('user', JSON.stringify(data.user));
          alert('Profile settings updated successfully!');
          
          if (document.getElementById('dash-user-name')) document.getElementById('dash-user-name').textContent = data.user.name;
          const av = document.querySelector('.dash-profile-summary .avatar');
          if (av) av.textContent = data.user.name.charAt(0).toUpperCase();
        } else {
          alert(data.message || 'Error updating settings');
        }
      } catch (error) {
        console.error(error);
        alert('Server connection failed.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Save Settings</span>';
        }
      }
    });
  }
}

async function fetchUserBookings(token) {
  const container = document.getElementById('bookings-list-container');
  if (!container) return;

  try {
    container.innerHTML = '<p class="loader-text">Loading your scheduled events...</p>';
    
    const res = await fetch('/api/bookings/my-bookings', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const data = await res.json();

    if (data.success && data.bookings.length > 0) {
      container.innerHTML = '';
      
      data.bookings.forEach(b => {
        const ticket = document.createElement('div');
        ticket.className = 'booking-ticket glass-card';
        ticket.style.display = 'flex';
        ticket.style.justifyContent = 'space-between';
        ticket.style.alignItems = 'center';
        
        const dateStr = new Date(b.date).toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric'
        });

        ticket.innerHTML = `
          <div class="ticket-header">
            <h4 style="font-family: 'Outfit', sans-serif; font-size: 1.3rem; margin-bottom: 0.3rem;">${b.eventType}</h4>
            <span class="ticket-id" style="font-size: 0.8rem; color: var(--gold); font-weight: 600;">ID: ${b.bookingId}</span>
            <div class="ticket-details" style="display: flex; gap: 1.5rem; margin-top: 1rem; font-size: 0.88rem; color: var(--text-secondary);">
              <span><i class="fa-solid fa-map-pin" style="color: var(--primary);"></i> ${b.venue}</span>
              <span><i class="fa-regular fa-calendar" style="color: var(--accent);"></i> ${dateStr}</span>
              <span><i class="fa-solid fa-users"></i> ${b.guests} Guests</span>
              <span><i class="fa-solid fa-coins"></i> $${b.budget.toLocaleString()}</span>
            </div>
          </div>
          <div>
            <span class="admin-badge ${b.status === 'approved' ? 'user' : (b.status === 'completed' ? 'admin' : 'user')}" style="padding: 0.5rem 1.2rem; font-size: 0.8rem;">${b.status}</span>
          </div>
        `;
        container.appendChild(ticket);
      });
    } else {
      container.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">You have no active events scheduled.</p>
          <a href="/contact" class="glow-btn" data-link><span>Book Your Event</span></a>
        </div>
      `;
    }
  } catch (error) {
    console.error(error);
    container.innerHTML = '<p style="color:red;">Failed to retrieve active bookings.</p>';
  }
}
window.initDashboard = initDashboard;

// --- 12. ADMIN CONTROLLER ---
let activeAdminCharts = {};

async function initAdmin() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.router.navigateTo('/login');
    return;
  }

  const userJson = localStorage.getItem('user');
  if (userJson) {
    const user = JSON.parse(userJson);
    if (user.role !== 'admin') {
      alert('Forbidden: Admin access only.');
      window.router.navigateTo('/dashboard');
      return;
    }
  }

  const menuBtns = document.querySelectorAll('#admin-dashboard .dash-menu-btn');
  const viewContents = document.querySelectorAll('#admin-dashboard .dash-view-content');
  
  menuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');
      
      menuBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      viewContents.forEach(view => {
        if (view.id === targetView) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });

  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      updateHeaderAuthButton();
      window.router.navigateTo('/');
    });
  }

  await loadAdminDashboardStats(token);
  await loadAdminBookings(token);
  await loadAdminUsers(token);
  await loadAdminTestimonials(token);
  await loadAdminGallery(token);
  await loadAdminBlogs(token);

  setupAdminForms(token);
}

async function loadAdminDashboardStats(token) {
  try {
    const resUsers = await fetch('/api/auth/users', { headers: { 'Authorization': `Bearer ${token}` } });
    const resBookings = await fetch('/api/bookings', { headers: { 'Authorization': `Bearer ${token}` } });
    const resEvents = await fetch('/api/events');

    const dataUsers = await resUsers.json();
    const dataBookings = await resBookings.json();
    const dataEvents = await resEvents.json();

    if (dataUsers.success && dataBookings.success) {
      const totalUsers = dataUsers.users.length;
      const totalBookings = dataBookings.bookings.length;
      const totalEvents = dataEvents.events.length;
      
      let revenue = 0;
      dataBookings.bookings.forEach(b => {
        if (b.status === 'approved' || b.status === 'completed') {
          revenue += b.budget;
        }
      });

      if (document.getElementById('stat-total-users')) document.getElementById('stat-total-users').textContent = totalUsers;
      if (document.getElementById('stat-total-bookings')) document.getElementById('stat-total-bookings').textContent = totalBookings;
      if (document.getElementById('stat-total-events')) document.getElementById('stat-total-events').textContent = totalEvents;
      if (document.getElementById('stat-revenue')) document.getElementById('stat-revenue').textContent = `$${revenue.toLocaleString()}`;

      initAnalyticsCharts(dataBookings.bookings);
    }
  } catch (error) {
    console.error(error);
  }
}

function initAnalyticsCharts(bookings) {
  const elB = document.getElementById('chart-bookings');
  const elR = document.getElementById('chart-revenue');
  if (!elB || !elR) return;

  const ctxBookings = elB.getContext('2d');
  const ctxRevenue = elR.getContext('2d');

  if (activeAdminCharts.bookings) activeAdminCharts.bookings.destroy();
  if (activeAdminCharts.revenue) activeAdminCharts.revenue.destroy();

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyBookingCounts = new Array(12).fill(0);
  const monthlyRevenueTotals = new Array(12).fill(0);

  bookings.forEach(b => {
    const date = new Date(b.date);
    const monthIndex = date.getMonth();
    monthlyBookingCounts[monthIndex]++;
    if (b.status === 'approved' || b.status === 'completed') {
      monthlyRevenueTotals[monthIndex] += b.budget;
    }
  });

  activeAdminCharts.bookings = new Chart(ctxBookings, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Monthly Bookings',
        data: monthlyBookingCounts,
        backgroundColor: '#8b5cf6',
        borderRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });

  activeAdminCharts.revenue = new Chart(ctxRevenue, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Revenue ($)',
        data: monthlyRevenueTotals,
        borderColor: '#ec4899',
        backgroundColor: 'rgba(236, 72, 153, 0.12)',
        fill: true,
        tension: 0.4
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

async function loadAdminBookings(token) {
  const tbody = document.getElementById('admin-bookings-tbody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/bookings', { headers: { 'Authorization': `Bearer ${token}` } });
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      data.bookings.forEach(b => {
        const dateStr = new Date(b.date).toLocaleDateString();
        const tr = document.createElement('tr');
        
        let actionsHtml = '';
        if (b.status === 'pending') {
          actionsHtml = `
            <button class="btn-icon approve" title="Approve" onclick="updateStatus('${b._id}', 'approved')"><i class="fa-solid fa-check"></i></button>
            <button class="btn-icon delete" title="Reject" onclick="updateStatus('${b._id}', 'rejected')"><i class="fa-solid fa-xmark"></i></button>
          `;
        } else if (b.status === 'approved') {
          actionsHtml = `
            <button class="btn-icon approve" title="Mark Completed" onclick="updateStatus('${b._id}', 'completed')"><i class="fa-solid fa-clipboard-check"></i></button>
          `;
        }
        
        actionsHtml += `
          <button class="btn-icon delete" title="Delete Booking" onclick="deleteBookingRecord('${b._id}')"><i class="fa-solid fa-trash-can"></i></button>
        `;

        tr.innerHTML = `
          <td>${b.bookingId}</td>
          <td>${b.userId ? b.userId.name : 'Guest'}</td>
          <td>${b.eventType}</td>
          <td>${dateStr}</td>
          <td>$${b.budget.toLocaleString()}</td>
          <td><span class="admin-badge user">${b.status}</span></td>
          <td><div class="action-btn-group">${actionsHtml}</div></td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
  }
}

window.updateStatus = async (id, newStatus) => {
  const token = localStorage.getItem('token');
  if (!confirm(`Are you sure you want to update the booking status to ${newStatus}?`)) return;

  try {
    const res = await fetch(`/api/bookings/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status: newStatus })
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminBookings(token);
      loadAdminDashboardStats(token);
    }
  } catch (err) {
    console.error(err);
  }
};

window.deleteBookingRecord = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to delete this booking history?')) return;

  try {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminBookings(token);
      loadAdminDashboardStats(token);
    }
  } catch (err) {
    console.error(err);
  }
};

async function loadAdminUsers(token) {
  const tbody = document.getElementById('admin-users-tbody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/auth/users', { headers: { 'Authorization': `Bearer ${token}` } });
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      data.users.forEach(u => {
        const tr = document.createElement('tr');
        
        let blockLabel = u.isBlocked ? 'Unblock' : 'Block';
        let blockIcon = u.isBlocked ? 'fa-lock-open' : 'fa-lock';
        
        let actionsHtml = '';
        if (u.role !== 'admin') {
          actionsHtml = `
            <button class="btn-icon" title="${blockLabel} User" onclick="toggleBlock('${u._id}')"><i class="fa-solid ${blockIcon}"></i></button>
            <button class="btn-icon delete" title="Delete User" onclick="deleteUserRecord('${u._id}')"><i class="fa-solid fa-trash-can"></i></button>
          `;
        } else {
          actionsHtml = '<span style="font-size: 0.8rem; color:var(--text-muted);">Admin Profile Protected</span>';
        }

        tr.innerHTML = `
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td>${u.phone}</td>
          <td><span class="admin-badge ${u.role}">${u.role}</span></td>
          <td><span class="admin-badge ${u.isBlocked ? 'admin' : 'user'}">${u.isBlocked ? 'Suspended' : 'Active'}</span></td>
          <td><div class="action-btn-group">${actionsHtml}</div></td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
  }
}

window.toggleBlock = async (id) => {
  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`/api/auth/users/${id}/block`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminUsers(token);
    }
  } catch (err) {
    console.error(err);
  }
};

window.deleteUserRecord = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to permanently delete this user?')) return;

  try {
    const res = await fetch(`/api/auth/users/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminUsers(token);
    }
  } catch (err) {
    console.error(err);
  }
};

async function loadAdminTestimonials(token) {
  const tbody = document.getElementById('admin-testimonials-tbody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/testimonials/admin', { headers: { 'Authorization': `Bearer ${token}` } });
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      data.testimonials.forEach(t => {
        const tr = document.createElement('tr');
        
        let approveBtn = '';
        if (t.status === 'pending') {
          approveBtn = `<button class="btn-icon approve" title="Approve" onclick="approveTestimonial('${t._id}')"><i class="fa-solid fa-check"></i></button>`;
        }

        tr.innerHTML = `
          <td>${t.name}</td>
          <td>${t.rating} / 5</td>
          <td>${t.review.substring(0, 80)}...</td>
          <td><span class="admin-badge user">${t.status}</span></td>
          <td>
            <div class="action-btn-group">
              ${approveBtn}
              <button class="btn-icon delete" title="Delete Review" onclick="deleteTestimonialRecord('${t._id}')"><i class="fa-solid fa-trash-can"></i></button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
  }
}

window.approveTestimonial = async (id) => {
  const token = localStorage.getItem('token');
  try {
    const res = await fetch(`/api/testimonials/${id}/approve`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminTestimonials(token);
    }
  } catch (err) {
    console.error(err);
  }
};

window.deleteTestimonialRecord = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to delete this testimonial?')) return;

  try {
    const res = await fetch(`/api/testimonials/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminTestimonials(token);
    }
  } catch (err) {
    console.error(err);
  }
};

async function loadAdminGallery(token) {
  const tbody = document.getElementById('admin-gallery-tbody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/gallery');
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      data.items.forEach(g => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><img src="${g.image}" style="width: 52px; height: 52px; object-fit:cover; border-radius: 10px;"></td>
          <td>${g.title}</td>
          <td>${g.category}</td>
          <td>
            <button class="btn-icon delete" title="Delete Portfolio" onclick="deleteGalleryRecord('${g._id}')"><i class="fa-solid fa-trash-can"></i></button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
  }
}

window.deleteGalleryRecord = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to delete this gallery item?')) return;

  try {
    const res = await fetch(`/api/gallery/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminGallery(token);
    }
  } catch (err) {
    console.error(err);
  }
};

async function loadAdminBlogs(token) {
  const tbody = document.getElementById('admin-blogs-tbody');
  if (!tbody) return;

  try {
    const res = await fetch('/api/blogs');
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      data.blogs.forEach(b => {
        const dateStr = new Date(b.createdAt).toLocaleDateString();
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${b.title}</td>
          <td>${b.author}</td>
          <td>${dateStr}</td>
          <td>
            <button class="btn-icon delete" title="Delete Blog" onclick="deleteBlogRecord('${b._id}')"><i class="fa-solid fa-trash-can"></i></button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
  }
}

window.deleteBlogRecord = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to delete this blog post?')) return;

  try {
    const res = await fetch(`/api/blogs/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadAdminBlogs(token);
    }
  } catch (err) {
    console.error(err);
  }
};

function setupAdminForms(token) {
  const modalEvent = document.getElementById('admin-modal-event');
  const modalGallery = document.getElementById('admin-modal-gallery');
  const modalBlog = document.getElementById('admin-modal-blog');

  window.showAddEventModal = () => { if (modalEvent) modalEvent.style.display = 'flex'; };
  window.closeEventModal = () => { if (modalEvent) modalEvent.style.display = 'none'; };
  
  window.showAddGalleryModal = () => { if (modalGallery) modalGallery.style.display = 'flex'; };
  window.closeGalleryModal = () => { if (modalGallery) modalGallery.style.display = 'none'; };
  
  window.showAddBlogModal = () => { if (modalBlog) modalBlog.style.display = 'flex'; };
  window.closeBlogModal = () => { if (modalBlog) modalBlog.style.display = 'none'; };

  const formEvent = document.getElementById('admin-add-event-form');
  if (formEvent) {
    formEvent.onsubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(formEvent);
      try {
        const res = await fetch('/api/events', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await res.json();
        if (data.success) {
          alert('Event Created Successfully!');
          formEvent.reset();
          closeEventModal();
          loadAdminDashboardStats(token);
        } else {
          alert(data.message || 'Error creating event');
        }
      } catch (err) {
        console.error(err);
      }
    };
  }

  const formGallery = document.getElementById('admin-add-gallery-form');
  if (formGallery) {
    formGallery.onsubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(formGallery);
      try {
        const res = await fetch('/api/gallery', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await res.json();
        if (data.success) {
          alert('Gallery item uploaded!');
          formGallery.reset();
          closeGalleryModal();
          loadAdminGallery(token);
        } else {
          alert(data.message || 'Error uploading gallery asset');
        }
      } catch (err) {
        console.error(err);
      }
    };
  }

  const formBlog = document.getElementById('admin-add-blog-form');
  if (formBlog) {
    formBlog.onsubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(formBlog);
      try {
        const res = await fetch('/api/blogs', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await res.json();
        if (data.success) {
          alert('Blog post created!');
          formBlog.reset();
          closeBlogModal();
          loadAdminBlogs(token);
        } else {
          alert(data.message || 'Error creating blog post');
        }
      } catch (err) {
        console.error(err);
      }
    };
  }
}
window.initAdmin = initAdmin;

// --- 13. ORGANIZER CONTROLLER ---
async function initOrganizer() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.router.navigateTo('/login');
    return;
  }

  const userJson = localStorage.getItem('user');
  if (userJson) {
    const user = JSON.parse(userJson);
    if (user.role !== 'organizer' && user.role !== 'admin') {
      alert('Forbidden: Organizer access only.');
      window.router.navigateTo('/dashboard');
      return;
    }

    const avatar = document.getElementById('org-avatar');
    const nameEl = document.getElementById('org-user-name');
    const emailEl = document.getElementById('org-user-email');
    const profileNameInput = document.getElementById('org-profile-name');
    const profilePhoneInput = document.getElementById('org-profile-phone');

    if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
    if (nameEl) nameEl.textContent = user.name;
    if (emailEl) emailEl.textContent = user.email;
    if (profileNameInput) profileNameInput.value = user.name;
    if (profilePhoneInput) profilePhoneInput.value = user.phone;
  }

  const menuBtns = document.querySelectorAll('#organizer-dashboard .dash-menu-btn');
  const viewContents = document.querySelectorAll('#organizer-dashboard .dash-view-content');
  
  menuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-view');
      
      menuBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      viewContents.forEach(view => {
        if (view.id === targetView) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });

  const logoutBtn = document.getElementById('org-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      updateHeaderAuthButton();
      window.router.navigateTo('/');
    });
  }

  await loadOrganizerEvents(token);
  await loadOrganizerBookings(token);

  setupOrganizerForms(token);
}
window.initOrganizer = initOrganizer;

async function loadOrganizerEvents(token) {
  const tbody = document.getElementById('org-events-tbody');
  if (!tbody) return;

  try {
    tbody.innerHTML = '<tr><td colspan="5" class="loader-text" style="text-align:center;">Loading events...</td></tr>';
    
    const user = JSON.parse(localStorage.getItem('user'));
    const res = await fetch(`/api/events?organizer=${user._id}`);
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      if (data.events.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 2rem 0; color: var(--text-secondary);">No showcase events created. Click Create Event to get started!</td></tr>';
        return;
      }
      data.events.forEach(e => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><img src="${e.image || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=100&q=80'}" style="width: 52px; height: 52px; object-fit:cover; border-radius: 10px;"></td>
          <td>${e.title}</td>
          <td><span class="admin-badge user">${e.category}</span></td>
          <td>$${e.price.toLocaleString()}</td>
          <td>
            <button class="btn-icon delete" title="Delete Event" onclick="deleteEventOrg('${e._id}')"><i class="fa-solid fa-trash-can"></i></button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:red;">Failed to retrieve events.</td></tr>';
  }
}

async function loadOrganizerBookings(token) {
  const tbody = document.getElementById('org-bookings-tbody');
  if (!tbody) return;

  try {
    tbody.innerHTML = '<tr><td colspan="7" class="loader-text" style="text-align:center;">Loading booking requests...</td></tr>';
    
    const res = await fetch('/api/bookings/organizer', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();

    if (data.success) {
      tbody.innerHTML = '';
      if (data.bookings.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 2rem 0; color: var(--text-secondary);">No booking demands found.</td></tr>';
        return;
      }
      data.bookings.forEach(b => {
        const dateStr = new Date(b.date).toLocaleDateString();
        const tr = document.createElement('tr');
        
        let actionsHtml = '';
        if (b.status === 'pending') {
          actionsHtml = `
            <button class="btn-icon approve" title="Approve" onclick="updateStatusOrg('${b._id}', 'approved')"><i class="fa-solid fa-check"></i></button>
            <button class="btn-icon delete" title="Reject" onclick="updateStatusOrg('${b._id}', 'rejected')"><i class="fa-solid fa-xmark"></i></button>
          `;
        } else if (b.status === 'approved') {
          actionsHtml = `
            <button class="btn-icon approve" title="Mark Completed" onclick="updateStatusOrg('${b._id}', 'completed')"><i class="fa-solid fa-clipboard-check"></i></button>
          `;
        } else {
          actionsHtml = '<span style="font-size:0.8rem; color:var(--text-muted);">No actions available</span>';
        }
        
        tr.innerHTML = `
          <td>${b.bookingId}</td>
          <td>${b.userId ? b.userId.name : 'Guest'}</td>
          <td>${b.eventType}</td>
          <td>${dateStr}</td>
          <td>$${b.budget.toLocaleString()}</td>
          <td><span class="admin-badge user">${b.status}</span></td>
          <td><div class="action-btn-group">${actionsHtml}</div></td>
        `;
        tbody.appendChild(tr);
      });
    }
  } catch (error) {
    console.error(error);
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red;">Failed to retrieve booking demands.</td></tr>';
  }
}

window.deleteEventOrg = async (id) => {
  const token = localStorage.getItem('token');
  if (!confirm('Are you sure you want to delete this showcase event?')) return;

  try {
    const res = await fetch(`/api/events/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadOrganizerEvents(token);
    } else {
      alert(data.message || 'Failed to delete event');
    }
  } catch (err) {
    console.error(err);
  }
};

window.updateStatusOrg = async (id, newStatus) => {
  const token = localStorage.getItem('token');
  if (!confirm(`Are you sure you want to update the booking status to ${newStatus}?`)) return;

  try {
    const res = await fetch(`/api/bookings/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status: newStatus })
    });
    const data = await res.json();
    if (data.success) {
      alert(data.message);
      loadOrganizerBookings(token);
    } else {
      alert(data.message || 'Failed to update status');
    }
  } catch (err) {
    console.error(err);
  }
};

function setupOrganizerForms(token) {
  const modalEvent = document.getElementById('org-modal-event');

  window.showAddEventModalOrg = () => { if (modalEvent) modalEvent.style.display = 'flex'; };
  window.closeEventModalOrg = () => { if (modalEvent) modalEvent.style.display = 'none'; };

  const formEvent = document.getElementById('org-add-event-form');
  if (formEvent) {
    formEvent.onsubmit = async (e) => {
      e.preventDefault();
      const submitBtn = formEvent.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Saving...</span>';
      }

      const formData = new FormData(formEvent);
      try {
        const res = await fetch('/api/events', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await res.json();
        if (data.success) {
          alert('Showcase Event Created Successfully!');
          formEvent.reset();
          closeEventModalOrg();
          loadOrganizerEvents(token);
        } else {
          alert(data.message || 'Error creating event');
        }
      } catch (err) {
        console.error(err);
        alert('Server connection error.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Save Event</span>';
        }
      }
    };
  }

  const profileForm = document.getElementById('org-profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Saving...</span>';
      }

      const name = document.getElementById('org-profile-name').value;
      const phone = document.getElementById('org-profile-phone').value;
      const password = document.getElementById('org-profile-password').value;

      let payload = { name, phone };
      if (password) payload.password = password;

      try {
        const res = await fetch('/api/auth/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (data.success) {
          localStorage.setItem('user', JSON.stringify(data.user));
          alert('Profile settings updated successfully!');
          
          if (document.getElementById('org-user-name')) document.getElementById('org-user-name').textContent = data.user.name;
          const av = document.querySelector('#org-avatar');
          if (av) av.textContent = data.user.name.charAt(0).toUpperCase();
        } else {
          alert(data.message || 'Error updating settings');
        }
      } catch (error) {
        console.error(error);
        alert('Server connection failed.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Save Settings</span>';
        }
      }
    });
  }
}
