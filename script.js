/* ════════════════════════════════════════════════════════════════
   GIDEX REDCORP S.A.S. — script.js
   Interactividad completa del sitio institucional
═════════════════════════════════════════════════════════════════ */

// ═════════════════════════════════════════════════════════════
// 1. CONFIGURACIÓN — EDITAR AQUÍ ANTES DE PUBLICAR
// ═════════════════════════════════════════════════════════════
const CONFIG = {
  // WhatsApp: número con código de país sin "+" ni espacios
  // Ej: 593 + 978961466 = "593978961466"
  WHATSAPP_NUMBER: "593978961466",
  WHATSAPP_MESSAGE: "Hola, estoy interesado en los servicios de GIDEX. ¿Pueden ayudarme?",

  EMAIL:     "daniel@gidex.company",
  PHONE:     "",          // ← PENDIENTE — agregar cuando esté disponible
  INSTAGRAM: "https://instagram.com/be.gidex",
  FACEBOOK:  "https://facebook.com/GIDEX",
  TIKTOK:    "https://tiktok.com/@gidex",
  LINKEDIN:  "",          // ← PENDIENTE
  GOOGLE_MAPS_URL: "",    // ← PENDIENTE

  // Formspree — crear cuenta gratis en https://formspree.io/
  // y reemplazar el ID que aparece en la URL del form (formato xxxxxxxx)
  FORMSPREE_ID: "XXXXXXXX",
};

// ═════════════════════════════════════════════════════════════
// 2. INICIALIZACIÓN
// ═════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initRevealOnScroll();
  initCounters();
  initWhatsAppLinks();
  initFormspree();
  initBackToTop();
  initFooterYear();
  initActiveNavLink();
  initSocialVisibility();
});

// ═════════════════════════════════════════════════════════════
// 3. NAVBAR — cambia de estilo al hacer scroll
// ═════════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const toggleScrolledState = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  toggleScrolledState();
  window.addEventListener('scroll', toggleScrolledState, { passive: true });
}

// ═════════════════════════════════════════════════════════════
// 4. MENÚ MOBILE — hamburguesa
// ═════════════════════════════════════════════════════════════
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const links  = document.querySelectorAll('.nav-link');
  if (!toggle) return;

  const closeMenu = () => {
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Cerrar al hacer click en un link
  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Cerrar al hacer click fuera (en el overlay)
  document.addEventListener('click', (e) => {
    if (document.body.classList.contains('nav-open') &&
        !e.target.closest('.nav-links') &&
        !e.target.closest('#nav-toggle')) {
      closeMenu();
    }
  });

  // Cerrar con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// ═════════════════════════════════════════════════════════════
// 5. SCROLL SUAVE para todos los anchor links
// ═════════════════════════════════════════════════════════════
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || href === '#!') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
}

