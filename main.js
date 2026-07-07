// ===== Jejak Nusantara — main.js =====

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Tahun otomatis di footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(isHidden));
      if (iconOpen && iconClose) {
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 8) header.classList.add('shadow-lg');
      else header.classList.remove('shadow-lg');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  /* ---------- Testimonial carousel (index) ---------- */
  const track = document.getElementById('testi-track');
  if (track) {
    const slides = track.children.length;
    let idx = 0;
    const dotsWrap = document.getElementById('testi-dots');
    const dots = [];
    if (dotsWrap) {
      for (let i = 0; i < slides; i++) {
        const dot = document.createElement('button');
        dot.className = 'w-2.5 h-2.5 rounded-full bg-white/30 hover:bg-white/70 transition-colors';
        dot.setAttribute('aria-label', `Ke testimoni ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }
    function render() {
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('bg-white', i === idx));
    }
    function goTo(i) { idx = (i + slides) % slides; render(); }
    document.getElementById('testi-prev')?.addEventListener('click', () => goTo(idx - 1));
    document.getElementById('testi-next')?.addEventListener('click', () => goTo(idx + 1));
    render();
    let auto = setInterval(() => goTo(idx + 1), 6000);
    track.closest('[data-carousel]')?.addEventListener('mouseenter', () => clearInterval(auto));
  }

  /* ---------- Filter destinasi (destinasi.html) ---------- */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-region]');
  if (filterBtns.length && cards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-[#0B3D3A]', 'text-white');
          b.classList.add('bg-white', 'text-[#17221F]');
        });
        btn.classList.add('bg-[#0B3D3A]', 'text-white');
        btn.classList.remove('bg-white', 'text-[#17221F]');

        const filter = btn.getAttribute('data-filter');
        cards.forEach(card => {
          const region = card.getAttribute('data-region');
          const show = filter === 'semua' || filter === region;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Form kontak (kontak.html) ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    const successBox = document.getElementById('form-success');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const errorEl = document.querySelector(`[data-error-for="${field.id}"]`);
        if (!field.value.trim()) {
          valid = false;
          field.classList.add('border-[#E1512F]');
          if (errorEl) errorEl.classList.remove('hidden');
        } else {
          field.classList.remove('border-[#E1512F]');
          if (errorEl) errorEl.classList.add('hidden');
        }
      });
      const emailField = document.getElementById('email');
      if (emailField && emailField.value.trim()) {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim());
        const errorEl = document.querySelector('[data-error-for="email"]');
        if (!emailOk) {
          valid = false;
          emailField.classList.add('border-[#E1512F]');
          if (errorEl) { errorEl.textContent = 'Format email belum valid.'; errorEl.classList.remove('hidden'); }
        }
      }
      if (!valid) return;

      form.classList.add('hidden');
      if (successBox) successBox.classList.remove('hidden');
    });
  }

  /* ---------- FAQ accordion (kontak.html) ---------- */
  document.querySelectorAll('[data-faq-trigger]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector('[data-faq-icon]');
      const isOpen = panel.style.maxHeight && panel.style.maxHeight !== '0px';
      document.querySelectorAll('[data-faq-panel]').forEach(p => p.style.maxHeight = '0px');
      document.querySelectorAll('[data-faq-icon]').forEach(i => i.style.transform = 'rotate(0deg)');
      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        if (icon) icon.style.transform = 'rotate(45deg)';
      }
    });
  });

});
