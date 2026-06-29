/* ==========================================
   FRESCOR CUSTOM SPA ROUTER (BUTTERY SMOOTH)
   ========================================== */

const router = {
  routes: {
    '/': { template: '/pages/home.html', title: 'FRESCOR | Premium Event Planners', controller: 'initHome' },
    '/about': { template: '/pages/about.html', title: 'About Us | FRESCOR', controller: 'initAbout' },
    '/services': { template: '/pages/services.html', title: 'Our Services | FRESCOR', controller: 'initServices' },
    '/events': { template: '/pages/events.html', title: 'Events Portfolio | FRESCOR', controller: 'initEvents' },
    '/gallery': { template: '/pages/gallery.html', title: 'Gallery Showcase | FRESCOR', controller: 'initGallery' },
    '/packages': { template: '/pages/packages.html', title: 'Luxury Packages | FRESCOR', controller: 'initPackages' },
    '/testimonials': { template: '/pages/testimonials.html', title: 'Client Testimonials | FRESCOR', controller: 'initTestimonials' },
    '/blog': { template: '/pages/blog.html', title: 'Inspiring Blogs | FRESCOR', controller: 'initBlog' },
    '/contact': { template: '/pages/contact.html', title: 'Connect With Us | FRESCOR', controller: 'initContact' },
    '/login': { template: '/pages/login.html', title: 'Access Account | FRESCOR', controller: 'initAuth' },
    '/register': { template: '/pages/register.html', title: 'Join FRESCOR | FRESCOR', controller: 'initAuth' },
    '/dashboard': { template: '/pages/dashboard.html', title: 'User Dashboard | FRESCOR', controller: 'initDashboard' },
    '/admin': { template: '/pages/admin.html', title: 'Admin Command Center | FRESCOR', controller: 'initAdmin' },
    '/organizer': { template: '/pages/organizer.html', title: 'Organizer Command Center | FRESCOR', controller: 'initOrganizer' }
  },

  init() {
    document.body.addEventListener('click', (e) => {
      const link = e.target.closest('[data-link]');
      if (link) {
        e.preventDefault();
        this.navigateTo(link.getAttribute('href'));
      }
    });

    window.addEventListener('popstate', () => {
      this.handleRoute(window.location.pathname);
    });

    this.handleRoute(window.location.pathname);
  },

  navigateTo(url) {
    if (window.location.pathname === url) return;
    window.history.pushState(null, null, url);
    this.handleRoute(url);
  },

  async handleRoute(path) {
    let route = this.routes[path];
    
    if (!route) {
      route = this.routes['/'];
      window.history.replaceState(null, null, '/');
    }

    document.title = route.title;
    this.updateActiveNav(path);

    if (typeof closeMobileMenu === 'function') {
      closeMobileMenu();
    }

    const mainContent = document.getElementById('main-content');
    
    if (window.gsap) {
      gsap.to(mainContent, {
        opacity: 0,
        y: 10,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: async () => {
          await this.loadView(route, mainContent);
        }
      });
    } else {
      await this.loadView(route, mainContent);
    }
  },

  async loadView(route, container) {
    try {
      const response = await fetch(route.template);
      if (!response.ok) {
        throw new Error(`Failed to load template: ${route.template}`);
      }
      
      const htmlContent = await response.text();
      container.innerHTML = htmlContent;

      window.scrollTo({ top: 0, behavior: 'instant' });

      if (window.gsap) {
        gsap.fromTo(container,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'all' }
        );
      }

      if (route.controller && typeof window[route.controller] === 'function') {
        window[route.controller]();
      }

      if (typeof updateHeaderAuthButton === 'function') {
        updateHeaderAuthButton();
      }

      if (typeof initMagneticButtons === 'function') {
        initMagneticButtons();
      }

    } catch (error) {
      console.error('Routing load error:', error);
      container.innerHTML = `
        <section class="glass-card" style="margin-top: 100px; text-align: center;">
          <h2>Route Load Error</h2>
          <p>We encountered an issue loading this page. Please try refreshing or returning to home.</p>
          <a href="/" class="glow-btn" style="margin-top: 1.5rem;" data-link><span>Back to Home</span></a>
        </section>
      `;
    }
  },

  updateActiveNav(path) {
    document.querySelectorAll('.nav-link').forEach(link => {
      if (link.getAttribute('href') === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      if (link.getAttribute('href') === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
};
window.router = router;
