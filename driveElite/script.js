// =============================================
// DriveElite — Car Rental Website
// script.js
// =============================================

// ---- Utility ----
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ---- Navbar Scroll Effect ----
const navbar = $('#navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ---- Mobile Menu ----
const hamburger = $('#hamburger');
const mobileMenu = $('#mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});
$$('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ---- Particles ----
function createParticles() {
  const container = $('#particles');
  const colors = ['#e63946', '#f4a261', '#6366f1', '#06b6d4'];
  for (let i = 0; i < 35; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const size = Math.random() * 4 + 1;
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      filter: blur(${Math.random() * 2}px);
    `;
    container.appendChild(el);
  }
}
createParticles();

// ---- Set default dates in booking form ----
(function initDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  const fmt = d => d.toISOString().split('T')[0];
  const pd = $('#pickup-date');
  const rd = $('#return-date');
  if (pd) pd.value = fmt(tomorrow);
  if (rd) rd.value = fmt(nextWeek);
  if (pd) pd.min = fmt(today);
  if (rd) rd.min = fmt(tomorrow);

  pd && pd.addEventListener('change', () => {
    const min = new Date(pd.value);
    min.setDate(min.getDate() + 1);
    rd.min = fmt(min);
    if (new Date(rd.value) <= new Date(pd.value)) {
      rd.value = fmt(min);
    }
  });
})();

// ---- Booking Tabs ----
$$('.booking-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.booking-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ---- Booking Form ----
$('#bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = $('#searchBtn');
  btn.innerHTML = '<span>Searching...</span><span class="btn-arrow">⏳</span>';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Search Available Cars</span><span class="btn-arrow">→</span>';
    btn.disabled = false;
    document.querySelector('#fleet').scrollIntoView({ behavior: 'smooth' });
    showToast('✅ 12 cars available! Scroll down to see results.');
  }, 1500);
});

// ---- Fleet Filters ----
const filterBtns = $$('.filter-btn');
const carCards = $$('.car-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    carCards.forEach((card, i) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
      if (show) {
        card.style.animationDelay = `${i * 0.06}s`;
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'cardFadeIn 0.5s ease forwards';
      }
    });
  });
});

// ---- Car Data for Modal ----
const carData = {
  sports: {
    name: 'Ferrari F8 Spider',
    type: 'Sports Car',
    img: 'images/hero_car.png',
    price: '$299',
    rating: '4.9',
    specs: [
      { icon: '🛞', label: 'Drive', value: 'AWD' },
      { icon: '⚡', label: 'Power', value: '710 HP' },
      { icon: '💨', label: '0-60', value: '2.9 sec' },
      { icon: '👥', label: 'Seats', value: '2' },
      { icon: '⛽', label: 'Fuel', value: 'Premium' },
      { icon: '📦', label: 'Luggage', value: '1 bag' },
    ],
    desc: 'The Ferrari F8 Spider is a masterpiece of Italian engineering. Experience raw power, iconic styling, and open-air thrills on every drive.',
  },
  suv: {
    name: 'Range Rover Sport',
    type: 'Luxury SUV',
    img: 'images/suv_car.png',
    price: '$189',
    rating: '4.8',
    specs: [
      { icon: '🛞', label: 'Drive', value: '4WD' },
      { icon: '⚡', label: 'Power', value: '395 HP' },
      { icon: '💨', label: '0-60', value: '5.1 sec' },
      { icon: '👥', label: 'Seats', value: '7' },
      { icon: '⛽', label: 'Fuel', value: 'Diesel' },
      { icon: '📦', label: 'Luggage', value: '4 bags' },
    ],
    desc: 'The Range Rover Sport combines breathtaking performance with unrivaled luxury and off-road capability.',
  },
  sedan: {
    name: 'BMW M5 Competition',
    type: 'Executive Sedan',
    img: 'images/sedan_car.png',
    price: '$149',
    rating: '4.9',
    specs: [
      { icon: '🛞', label: 'Drive', value: 'AWD' },
      { icon: '⚡', label: 'Power', value: '617 HP' },
      { icon: '💨', label: '0-60', value: '3.1 sec' },
      { icon: '👥', label: 'Seats', value: '5' },
      { icon: '⛽', label: 'Fuel', value: 'Premium' },
      { icon: '📦', label: 'Luggage', value: '2 bags' },
    ],
    desc: 'The BMW M5 Competition is the ultimate executive sports sedan — track precision with everyday comfort.',
  },
  convertible: {
    name: 'Porsche 911 Cabriolet',
    type: 'Convertible',
    img: 'images/convertible_car.png',
    price: '$219',
    rating: '4.9',
    specs: [
      { icon: '🛞', label: 'Drive', value: 'RWD' },
      { icon: '⚡', label: 'Power', value: '450 HP' },
      { icon: '💨', label: '0-60', value: '3.7 sec' },
      { icon: '👥', label: 'Seats', value: '4' },
      { icon: '⛽', label: 'Fuel', value: 'Premium' },
      { icon: '📦', label: 'Luggage', value: '2 bags' },
    ],
    desc: 'Feel the wind in your hair in the iconic Porsche 911 Cabriolet. Roof down, pure driving joy.',
  },
  van: {
    name: 'Mercedes V-Class',
    type: 'Premium Van',
    img: 'images/van_car.png',
    price: '$129',
    rating: '4.7',
    specs: [
      { icon: '🛞', label: 'Drive', value: 'FWD' },
      { icon: '⚡', label: 'Power', value: '238 HP' },
      { icon: '💨', label: '0-60', value: '7.2 sec' },
      { icon: '👥', label: 'Seats', value: '8' },
      { icon: '⛽', label: 'Fuel', value: 'Diesel' },
      { icon: '📦', label: 'Luggage', value: '6 bags' },
    ],
    desc: 'The Mercedes V-Class is the premium choice for families and groups — spacious, refined, and effortlessly elegant.',
  },
  electric: {
    name: 'Tesla Model X Plaid',
    type: 'Electric SUV',
    img: 'images/suv_car.png',
    price: '$179',
    rating: '5.0',
    specs: [
      { icon: '🛞', label: 'Drive', value: 'AWD' },
      { icon: '⚡', label: 'Power', value: '1020 HP' },
      { icon: '💨', label: '0-60', value: '2.5 sec' },
      { icon: '👥', label: 'Seats', value: '7' },
      { icon: '🔋', label: 'Range', value: '340 mi' },
      { icon: '📦', label: 'Luggage', value: '4 bags' },
    ],
    desc: 'The Tesla Model X Plaid redefines what an SUV can be — zero emissions, insane acceleration, and a sci-fi interior.',
  },
};

// ---- Modal ----
const modalOverlay = $('#modalOverlay');
const modalContent = $('#modalContent');

function openModal(type) {
  const car = carData[type];
  if (!car) return;

  modalContent.innerHTML = `
    <img src="${car.img}" alt="${car.name}" class="modal-car-img" />
    <h2 class="modal-car-name" id="modalTitle">${car.name}</h2>
    <p class="modal-car-type">${car.type} · ⭐ ${car.rating} Rating</p>
    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px; line-height: 1.7;">${car.desc}</p>
    <div class="modal-specs-grid">
      ${car.specs.map(s => `
        <div class="modal-spec">
          <span class="modal-spec-icon">${s.icon}</span>
          <div>
            <div style="font-size: 0.75rem; color: var(--text-dim); text-transform: uppercase;">${s.label}</div>
            <div style="font-weight: 600; color: var(--text);">${s.value}</div>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="modal-extras">
      <h4>Optional Add-ons</h4>
      <div class="extras-grid">
        <label class="extra-item"><input type="checkbox" id="extra-gps" /> 🗺️ GPS Navigation (+$10/day)</label>
        <label class="extra-item"><input type="checkbox" id="extra-child" /> 🧒 Child Seat (+$8/day)</label>
        <label class="extra-item"><input type="checkbox" id="extra-driver" /> 👨‍✈️ Chauffeur (+$80/day)</label>
        <label class="extra-item"><input type="checkbox" id="extra-insurance" /> 🛡️ Premium Insurance (+$25/day)</label>
      </div>
    </div>
    <div class="modal-price-row">
      <div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 4px;">Starting from</div>
        <span class="modal-price-large">${car.price}</span>
        <span class="modal-price-unit">/day</span>
      </div>
      <button class="btn-primary btn-large" onclick="confirmBooking('${car.name}')" id="modalBookBtn">
        Confirm Booking →
      </button>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function confirmBooking(name) {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  showToast(`🎉 Booking for ${name} confirmed! Check your email.`);
}

$('#modalClose').addEventListener('click', () => {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Expose openModal globally
window.openModal = openModal;
window.confirmBooking = confirmBooking;

// ---- Testimonials Carousel ----
(function initCarousel() {
  const track = $('#testimonialsTrack');
  const cards = $$('.testimonial-card');
  const dotsContainer = $('#carouselDots');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');

  let current = 0;
  const visibleCount = () => window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
  const maxIndex = () => Math.max(0, cards.length - visibleCount());

  // Create dots
  function renderDots() {
    const count = maxIndex() + 1;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      dot.className = 'carousel-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIndex()));
    const cardWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${current * cardWidth}px)`;
    $$('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  renderDots();
  window.addEventListener('resize', () => { renderDots(); goTo(0); });

  // Auto-advance
  setInterval(() => goTo(current < maxIndex() ? current + 1 : 0), 5000);
})();

// ---- Toast ----
function showToast(msg) {
  const toast = $('#toast');
  $('#toastText').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ---- CTA Form ----
$('#ctaSignupBtn').addEventListener('click', () => {
  const email = $('#cta-email').value.trim();
  if (!email || !email.includes('@')) {
    showToast('⚠️ Please enter a valid email address.');
    return;
  }
  $('#cta-email').value = '';
  showToast('🎉 Welcome! Your $50 coupon has been sent to ' + email);
});

// ---- Contact Form ----
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = $('#contactSubmitBtn');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    e.target.reset();
    showToast('✅ Message sent! We\'ll reply within 1 hour.');
  }, 1500);
});

// ---- Intersection Observer (AOS) ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('aos-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

$$('[data-aos]').forEach(el => observer.observe(el));

// ---- Smooth anchor scroll ----
$$('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = $(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Add subtle parallax to hero ----
window.addEventListener('scroll', () => {
  const heroImg = $('.hero-car-image');
  if (heroImg) {
    const scrollY = window.scrollY;
    heroImg.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
}, { passive: true });

console.log('%c🚗 DriveElite — Premium Car Rentals', 'color: #e63946; font-size: 18px; font-weight: bold;');
console.log('%cBuilt with ❤️ by DriveElite Dev Team', 'color: #f4a261; font-size: 12px;');
