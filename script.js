(() => {
  // This is the phone number already published in the portfolio's contact links.
  const WHATSAPP_NUMBER = '254799594621';
  const whatsappMessage = "Hello, I'm interested in working with you on a digital project. I'd like to discuss an opportunity.";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
  document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = whatsappUrl;
  });

  const floatingWhatsApp = document.querySelector('.whatsapp-float');
  let placementQueued = false;
  const placeFloatingWhatsApp = () => {
    placementQueued = false;
    if (window.innerWidth > 650) {
      floatingWhatsApp.classList.remove('is-obscured');
      floatingWhatsApp.style.left = '';
      floatingWhatsApp.style.top = '';
      floatingWhatsApp.style.right = '';
      floatingWhatsApp.style.bottom = '';
      return;
    }

    const size = floatingWhatsApp.offsetWidth;
    const tooltip = floatingWhatsApp.querySelector('.wa-tooltip');
    const tooltipGap = floatingWhatsApp.classList.contains('is-announced') ? tooltip.offsetWidth + 76 : 0;
    const gutter = 16;
    const bottomInset = Math.max(17, Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('env(safe-area-inset-bottom)')) || 0);
    const candidates = [
      { x: window.innerWidth - size - gutter, y: window.innerHeight - size - bottomInset },
      { x: window.innerWidth - size - gutter, y: 78 },
      { x: gutter, y: window.innerHeight - size - bottomInset },
      { x: gutter, y: 78 }
    ];
    for (let y = 150; y <= window.innerHeight - size - 24; y += 72) {
      candidates.push({ x: window.innerWidth - size - gutter, y });
    }

    const important = [...document.querySelectorAll('.hero h1, .hero-description, .hero-actions, .capability-tile, .hero-bottom, .section-heading h2, .featured-project, .project-card, .repo-row, .process-card, .tool-card, .contact-intro h2, .contact-form, .footer-inner')]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
      });

    const clear = ({ x, y }) => !important.some((element) => {
      const rect = element.getBoundingClientRect();
      const occupiedLeft = x - tooltipGap;
      return occupiedLeft < rect.right + 8 && x + size > rect.left - 8 && y < rect.bottom + 8 && y + size > rect.top - 8;
    });
    const position = candidates.find(clear);
    floatingWhatsApp.classList.toggle('is-obscured', !position);
    if (position) {
      floatingWhatsApp.style.left = `${position.x}px`;
      floatingWhatsApp.style.top = `${position.y}px`;
      floatingWhatsApp.style.right = 'auto';
      floatingWhatsApp.style.bottom = 'auto';
    }
  };
  const scheduleWhatsAppPlacement = () => {
    if (placementQueued) return;
    placementQueued = true;
    window.requestAnimationFrame(placeFloatingWhatsApp);
  };
  window.addEventListener('scroll', scheduleWhatsAppPlacement, { passive: true });
  window.addEventListener('resize', scheduleWhatsAppPlacement);
  scheduleWhatsAppPlacement();

  const whatsappTooltip = floatingWhatsApp.querySelector('.wa-tooltip');
  const defaultWhatsAppTooltip = whatsappTooltip.textContent;
  window.setTimeout(() => {
    whatsappTooltip.textContent = 'Chat with me';
    floatingWhatsApp.setAttribute('aria-label', 'Chat with me on WhatsApp');
    floatingWhatsApp.classList.add('is-announced');
    scheduleWhatsAppPlacement();
    window.setTimeout(() => {
      floatingWhatsApp.classList.remove('is-announced');
      floatingWhatsApp.setAttribute('aria-label', 'Chat on WhatsApp');
      whatsappTooltip.textContent = defaultWhatsAppTooltip;
    }, 7000);
  }, 10000);

  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
    navLinks.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(willOpen));
    menuButton.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
    menuButton.innerHTML = `<i class="bi ${willOpen ? 'bi-x-lg' : 'bi-list'}" aria-hidden="true"></i>`;
    navLinks.classList.toggle('is-open', willOpen);
    document.body.classList.toggle('menu-open', willOpen);
  });
  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 850 && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
  });

  const progress = document.querySelector('.progress');
  const backToTop = document.querySelector('.back-to-top');
  let scrollQueued = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.setProperty('--scroll', `${percent}%`);
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScroll);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  updateScroll();

  const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const previewDialog = document.querySelector('#preview-dialog');
  const previewBody = document.querySelector('#preview-dialog-body');
  const previewTitle = document.querySelector('#preview-dialog-title');
  const closePreview = () => {
    if (previewDialog.open) previewDialog.close();
    previewBody.replaceChildren();
  };
  document.querySelectorAll('.preview-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const project = trigger.closest('[data-project]');
      previewTitle.textContent = project.dataset.project;
      previewBody.replaceChildren();
      const video = trigger.querySelector('video');
      const image = trigger.querySelector('img');
      const media = video ? document.createElement('video') : image.cloneNode();
      if (video) {
        media.src = video.currentSrc || video.querySelector('source')?.src || video.src;
        media.controls = true;
        media.playsInline = true;
        media.preload = 'metadata';
      } else {
        media.alt = image.alt;
        media.loading = 'eager';
      }
      previewBody.append(media);
      previewDialog.showModal();
    });
  });
  document.querySelector('.preview-dialog-close').addEventListener('click', closePreview);
  previewDialog.addEventListener('click', (event) => {
    if (event.target === previewDialog) closePreview();
  });
  previewDialog.addEventListener('close', () => previewBody.replaceChildren());

  document.querySelectorAll('.repo-row').forEach((row) => {
    const summary = row.querySelector('summary');
    summary.setAttribute('aria-expanded', String(row.open));
    summary.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      row.open = !row.open;
    });
    row.addEventListener('toggle', () => {
      summary.setAttribute('aria-expanded', String(row.open));
      if (!row.open) return;
      document.querySelectorAll('.repo-row[open]').forEach((other) => {
        if (other !== row) other.open = false;
      });
    });
  });

  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');
  const submitButton = contactForm.querySelector('[type="submit"]');
  const clearFieldError = (control) => {
    const wrapper = control.closest('.field');
    wrapper.classList.remove('has-error');
    control.removeAttribute('aria-invalid');
    wrapper.querySelector('.field-error').textContent = '';
  };
  contactForm.querySelectorAll('input, select, textarea').forEach((control) => {
    control.addEventListener('input', () => clearFieldError(control));
    control.addEventListener('change', () => clearFieldError(control));
  });
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';
    const controls = [...contactForm.querySelectorAll('input, select, textarea')];
    const invalid = controls.filter((control) => !control.checkValidity());
    controls.forEach((control) => {
      if (!control.checkValidity()) {
        const message = control.validity.valueMissing ? 'Please complete this field.'
          : control.validity.typeMismatch ? 'Enter a valid email address.'
          : 'Please check this value.';
        const wrapper = control.closest('.field');
        wrapper.classList.add('has-error');
        control.setAttribute('aria-invalid', 'true');
        wrapper.querySelector('.field-error').textContent = message;
      } else clearFieldError(control);
    });
    if (invalid.length) {
      invalid[0].focus();
      formStatus.classList.add('is-error');
      formStatus.textContent = 'Check the highlighted fields to continue.';
      return;
    }

    const details = new FormData(contactForm);
    const body = [
      `Name: ${details.get('name')}`,
      `Email: ${details.get('email')}`,
      `Project type: ${details.get('project-type')}`,
      '',
      'Project details:',
      details.get('project-description')
    ].join('\n');
    const subject = `Project enquiry from ${details.get('name')}`;
    const mailto = `mailto:samuel.mwas97@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="bi bi-arrow-repeat" aria-hidden="true"></i> Preparing email draft';
    formStatus.textContent = 'Opening an email draft…';
    window.location.href = mailto;
    window.setTimeout(() => {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Prepare email <i class="bi bi-arrow-up-right" aria-hidden="true"></i>';
      formStatus.className = 'form-status is-ready';
      formStatus.textContent = 'Your email app should open with a draft. If it did not, email samuel.mwas97@gmail.com directly.';
    }, 1400);
  });
})();
