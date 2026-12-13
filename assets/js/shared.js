/**
 * Shared UI & Form Validation Helpers
 * Used by both index.html (app.js) and inner pages (inner.js).
 */
(function () {
  'use strict';

  const DRAWER_BREAKPOINT = 1023;
  const PHONE_ALLOWED_RE = /^[\d+\s().-]+$/;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function normalizePhoneDigits(value) {
    return String(value || '').replace(/\D/g, '');
  }

  function validateField(el) {
    if (!el) return true;
    const name = el.name;
    const raw = String(el.value || '');
    const trimmed = raw.trim();
    let msg = '';

    if (name === 'name') {
      if (trimmed.length < 2) {
        msg = 'Please enter at least 2 characters for your full name.';
      }
    } else if (name === 'phone') {
      const digits = normalizePhoneDigits(raw);
      if (!trimmed || !PHONE_ALLOWED_RE.test(trimmed) || digits.length < 7 || digits.length > 15) {
        msg = 'Please enter a valid phone number containing 7 to 15 digits.';
      }
    } else if (name === 'email') {
      if (!trimmed || !EMAIL_RE.test(trimmed)) {
        msg = 'Please enter a valid email address.';
      }
    }

    el.setCustomValidity(msg);
    return el.checkValidity();
  }

  function bindEnquiryForm(form, options) {
    if (!form) return;
    const statusEl = (options && options.statusEl) || form.querySelector('.form-note');
    const getRecipient = (options && options.getRecipient) || (() => 'info@rajendrasinghpardeshi.com');
    const buildDraft = options && options.buildDraft;
    const defaultStatus = statusEl ? statusEl.textContent : '';

    const fields = [...form.querySelectorAll('input[name], textarea[name]')];
    fields.forEach(field => {
      validateField(field);
      field.addEventListener('input', () => {
        const ok = validateField(field);
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (statusEl && statusEl.classList.contains('is-error')) {
          statusEl.classList.remove('is-error');
          statusEl.textContent = defaultStatus;
        }
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let firstInvalid = null;
      fields.forEach(field => {
        const ok = validateField(field);
        field.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !firstInvalid) firstInvalid = field;
      });

      if (!form.checkValidity() || firstInvalid) {
        if (statusEl) {
          statusEl.classList.add('is-error');
          statusEl.textContent = firstInvalid?.validationMessage || 'Please correct the highlighted form fields.';
        }
        form.reportValidity();
        firstInvalid?.focus();
        return;
      }

      if (statusEl) statusEl.classList.remove('is-error');

      const fd = new FormData(form);
      const draft = buildDraft ? buildDraft(fd) : {
        subject: `Consultation Enquiry – ${String(fd.get('name') || '').trim()}`,
        body: [...fd.entries()].map(([k, v]) => `${k}: ${String(v).trim()}`).join('\n')
      };

      const to = getRecipient();
      if (statusEl) {
        statusEl.textContent = (options && options.successText) ||
          'Your email application should now open with a prefilled draft. Please send it to complete your enquiry.';
      }

      window.location.href =
        `mailto:${to}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
    });
  }

  function initDrawer(options) {
    const toggle   = options?.toggle;
    const nav      = options?.nav;
    const closeBtn = options?.closeBtn;
    if (!toggle || !nav) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);

    function getBackgroundElements() {
      return [
        document.querySelector('.utility'),
        document.querySelector('main'),
        document.querySelector('footer'),
        document.querySelector('.whatsapp-float'),
        document.querySelector('.to-top'),
        document.querySelector('.site-header .brand'),
        toggle
      ].filter(Boolean);
    }

    function setBackgroundInert(isInert) {
      getBackgroundElements().forEach(el => {
        if (isInert) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });
    }

    const drawerMedia = window.matchMedia ? window.matchMedia('(max-width: 1023.98px)') : null;
    const isDrawerViewport = () => (drawerMedia ? drawerMedia.matches : window.innerWidth <= DRAWER_BREAKPOINT);

    function syncNavInert() {
      if (isDrawerViewport() && !nav.classList.contains('open')) {
        nav.setAttribute('inert', '');
      } else {
        nav.removeAttribute('inert');
      }
    }

    function getVisibleFocusables() {
      return [...nav.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')].filter(el => {
        if (el.disabled || el.hasAttribute('hidden')) return false;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        const submenu = el.closest('.submenu');
        if (submenu && !submenu.closest('.nav-dropdown')?.classList.contains('open')) return false;
        return el.getClientRects().length > 0;
      });
    }

    function open() {
      nav.classList.add('open');
      nav.removeAttribute('inert');
      backdrop.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      setBackgroundInert(true);
      const focusTarget = closeBtn || getVisibleFocusables()[0];
      if (focusTarget) {
        focusTarget.focus({ preventScroll: true });
      }
    }

    function close(restoreFocus) {
      if (!nav.classList.contains('open')) return;
      nav.classList.remove('open');
      backdrop.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      setBackgroundInert(false);
      syncNavInert();
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', () =>
      nav.classList.contains('open') ? close(false) : open()
    );

    if (closeBtn) {
      closeBtn.addEventListener('click', () => close(true));
    }

    backdrop.addEventListener('click', () => close(true));

    nav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => close(false))
    );

    document.addEventListener('keydown', e => {
      if (!nav.classList.contains('open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getVisibleFocusables();
        if (!focusables.length) return;
        const first = focusables[0];
        const last  = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !nav.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !nav.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    });

    document.addEventListener('click', e => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        close(false);
      }
    });

    const handleViewportChange = () => {
      if (!isDrawerViewport() && nav.classList.contains('open')) {
        close(false);
      } else {
        syncNavInert();
      }
    };
    window.addEventListener('resize', handleViewportChange, { passive: true });
    drawerMedia?.addEventListener?.('change', handleViewportChange);

    syncNavInert();
  }

  function phoneHref(phone) {
    const raw = String(phone || '').trim();
    if (!raw) return 'tel:+91XXXXXXXXXX';
    return `tel:${raw.replace(/[^\d+Xx]/g, '')}`;
  }

  function emailHref(email) {
    const raw = String(email || '').trim();
    if (!raw || raw.includes('[PLACEHOLDER')) return 'mailto:placeholder@example.com';
    return `mailto:${raw}`;
  }

  window.SITE_UI = {
    DRAWER_BREAKPOINT,
    normalizePhoneDigits,
    validateField,
    bindEnquiryForm,
    initDrawer,
    phoneHref,
    emailHref
  };
})();
