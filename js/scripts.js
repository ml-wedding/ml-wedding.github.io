window.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('navLinks');

  const updateNav = () => nav?.classList.toggle('scrolled', window.scrollY > 24);
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  menuButton?.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navLinks?.classList.toggle('open', !isOpen);
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton?.setAttribute('aria-expanded', 'false');
      navLinks?.classList.remove('open');
    });
  });

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fireflies = document.querySelector('.fireflies');
  const motionToggle = document.querySelector('.motion-toggle');

  if (fireflies && motionToggle && !reducedMotion) {
    const lights = document.createDocumentFragment();
    for (let index = 0; index < 32; index++) {
      const light = document.createElement('span');
      const duration = 9 + Math.random() * 10;
      light.className = 'firefly';
      light.style.setProperty('--left', `${3 + Math.random() * 94}%`);
      light.style.setProperty('--size', `${2 + Math.random() * 3}px`);
      light.style.setProperty('--duration', `${duration}s`);
      light.style.setProperty('--delay', `${-Math.random() * duration}s`);
      light.style.setProperty('--drift', `${-35 + Math.random() * 70}px`);
      lights.append(light);
    }
    fireflies.append(lights);
    motionToggle.hidden = false;
    motionToggle.addEventListener('click', () => {
      const paused = fireflies.parentElement.classList.toggle('motion-paused');
      motionToggle.textContent = paused ? 'Resume fireflies' : 'Pause fireflies';
    });
  }

  const revealItems = document.querySelectorAll('.reveal:not(.visible)');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sections = document.querySelectorAll('main section[id]');
  const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55%' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const eventTime = document.querySelector('.detail-card time');
  const weddingDate = new Date(eventTime.dateTime);
  const countdown = document.getElementById('countdown');
  let countdownTimer;
  const updateCountdown = () => {
    const difference = weddingDate.getTime() - Date.now();
    if (!countdown) return;
    if (difference <= 0) {
      countdown.innerHTML = '<div class="wedding-day"><strong>Today is the day</strong><span>Let the celebration begin</span></div>';
      clearInterval(countdownTimer);
      return;
    }
    const units = {
      'cd-days': Math.floor(difference / 86400000),
      'cd-hours': Math.floor((difference / 3600000) % 24),
      'cd-mins': Math.floor((difference / 60000) % 60),
      'cd-secs': Math.floor((difference / 1000) % 60)
    };
    Object.entries(units).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = String(value).padStart(2, '0');
    });
  };
  countdownTimer = window.setInterval(updateCountdown, 1000);
  updateCountdown();

  const currentYear = document.getElementById('currentYear');
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
});
