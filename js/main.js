// ===== Dust Busst — shared JS =====

const WA_NUMBER = '917411212510';

function buildWhatsAppUrl({ packageName, message, name, phone, area, date, note } = {}) {
  let text = message || 'Hi Dust Busst, I would like to enquire about a cleaning.';
  if (packageName) {
    text = `Hi Dust Busst, I would like to book: ${packageName}.`;
  }
  if (name) text += `\nName: ${name}`;
  if (phone) text += `\nPhone: ${phone}`;
  if (area) text += `\nArea: ${area}`;
  if (date) text += `\nPreferred date: ${date}`;
  if (note) text += `\nNote: ${note}`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('nav-toggle');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => menu.classList.remove('open'))
    );
  }

  const navbar = document.querySelector('.navbar');
  if (navbar && navbar.classList.contains('navbar-transparent')) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('font-bold');
    }
  });

  document.querySelectorAll('.faq-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item');
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  if (!document.querySelector('.wa-float')) {
    const a = document.createElement('a');
    a.className = 'wa-float';
    a.href = buildWhatsAppUrl({ message: 'Hi Dust Busst, I would like to book a cleaning.' });
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Chat on WhatsApp');
    a.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    document.body.appendChild(a);
  }

  document.querySelectorAll('[data-wa-package]').forEach(el => {
    el.href = buildWhatsAppUrl({ packageName: el.getAttribute('data-wa-package') });
  });

  const form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const area = form.area.value.trim();
      const service = form.service.value;
      const date = form.date.value;
      const note = form.message.value.trim();
      if (!name || !phone) return;
      const url = buildWhatsAppUrl({
        packageName: service || undefined,
        name, phone, area, date,
        note,
      });
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  document.querySelectorAll('.video-tile').forEach(tile => {
    const video = tile.querySelector('video');
    const play = tile.querySelector('.video-play');
    if (!video || !play) return;
    play.addEventListener('click', () => {
      document.querySelectorAll('.video-tile video').forEach(v => {
        if (v !== video) { v.pause(); const p = v.parentElement.querySelector('.video-play'); if (p) p.hidden = false; }
      });
      video.play();
      play.hidden = true;
    });
    video.addEventListener('pause', () => { play.hidden = false; });
    video.addEventListener('ended', () => { play.hidden = false; });
  });

  initMotion();
});

function initMotion() {
  const reduce = prefersReducedMotion();
  const desktop = window.matchMedia('(min-width: 768px)').matches;

  const faders = document.querySelectorAll('.reveal');
  if (reduce) {
    faders.forEach(el => el.classList.add('visible'));
  } else if (faders.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.14 });
    faders.forEach(el => io.observe(el));
  }

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  if (reduce) {
    document.querySelectorAll('.manifesto-word').forEach(w => { w.style.opacity = '1'; });
    return;
  }

  const heroInner = document.querySelector('.hero-content');
  if (heroInner && desktop) {
    gsap.to(heroInner, {
      y: 40,
      opacity: 0.35,
      scale: 0.96,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }

  const manifesto = document.querySelector('.manifesto');
  if (manifesto) {
    const words = manifesto.querySelectorAll('.manifesto-word');
    if (desktop) {
      gsap.to(words, {
        opacity: 1,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: manifesto,
          start: 'top 80%',
          end: 'center 45%',
          scrub: 0.4,
        },
      });
    } else {
      words.forEach(w => { w.style.opacity = '1'; });
    }
  }

  const track = document.querySelector('.services-track');
  if (track) {
    track.setAttribute('tabindex', '0');
  }

  document.querySelectorAll('.line-mask span').forEach((span, i) => {
    gsap.fromTo(span,
      { y: '105%' },
      {
        y: '0%',
        duration: 1,
        ease: 'power3.out',
        delay: i * 0.12,
        scrollTrigger: {
          trigger: span.closest('.closing-cta') || span,
          start: 'top 80%',
          once: true,
        },
      }
    );
  });
}