// ═════════════════════════════════════════════════════════════
// 6. REVEAL ON SCROLL — IntersectionObserver
// ═════════════════════════════════════════════════════════════
function initRevealOnScroll() {
  const elements = document.querySelectorAll('.reveal-element');
  if (!elements.length || !('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ═════════════════════════════════════════════════════════════
// 7. CONTADORES animados (números que suben de 0 al valor)
// ═════════════════════════════════════════════════════════════
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length || !('IntersectionObserver' in window)) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ═════════════════════════════════════════════════════════════
// 8. WHATSAPP — construir URLs dinámicas con CONFIG
// ═════════════════════════════════════════════════════════════
function initWhatsAppLinks() {
  const buildUrl = () => {
    if (!CONFIG.WHATSAPP_NUMBER || CONFIG.WHATSAPP_NUMBER.includes('X')) return '#';
    const msg = encodeURIComponent(CONFIG.WHATSAPP_MESSAGE);
    return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${msg}`;
  };

  const url = buildUrl();
  const isDisabled = url === '#';

  // FAB flotante
  const fab = document.getElementById('whatsapp-fab');
  if (fab) {
    if (isDisabled) {
      fab.classList.add('disabled');
      fab.href = '#';
      fab.removeAttribute('target');
      fab.querySelector('.whatsapp-fab__tooltip').textContent = 'WhatsApp próximamente';
      fab.addEventListener('click', e => e.preventDefault());
    } else {
      fab.href = url;
    }
  }

  // Botones en hero y contacto
  ['hero-whatsapp', 'contact-whatsapp'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    if (isDisabled) {
      btn.style.opacity = '0.5';
      btn.style.cursor = 'not-allowed';
      btn.addEventListener('click', e => {
        e.preventDefault();
        alert('WhatsApp próximamente. Mientras tanto, escríbenos a daniel@gidex.company');
      });
    } else {
      btn.href = url;
      btn.target = '_blank';
      btn.rel = 'noopener';
    }
  });
}

// ═════════════════════════════════════════════════════════════
// 9. FORMSPREE — formulario de contacto con validación
// ═════════════════════════════════════════════════════════════
function initFormspree() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // Actualizar action con el ID de Formspree
  if (CONFIG.FORMSPREE_ID && !CONFIG.FORMSPREE_ID.includes('X')) {
    form.action = `https://formspree.io/f/${CONFIG.FORMSPREE_ID}`;
  }

  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('form-submit');

  const showFeedback = (type, message) => {
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const setLoading = (loading) => {
    if (loading) {
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
    } else {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  };

  // Validación campo a campo
  const validateField = (field) => {
    const wrap = field.closest('.field');
    const errorSpan = wrap.querySelector('.field__error');
    let error = '';

    if (field.hasAttribute('required') && !field.value.trim()) {
      error = 'Este campo es requerido.';
    } else if (field.type === 'email' && field.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value)) error = 'Correo no válido.';
    } else if (field.name === 'whatsapp' && field.value) {
      const phoneRegex = /^[\d\s\+\-\(\)]{7,}$/;
      if (!phoneRegex.test(field.value)) error = 'Número no válido.';
    }

    if (error) {
      wrap.classList.add('has-error');
      if (errorSpan) errorSpan.textContent = error;
      return false;
    } else {
      wrap.classList.remove('has-error');
      if (errorSpan) errorSpan.textContent = '';
      return true;
    }
  };

  // Validar en blur
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      const wrap = field.closest('.field');
      if (wrap?.classList.contains('has-error')) validateField(field);
    });
  });

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    // Validar todos los campos requeridos
    const requiredFields = form.querySelectorAll('[required]');
    let allValid = true;
    requiredFields.forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      showFeedback('error', 'Por favor revisa los campos marcados.');
      return;
    }

    // Si Formspree no está configurado, abrir mailto como fallback
    if (!CONFIG.FORMSPREE_ID || CONFIG.FORMSPREE_ID.includes('X')) {
      const data = new FormData(form);
      const subject = encodeURIComponent('Nueva consulta — ' + (data.get('tipo_consulta') || 'General'));
      const body = encodeURIComponent(
        `Nombre: ${data.get('nombre')}\n` +
        `Empresa: ${data.get('empresa') || '-'}\n` +
        `WhatsApp: ${data.get('whatsapp')}\n` +
        `Email: ${data.get('email')}\n` +
        `Ciudad: ${data.get('ciudad') || '-'}\n` +
        `Tipo: ${data.get('tipo_consulta')}\n\n` +
        `Mensaje:\n${data.get('mensaje')}`
      );
      window.location.href = `mailto:${CONFIG.EMAIL}?subject=${subject}&body=${body}`;
      showFeedback('success', 'Se abrirá tu cliente de correo. Si no se abre, escribe directamente a ' + CONFIG.EMAIL);
      return;
    }

    // Envío real a Formspree
    setLoading(true);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        form.reset();
        showFeedback('success', '✓ Mensaje enviado correctamente. Te contactaremos pronto.');
      } else {
        const data = await response.json().catch(() => ({}));
        const msg = data.errors?.map(e => e.message).join(', ') || 'Hubo un error al enviar.';
        showFeedback('error', `${msg} Si persiste, escríbenos a ${CONFIG.EMAIL}`);
      }
    } catch (err) {
      showFeedback('error', `No se pudo enviar. Escríbenos directamente a ${CONFIG.EMAIL}`);
    } finally {
      setLoading(false);
    }
  });
}

// ═════════════════════════════════════════════════════════════
// 10. BACK TO TOP
// ═════════════════════════════════════════════════════════════
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 600) btn.classList.add('visible');
    else btn.classList.remove('visible');
  };

  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ═════════════════════════════════════════════════════════════
// 11. AÑO DINÁMICO EN FOOTER
// ═════════════════════════════════════════════════════════════
function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

// ═════════════════════════════════════════════════════════════
// 12. ACTIVE NAV LINK — resaltar link según sección visible
// ═════════════════════════════════════════════════════════════
function initActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-30% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ═════════════════════════════════════════════════════════════
// 13. REDES SOCIALES — mostrar/ocultar según CONFIG
// ═════════════════════════════════════════════════════════════
function initSocialVisibility() {
  const socialMap = {
    instagram: CONFIG.INSTAGRAM,
    facebook:  CONFIG.FACEBOOK,
    tiktok:    CONFIG.TIKTOK,
    linkedin:  CONFIG.LINKEDIN
  };

  document.querySelectorAll('[data-social]').forEach(el => {
    const key = el.dataset.social;
    const url = socialMap[key];
    if (!url || url.trim() === '') {
      // En contacto: deshabilitar con clase
      if (el.classList.contains('social-link')) {
        el.classList.add('social-link--disabled');
        el.removeAttribute('href');
      } else {
        // En footer: ocultar
        el.style.display = 'none';
      }
    } else {
      el.href = url;
    }
  });

  // Footer links de redes
  document.querySelectorAll('.footer__socials a').forEach(link => {
    const text = link.textContent.toLowerCase().trim();
    const url = socialMap[text];
    if (!url) link.style.display = 'none';
    else link.href = url;
  });
}
