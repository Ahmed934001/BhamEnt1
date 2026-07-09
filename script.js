/* ============================================================
 * BHAM ENTERPRISES – Main Site Script
 * Converted from React to vanilla JavaScript
 * Ultra-Modern Animated Business Portfolio Website
 * ============================================================ */

/* ============================================================
   TOAST DATA (Indian, Pakistani, Arabic names + flags)
   ============================================================ */
const TOAST_DATA = [
  { name: 'Priya Sharma', flag: '🇮🇳', country: 'India', product: 'Fleece Sweatshirts (500 pcs)' },
  { name: 'Muhammad Tariq', flag: '🇵🇰', country: 'Pakistan', product: 'Single Jersey Fabric (2000 kg)' },
  { name: 'Fatima Al-Hassan', flag: '🇸🇦', country: 'Saudi Arabia', product: 'Cotton Blend Fabric (1500 m)' },
  { name: 'Rajesh Kumar', flag: '🇮🇳', country: 'India', product: 'Interlock Fabric (800 kg)' },
  { name: 'Ahmed Al-Rashid', flag: '🇦🇪', country: 'UAE', product: 'French Terry Garments (300 pcs)' },
  { name: 'Sana Malik', flag: '🇵🇰', country: 'Pakistan', product: 'Pique Polo Shirts (1000 pcs)' },
  { name: 'Ayesha Nawaz', flag: '🇵🇰', country: 'Pakistan', product: 'Thermal Fabric (600 m)' },
  { name: 'Omar Al-Farsi', flag: '🇶🇦', country: 'Qatar', product: 'Cable Knit Sweaters (250 pcs)' },
  { name: 'Deepika Patel', flag: '🇮🇳', country: 'India', product: '100% Cotton Garments (400 pcs)' },
  { name: 'Khalid Al-Mansoori', flag: '🇦🇪', country: 'UAE', product: 'Sweat Fabric Bulk Order (3000 kg)' },
  { name: 'Usman Ghani', flag: '🇵🇰', country: 'Pakistan', product: 'Nantucket Jersey (700 m)' },
  { name: 'Nour Al-Sayed', flag: '🇪🇬', country: 'Egypt', product: 'Polyester Blend Fabric (1200 kg)' },
];

/* ============================================================
   CHATBOT DATA
   ============================================================ */
const chatResponses = {
  'What fabrics do you offer?': {
    text: '🧵 We offer a comprehensive range: Single Jersey, Interlock, Nantucket, French Terry, Fleece, Sweat Fabric, Pique, Thermal & Cable Net — in 100% Cotton, Cotton/Polyester, Cotton/Viscose, and 100% Polyester blends.',
    nextSuggestions: ['Minimum order quantity?', 'Get a quote', 'What about customization?', 'Production capacity?'],
  },
  'Minimum order quantity?': {
    text: '📦 Our MOQ depends on the product type. Generally, we work with volume orders starting from 500 pieces per style. Contact us for specific MOQs based on your requirements!',
    nextSuggestions: ['Get a quote', 'Export countries?', 'What fabrics do you offer?', 'Delivery timeline?'],
  },
  'Export countries?': {
    text: '🌍 We export to the USA, UK, European Union, Middle East, Canada, and other global markets. We are 100% export-oriented and comply with international quality standards.',
    nextSuggestions: ['Get a quote', 'Certifications?', 'Production capacity?', 'Sustainability practices?'],
  },
  'Get a quote': {
    text: '💼 Great! To get a personalized quote, please share: fabric type, quantity, colors, and delivery timeline. You can also email us at qasim@bhamenterprises.com or call +92-311-1123193.',
    nextSuggestions: ['Production capacity?', 'What fabrics do you offer?', 'Sustainability practices?', 'End chat'],
  },
  'Production capacity?': {
    text: '🏭 Our facility boasts: ✅ Cutting: 5,000 pcs/day | ✅ Sewing: 4 lines × 15 machines | ✅ Finishing: 6,000 pcs/day | ✅ Annual Export: $1.4M USD. We deliver on time, every time!',
    nextSuggestions: ['Get a quote', 'What fabrics do you offer?', 'Delivery timeline?', 'End chat'],
  },
  'Sustainability practices?': {
    text: '🌿 Sustainability is our priority! We use energy-efficient machinery, active textile waste recycling, eco-friendly material collaboration, fair wages & safe workplace standards for all our workforce.',
    nextSuggestions: ['Get a quote', 'Certifications?', 'Export countries?', 'End chat'],
  },
  'What about customization?': {
    text: '✂️ Absolutely! We specialize in private label manufacturing, OEM production, and custom fabric development. Share your tech pack and we will bring your vision to life!',
    nextSuggestions: ['Get a quote', 'Minimum order quantity?', 'Production capacity?', 'End chat'],
  },
  'Delivery timeline?': {
    text: '⏱️ Standard production lead time is 30–45 days from sample approval, depending on order volume. Rush orders can be accommodated. Contact us to discuss your timeline!',
    nextSuggestions: ['Get a quote', 'Minimum order quantity?', 'End chat'],
  },
  'Certifications?': {
    text: '🏆 We maintain strict compliance with international quality, social, and environmental standards. Our factory undergoes regular audits to ensure compliance with global buyer requirements.',
    nextSuggestions: ['Get a quote', 'Sustainability practices?', 'End chat'],
  },
  'End chat': {
    text: 'END_CHAT',
    nextSuggestions: [],
  },
};

