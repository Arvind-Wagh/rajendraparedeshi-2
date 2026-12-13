/**
 * DR. RAJENDRASINGH PARDESHI — APPLICATION ENGINE
 * Domain  : rajendrasinghpardeshi.com
 */

(function () {
  'use strict';

  /* ── Helpers ────────────────────────────────────────────────── */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];

  /* ── Content population (from content.js) ───────────────────── */
  function populate() {
    if (!window.SITE_CONTENT) return;
    const C = window.SITE_CONTENT;

    /* Title / meta */
    if (C.site.title) document.title = C.site.title;

    /* data-doctor="xxx" */
    $$('[data-doctor]').forEach(el => {
      const key = el.dataset.doctor;
      const val = C.doctor[key];
      if (val) el.textContent = val;
    });

    /* data-contact="xxx" */
    $$('[data-contact]').forEach(el => {
      const key = el.dataset.contact;
      const val = C.contact[key];
      if (val) el.textContent = val;
    });

    /* data-contact-link="phone|email" */
    $$('[data-contact-link]').forEach(el => {
      const key = el.dataset.contactLink;
      const val = C.contact[key];
      if (val) {
        el.textContent = val;
        el.href = key === 'phone' ? (window.SITE_UI?.phoneHref(val) || `tel:${val}`) :
                  key === 'email' ? (window.SITE_UI?.emailHref(val) || `mailto:${val}`) : val;
      }
    });

    /* data-site="city|logo" */
    $$('[data-site]').forEach(el => {
      const key = el.dataset.site;
      const val = C.site[key];
      if (val) el.textContent = val;
    });

    /* data-content="section.key" */
    $$('[data-content]').forEach(el => {
      const [section, key] = el.dataset.content.split('.');
      const val = C[section]?.[key];
      if (val) el.textContent = val;
    });

    /* Hero slides */
    if (C.heroSlides?.length) {
      const slides = C.heroSlides;
      let current = 0;
      const badge   = $('#hero-badge');
      const heading = $('#hero-heading');
      const copy    = $('#hero-copy');
      const dots    = $$('.hero-dots button');

      function showSlide(i) {
        const s = slides[i];
        if (badge)   badge.textContent   = s.badge;
        if (heading) heading.textContent = s.heading;
        if (copy)    copy.textContent    = s.copy;
        dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
        current = i;
      }
      dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));
      showSlide(0);
      setInterval(() => showSlide((current + 1) % slides.length), 5000);
    }

    /* Stats */
    const statsGrid = $('#stats');
    if (statsGrid && C.stats?.length) {
      statsGrid.innerHTML = C.stats.map(s =>
        `<div class="stat">
          <div class="stat-icon">${s.icon}</div>
          <strong class="counter" data-target="${s.value}">${s.value}</strong>
          <span>${s.label}</span>
        </div>`
      ).join('');
    }

    /* Services */
    const svcGrid = $('#services-grid');
    if (svcGrid && C.services?.length) {
      svcGrid.innerHTML = C.services.map(s =>
        `<div class="service-card">
          <div class="service-image">${s.image || '[Image]'}</div>
          <div>
            <h3>${s.title}</h3>
            <p>${s.description}</p>
            <a href="${s.link}">Learn More →</a>
          </div>
        </div>`
      ).join('');
    }

    /* Testimonials */
    const carousel = $('#testimonials');
    if (carousel && C.testimonials?.length) {
      let ti = 0;
      function showTestimonial(i) {
        const t = C.testimonials[i];
        carousel.innerHTML =
          `<div class="testimonial">
            <blockquote>"${t.quote}"</blockquote>
            <cite>${t.name}${t.location ? ` · ${t.location}` : ''}</cite>
          </div>`;
        ti = i;
      }
      showTestimonial(0);
      $('[data-prev]')?.addEventListener('click', () =>
        showTestimonial((ti - 1 + C.testimonials.length) % C.testimonials.length)
      );
      $('[data-next]')?.addEventListener('click', () =>
        showTestimonial((ti + 1) % C.testimonials.length)
      );
    }

    /* Videos */
    const videoGrid = $('#videos');
    if (videoGrid && C.videos?.length) {
      videoGrid.innerHTML = C.videos.map(v =>
        `<div class="video">${v}</div>`
      ).join('');
    }

    /* Blog posts */
    const postsGrid = $('#posts');
    if (postsGrid && C.posts?.length) {
      postsGrid.innerHTML = C.posts.map(p =>
        `<div class="blog-card">
          <div class="blog-cover placeholder-media">${p.cover || '[Cover]'}</div>
          <div>
            <p class="blog-meta">${p.date} · ${p.author}</p>
            <h3>${p.title}</h3>
            <p>${p.excerpt}</p>
          </div>
        </div>`
      ).join('');
    }

    /* Tags */
    const tagsEl = $('#tags');
    if (tagsEl && C.tags?.length) {
      tagsEl.innerHTML = C.tags.map(t => `<span class="tag">${t}</span>`).join('');
    }

    /* Footer services */
    const footerSvc = $('#footer-services');
    if (footerSvc && C.services?.length) {
      footerSvc.innerHTML = C.services.map(s =>
        `<li><a href="${s.link}">${s.title}</a></li>`
      ).join('');
    }

    /* Authors */
    const authorsEl = $('#authors');
    if (authorsEl && C.book?.coauthors?.length) {
      authorsEl.innerHTML = C.book.coauthors.map(a =>
        `<div class="author"><div class="avatar">${a[0] || '?'}</div>${a}</div>`
      ).join('');
    }

    /* Candidate copy */
    const candCopy = $('#candidate-copy');
    if (candCopy && C.candidate?.paragraphs?.length) {
      candCopy.innerHTML = C.candidate.paragraphs.map(p => `<p>${p}</p>`).join('');
    }

    /* WhatsApp float href */
    const waBtn = $('.whatsapp-float');
    if (waBtn && C.contact.whatsapp) {
      const num = C.contact.whatsapp.replace(/\D/g, '');
      waBtn.href = `https://wa.me/${num}`;
    }

    /* Emergency buttons (header + mobile drawer) */
    if (C.contact.emergency) {
      $$('.emergency, .nav-emergency').forEach(btn => {
        btn.href = `tel:${C.contact.emergency}`;
      });
    }
  }

  /* ── Header scroll behaviour ────────────────────────────────── */
  function initHeader() {
    const header = $('.site-header');
    if (!header) return;
    const sync = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', sync, { passive: true });
    sync();
  }

  /* ── Mobile navigation ──────────────────────────────────────── */
  function initNav() {
    const toggle   = $('.menu-toggle');
    const nav      = $('.nav');
    const closeBtn = $('#navClose');
    if (!toggle || !nav) return;

    window.SITE_UI?.initDrawer({ toggle, nav, closeBtn });

    /* Dropdown toggle inside nav */
    nav.querySelectorAll('.nav-dropdown > button').forEach(btn => {
      btn.addEventListener('click', () => {
        const dd = btn.closest('.nav-dropdown');
        dd.classList.toggle('open');
        btn.setAttribute('aria-expanded', dd.classList.contains('open') ? 'true' : 'false');
      });
    });
  }

  /* ── Smooth scroll ──────────────────────────────────────────── */
  function initSmoothScroll() {
    const header = $('.site-header');
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = (header?.offsetHeight || 70) + 10;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      });
    });
  }

  /* ── Back to top ────────────────────────────────────────────── */
  function initToTop() {
    const btn = $('.to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 450), { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Counter animation ──────────────────────────────────────── */
  function initCounters() {
    const counters = $$('.counter, .stat strong');
    if (!counters.length) return;
    const ease = t => 1 - Math.pow(1 - t, 4);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || el.textContent, 10);
        if (isNaN(target)) return;
        const suffix = (el.dataset.target || el.textContent).replace(/[\d,]/g, '');
        const start = performance.now();
        const dur = 1600;
        const tick = now => {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.round(ease(p) * target).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        el.textContent = '0' + suffix;
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => obs.observe(el));
  }

  /* ── Scroll reveal ──────────────────────────────────────────── */
  function initReveal() {
    const els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
    els.forEach(el => obs.observe(el));
  }

  /* ── Video modal ────────────────────────────────────────────── */
  function initModal() {
    const modal = $('[data-modal]');
    if (!modal) return;
    document.querySelectorAll(`[data-modal]`).forEach(btn => {
      btn.addEventListener('click', () => {
        const m = document.getElementById(btn.dataset.modal);
        m?.showModal?.();
      });
    });
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => btn.closest('dialog')?.close?.());
    });
    document.querySelectorAll('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d) d.close?.(); });
    });
  }

  /* ── Contact form (mailto) ──────────────────────────────────── */
  function initForms() {
    const getEmailRecipient = () => {
      const email = window.SITE_CONTENT?.contact?.email || '';
      return !email || email.includes('[PLACEHOLDER') ? 'placeholder@example.com' : email;
    };

    /* Main enquiry form */
    const form   = $('#contactForm');
    const status = $('#form-status');
    window.SITE_UI?.bindEnquiryForm(form, {
      statusEl: status,
      getRecipient: getEmailRecipient,
      successText: 'Your email application should now open with a prefilled draft. Please send it to complete your enquiry.',
      buildDraft: fd => {
        const name    = String(fd.get('name') || '').trim();
        const phone   = String(fd.get('phone') || '').trim();
        const email   = String(fd.get('email') || '').trim();
        const message = String(fd.get('message') || '').trim();
        return {
          subject: `Consultation Enquiry – ${name}`,
          body: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`, '', message,
                 '', 'Sent via rajendrasinghpardeshi.com'].join('\n')
        };
      }
    });

    /* Eligibility form */
    const eligForm = $('#eligibilityForm');
    if (eligForm) {
      window.SITE_UI?.bindEnquiryForm(eligForm, {
        statusEl: eligForm.querySelector('.form-note'),
        getRecipient: getEmailRecipient,
        successText: 'Opening your email client with a prefilled draft. Please send it to complete your enquiry.',
        buildDraft: fd => {
          const name  = String(fd.get('name') || '').trim();
          const phone = String(fd.get('phone') || '').trim();
          const sex   = String(fd.get('sex') || '').trim();
          return {
            subject: 'Eligibility Enquiry',
            body: `Eligibility Check\nName: ${name}\nPhone: ${phone}${sex ? `\nSex: ${sex}` : ''}\n\nSent via rajendrasinghpardeshi.com`
          };
        }
      });
    }
  }

  /* ── Active nav link ────────────────────────────────────────── */
  function initActiveNav() {
    const sections = $$('section[id]');
    const links    = $$('.nav > a');
    if (!sections.length || !links.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { threshold: 0.3, rootMargin: '-70px 0px -40% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  /* ── Kick off ───────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    populate();
    initHeader();
    initNav();
    initSmoothScroll();
    initToTop();
    initCounters();
    initReveal();
    initModal();
    initForms();
    initActiveNav();
  });

})();