/* ============================================================
   SCRIPT LOADER (kept for parity; libraries are already
   loaded via <script> tags in index.html before this file runs)
   ============================================================ */
function loadScript(src) {
  return new Promise(resolve => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = () => resolve();
    document.body.appendChild(s);
  });
}

/* ============================================================
   MAIN INIT
   ============================================================ */
function init() {
  /* 1 -- Footer year */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = '© ' + new Date().getFullYear();

  /* 2 -- Remove preloader */
  setTimeout(() => {
    const pl = document.getElementById('preloader');
    if (pl) pl.classList.add('hidden');
  }, 2200);

  /* 3 -- Confetti on load */
  setTimeout(() => {
    if (window.confetti) {
      window.confetti({ particleCount: 180, spread: 100, origin: { y: 0.3 }, colors: ['#6c63ff','#fd79a8','#fdcb6e','#00cec9','#a29bfe'] });
      setTimeout(() => window.confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0 } }), 300);
      setTimeout(() => window.confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 } }), 500);
    }
  }, 2400);

  /* 4 -- AOS */
  if (window.AOS) window.AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });

  /* 5 -- GSAP + ScrollTrigger */
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    /* Hero entrance */
    window.gsap.fromTo('.hero-badge', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 2.3 });
    window.gsap.fromTo('.hero-title', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, delay: 2.5 });
    window.gsap.fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 2.7 });
    window.gsap.fromTo('.hero-buttons', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 2.9 });
    window.gsap.fromTo('.hero-stats', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, delay: 3.1 });
    window.gsap.fromTo('.hero-img-wrap', { opacity: 0, scale: 0.9, x: 60 }, { opacity: 1, scale: 1, x: 0, duration: 1.2, delay: 2.4, ease: 'power3.out' });

    /* Skill bars */
    window.ScrollTrigger.batch('.skill-fill', {
      onEnter: (els) => {
        els.forEach(el => {
          const pct = el.getAttribute('data-pct') || '80';
          window.gsap.to(el, { width: `${pct}%`, duration: 1.5, ease: 'power2.out' });
        });
      },
    });

    /* Stat counters */
    document.querySelectorAll('.count-up').forEach(el => {
      const target = parseInt(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current.toLocaleString() + suffix;
            if (current >= target) clearInterval(timer);
          }, 30);
        },
        once: true,
      });
    });

    /* Navbar parallax */
    window.gsap.to('#hero', {
      backgroundPositionY: '30%',
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  /* 6 -- Swiper - Testimonials */
  if (window.Swiper) {
    new window.Swiper('.testimonial-swiper', {
      slidesPerView: 1, spaceBetween: 30, loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
    });
  }

  /* 7 -- Fancybox gallery */
  if (window.$) {
    window.$('[data-fancybox="gallery"]').fancybox({
      buttons: ['zoom', 'share', 'fullScreen', 'download', 'thumbs', 'close'],
      loop: true, protect: false,
      transitionEffect: 'zoom',
      animationEffect: 'zoom',
    });
  }

  /* 8 -- Navbar scroll behaviour */
  const nav = document.getElementById('mainNav');
  const handleScroll = () => {
    if (window.scrollY > 40) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');

    /* Back-to-top */
    const btt = document.getElementById('back-to-top');
    if (btt) {
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    }

    /* Active nav link */
    const sections = ['hero','about','products','gallery','why-us','sustainability','contact'];
    sections.forEach(id => {
      const sec = document.getElementById(id);
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (sec && link) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom > 80) link.classList.add('active');
        else link.classList.remove('active');
      }
    });
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* 9 -- Smooth scroll for nav links */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = anchor.getAttribute('href');
      const el = document.querySelector(target || '');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });

      /* Close mobile navbar */
      const navCollapse = document.querySelector('.navbar-collapse');
      if (navCollapse?.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        toggler?.click();
      }
    });
  });

  /* 10 -- Countdown Timer */
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 15);
  endDate.setHours(23, 59, 59);

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = endDate.getTime() - now;
    if (distance < 0) return;
    const days = Math.floor(distance / (1000*60*60*24));
    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((distance % (1000*60)) / 1000);

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };
    setEl('cd-days', days);
    setEl('cd-hours', hours);
    setEl('cd-mins', minutes);
    setEl('cd-secs', seconds);
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* 11 -- Toast Notifications (random, repeating) */
  let toastIndex = 0;
  const showToast = () => {
    const d = TOAST_DATA[toastIndex % TOAST_DATA.length];
    toastIndex++;

    if (!window.Toastify) return;

    const toastEl = document.createElement('div');
    toastEl.className = 'custom-toast';
    toastEl.innerHTML = `
      <div class="toast-purchased-dot"></div>
      <div class="toast-flag">${d.flag}</div>
      <div class="toast-content">
        <div class="toast-name">${d.name} <span style="color:#636e72;font-size:0.7rem;">${d.country}</span></div>
        <div class="toast-product">Just ordered: <strong>${d.product}</strong></div>
      </div>
      <button class="toast-close-btn" onclick="this.closest('.toastify')?.remove()">✕</button>
    `;

    window.Toastify({
      node: toastEl,
      duration: 5000,
      close: false,
      gravity: 'bottom',
      position: 'center',
      stopOnFocus: true,
      style: { background: 'transparent', boxShadow: 'none', padding: 0 },
    }).showToast();

    const delay = 6000 + Math.random() * 7000;
    setTimeout(showToast, delay);
  };
  setTimeout(showToast, 3500);

  /* 12 -- Gallery Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter') || 'all';
      galleryItems.forEach((item) => {
        const cat = item.getAttribute('data-category') || '';
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          if (window.gsap) window.gsap.fromTo(item, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 });
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* 13 -- Contact form */
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.btn-submit');
    const origText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check me-2"></i>Message Sent!';
      btn.style.background = 'linear-gradient(135deg,#00b894,#00cec9)';
      setTimeout(() => {
        btn.innerHTML = origText; btn.disabled = false;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    }, 2000);
  });

  /* 14 -- Chatbot */
  initChatbot();

  /* 15 -- Particles in hero */
  initParticles();

  /* Back-to-top click */
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 60 + 10;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      opacity:${Math.random()*0.15+0.03};
    `;
    container.appendChild(p);
  }
}

function initChatbot() {
  const toggle = document.getElementById('chatbotToggle');
  const window_ = document.getElementById('chatbotWindow');
  const closeBtn = document.getElementById('chatClose');
  const messages = document.getElementById('chatMessages');
  const suggestions = document.getElementById('chatSuggestions');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');
  const notify = document.getElementById('chatNotify');
  const chatIcon = document.getElementById('chatIcon');
  const inputWrap = document.getElementById('chatInputWrap');
  const chatEnded = document.getElementById('chatEnded');

  if (!toggle || !window_) return;

  let isOpen = false;
  let isEnded = false;

  const openChat = () => {
    window_.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    if (chatIcon) { chatIcon.className = 'fas fa-times'; }
    if (notify) notify.style.display = 'none';
    isOpen = true;
  };

  const closeChat = () => {
    window_.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    if (chatIcon) chatIcon.className = 'fas fa-comment-dots';
    isOpen = false;
  };

  toggle.addEventListener('click', () => { isOpen ? closeChat() : openChat(); });
  closeBtn?.addEventListener('click', closeChat);

  const addMessage = (text, type) => {
    if (!messages) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${type}`;
    div.innerHTML = type === 'bot'
      ? `<div class="msg-avatar">🤖</div><div class="msg-bubble">${text}</div>`
      : `<div class="msg-bubble">${text}</div>`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const handleSuggestion = (sug) => {
    if (isEnded) return;
    addMessage(sug, 'user');

    const response = chatResponses[sug];
    if (!response) return;

    setTimeout(() => {
      if (response.text === 'END_CHAT') {
        addMessage('Thank you for chatting with us! We hope we could answer your questions. 😊', 'bot');
        setTimeout(() => {
          if (suggestions) suggestions.style.display = 'none';
          if (inputWrap) inputWrap.style.display = 'none';
          if (chatEnded) chatEnded.classList.add('show');
          isEnded = true;
        }, 500);
      } else {
        addMessage(response.text, 'bot');

        /* Update suggestions based on conversation context */
        if (suggestions) {
          suggestions.innerHTML = '';
          response.nextSuggestions.forEach(ns => {
            const btn = document.createElement('button');
            btn.className = 'chat-sug-btn';
            btn.textContent = ns;
            btn.addEventListener('click', () => handleSuggestion(ns));
            suggestions.appendChild(btn);
          });
        }
      }
    }, 800);
  };

  /* Bind suggestion button events */
  const bindSuggestions = () => {
    suggestions?.querySelectorAll('.chat-sug-btn').forEach(btn => {
      btn.addEventListener('click', () => handleSuggestion(btn.textContent || ''));
    });
  };
  bindSuggestions();

  /* Send typed message */
  const sendMessage = () => {
    const text = input?.value.trim();
    if (!text || isEnded) return;
    addMessage(text, 'user');
    input.value = '';

    const lowerText = text.toLowerCase();
    let matched = '';
    for (const key of Object.keys(chatResponses)) {
      if (lowerText.includes(key.toLowerCase().split(' ')[0])) { matched = key; break; }
    }

    setTimeout(() => {
      if (matched && chatResponses[matched]) {
        handleSuggestion(matched);
      } else {
        addMessage("Thanks for your message! For detailed information, please <strong>call us at +92-311-1123193</strong> or email <strong>qasim@bhamenterprises.com</strong>. We'll be happy to assist! 😊", 'bot');
      }
    }, 800);
  };

  sendBtn?.addEventListener('click', sendMessage);
  input?.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

  /* Auto-open chatbot after 8 seconds with a nudge message */
  setTimeout(() => {
    if (!isOpen) {
      openChat();
      setTimeout(() => {
        addMessage("🎯 <strong>Special Offer!</strong> New buyers get <strong>FREE tech-pack consultation</strong> + priority production scheduling. Request a quote today! 📦", 'bot');
      }, 500);
    }
  }, 8000);
}

/* ============================================================
   BOOTSTRAP THE APP ONCE DOM + LIBRARIES ARE READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', init);
