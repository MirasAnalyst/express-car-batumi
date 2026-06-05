/* ============================================================
   Express Car Batumi — Interactions & Animations
   ============================================================ */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#preloader')?.classList.add('is-done'), 600);
  });

  /* ---------- Year ---------- */
  $('#year').textContent = '2026';

  /* ---------- Fleet data ---------- */
  const CARS = [
    { name: 'Toyota Yaris', cat: { en: 'Economy hatchback', ru: 'Эконом хэтчбек' }, type: 'economy', price: 25, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Petrol', ru: 'Бензин' }, tag: { en: 'Best value', ru: 'Выгодно' }, rating: 5, img: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80' },
    { name: 'Hyundai Elantra', cat: { en: 'Comfort sedan', ru: 'Комфорт седан' }, type: 'economy', price: 40, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Petrol', ru: 'Бензин' }, tag: { en: 'Popular', ru: 'Популярно' }, rating: 5, img: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=80' },
    { name: 'Toyota RAV4', cat: { en: 'Crossover SUV', ru: 'Кроссовер' }, type: 'suv', price: 60, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Hybrid', ru: 'Гибрид' }, tag: { en: 'For mountains', ru: 'Для гор' }, rating: 5, img: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=900&q=80' },
    { name: 'Mercedes E-Class', cat: { en: 'Premium sedan', ru: 'Премиум седан' }, type: 'premium', price: 110, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Petrol', ru: 'Бензин' }, tag: { en: 'Luxury', ru: 'Люкс' }, rating: 5, img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=80' },
    { name: 'Kia Sportage', cat: { en: 'Crossover SUV', ru: 'Кроссовер' }, type: 'suv', price: 55, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Diesel', ru: 'Дизель' }, tag: { en: 'Family', ru: 'Семейный' }, rating: 5, img: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=80' },
    { name: 'BMW X5', cat: { en: 'Premium SUV', ru: 'Премиум внедорожник' }, type: 'premium', price: 140, seats: 5, trans: { en: 'Automatic', ru: 'Автомат' }, fuel: { en: 'Petrol', ru: 'Бензин' }, tag: { en: 'Top pick', ru: 'Топ выбор' }, rating: 5, img: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=80' },
  ];

  const T = {
    perDay:  { en: '/ day', ru: '/ день' },
    book:    { en: 'Book', ru: 'Бронь' },
    details: { en: 'Details', ru: 'Детали' },
    seats:   { en: 'seats', ru: 'мест' },
  };

  let lang = localStorage.getItem('ecb-lang') || 'en';

  function renderFleet() {
    const grid = $('#fleetGrid');
    grid.innerHTML = CARS.map((c, i) => `
      <article class="car-card reveal" data-type="${c.type}" data-reveal-delay="${(i % 3) * 80}">
        <div class="car-card__media">
          <img class="car-card__img" src="${c.img}" alt="${c.name}" loading="lazy"
               onerror="this.style.display='none'" />
          <span class="car-card__tag" data-en="${c.tag.en}" data-ru="${c.tag.ru}">${c.tag[lang]}</span>
          <span class="car-card__fav">🤍</span>
        </div>
        <div class="car-card__body">
          <div class="car-card__row">
            <div>
              <div class="car-card__name">${c.name}</div>
              <div class="car-card__cat" data-en="${c.cat.en}" data-ru="${c.cat.ru}">${c.cat[lang]}</div>
            </div>
            <div class="car-card__price">
              <b>$${c.price}</b><span data-en="${T.perDay.en}" data-ru="${T.perDay.ru}">${T.perDay[lang]}</span>
            </div>
          </div>
          <div class="car-card__specs">
            <span>👤 ${c.seats} <i data-en="${T.seats.en}" data-ru="${T.seats.ru}" style="font-style:normal">${T.seats[lang]}</i></span>
            <span>⚙️ <span data-en="${c.trans.en}" data-ru="${c.trans.ru}">${c.trans[lang]}</span></span>
            <span>⛽ <span data-en="${c.fuel.en}" data-ru="${c.fuel.ru}">${c.fuel[lang]}</span></span>
            <span class="stars">${'★'.repeat(c.rating)}</span>
          </div>
          <div class="car-card__cta">
            <a href="#contact" class="btn btn--primary" data-car="${c.name}" data-magnetic data-en="${T.book.en}" data-ru="${T.book.ru}">${T.book[lang]}</a>
            <a href="https://wa.me/995500000000?text=${encodeURIComponent('Hi! I want to book the ' + c.name)}" target="_blank" rel="noopener" class="btn btn--ghost" data-en="${T.details.en}" data-ru="${T.details.ru}">${T.details[lang]}</a>
          </div>
        </div>
      </article>`).join('');
    bindCarCtas();
    observeReveals();
    bindMagnetic();
  }

  /* ---------- Reviews data ---------- */
  const REVIEWS = [
    { text: { en: 'Picked us up at the airport at 2am with a spotless RAV4. Smooth ride through the mountains to Mestia. Absolutely flawless service!', ru: 'Встретили нас в аэропорту в 2 ночи на идеально чистом RAV4. Отличная поездка в горы. Сервис безупречный!' }, name: 'Daniel R.', from: { en: 'Germany', ru: 'Германия' } },
    { text: { en: 'Best price in Batumi and zero hidden fees. The car was newer than expected and the WhatsApp support replied in seconds.', ru: 'Лучшая цена в Батуми и никаких скрытых платежей. Авто новее, чем ожидали, поддержка отвечала за секунды.' }, name: 'Anna K.', from: { en: 'Poland', ru: 'Польша' } },
    { text: { en: 'Rented an SUV for a week on the coast. Easy booking, full insurance, friendly guys who know every road. Will rent again!', ru: 'Брали внедорожник на неделю. Простое бронирование, полная страховка, ребята знают каждую дорогу. Вернёмся снова!' }, name: 'Murad A.', from: { en: 'UAE', ru: 'ОАЭ' } },
  ];

  function renderReviews() {
    $('#reviews-track').innerHTML = REVIEWS.map((r, i) => `
      <article class="review reveal" data-reveal-delay="${i * 100}">
        <div class="review__stars">★★★★★</div>
        <p class="review__text" data-en="${r.text.en.replace(/"/g, '&quot;')}" data-ru="${r.text.ru.replace(/"/g, '&quot;')}">${r.text[lang]}</p>
        <div class="review__author">
          <div class="review__avatar">${r.name.charAt(0)}</div>
          <div>
            <div class="review__name">${r.name}</div>
            <div class="review__from" data-en="${r.from.en}" data-ru="${r.from.ru}">${r.from[lang]}</div>
          </div>
        </div>
      </article>`).join('');
    observeReveals();
  }

  /* ---------- i18n ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-en]').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val != null) el.textContent = val;
    });
    $$('.lang-toggle__btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    localStorage.setItem('ecb-lang', lang);
  }
  $('#langToggle').addEventListener('click', e => {
    const btn = e.target.closest('.lang-toggle__btn');
    if (!btn || btn.dataset.lang === lang) return;
    lang = btn.dataset.lang;
    applyLang();
  });

  /* ---------- Fleet filters ---------- */
  $('#fleetFilters').addEventListener('click', e => {
    const btn = e.target.closest('.filter');
    if (!btn) return;
    $$('.filter').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    $$('.car-card').forEach(card => {
      const show = f === 'all' || card.dataset.type === f;
      card.classList.toggle('is-hidden', !show);
    });
  });

  /* ---------- Car CTA -> prefill contact form ---------- */
  function bindCarCtas() {
    $$('[data-car]').forEach(a => a.addEventListener('click', () => {
      const sel = $('#contactForm select[name=car]');
      if (sel) [...sel.options].forEach(o => { if (o.text.includes(a.dataset.car.split(' ')[0])) {} });
      toast(lang === 'ru' ? 'Заполните форму ниже — мы ответим!' : 'Fill the form below — we\'ll reply fast!');
    }));
  }

  /* ---------- Nav scroll state + burger ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('#navBurger'), navLinks = $('#navLinks');
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    navLinks.classList.remove('is-open');
  }));

  /* ---------- Scroll reveal ---------- */
  let revealObserver;
  function observeReveals() {
    if (reduceMotion) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
    revealObserver ||= new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const d = +(en.target.dataset.revealDelay || 0);
          setTimeout(() => en.target.classList.add('is-in'), d);
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    $$('.reveal:not(.is-in)').forEach(el => revealObserver.observe(el));
  }

  /* ---------- Animated counters ---------- */
  const counters = $$('.stat__num');
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count;
      if (reduceMotion) { el.textContent = format(target); obs.unobserve(el); return; }
      let start = null; const dur = 1600;
      const tick = t => {
        start ||= t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(Math.floor(eased * target));
        if (p < 1) requestAnimationFrame(tick); else el.textContent = format(target);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => countObserver.observe(c));
  const format = n => n >= 1000 ? (n / 1000).toFixed(n % 1000 ? 1 : 0) + 'k' : '' + n;

  /* ---------- Hero parallax + 3D tilt ---------- */
  if (!reduceMotion) {
    const blobs = $$('.blob');
    addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      blobs.forEach((b, i) => { const f = (i + 1) * 14; b.style.transform = `translate(${x * f}px, ${y * f}px)`; });
    }, { passive: true });

    $$('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(800px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function bindMagnetic() {
    if (reduceMotion || matchMedia('(pointer: coarse)').matches) return;
    $$('[data-magnetic]').forEach(el => {
      if (el._mag) return; el._mag = true;
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Custom cursor ---------- */
  const cursor = $('#cursor'), dot = $('#cursorDot');
  if (!matchMedia('(pointer: coarse)').matches && !reduceMotion) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%,-50%)`;
    }, { passive: true });
    const loop = () => {
      cx += (tx - cx) * .18; cy += (ty - cy) * .18;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener('mouseover', e => {
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, [data-magnetic], input, select, textarea'));
    });
  }

  /* ---------- Forms ---------- */
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('is-show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-show'), 3200);
  }

  $('#quickBooking').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    toast(lang === 'ru' ? 'Отлично! Заполните заявку ниже 👇' : 'Great! Complete your request below 👇');
  });

  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const msg = lang === 'ru'
      ? `Здравствуйте! Хочу забронировать ${f.car.value}. Имя: ${f.name.value}, тел: ${f.phone.value}, с ${f.from.value} по ${f.to.value}. ${f.message.value}`
      : `Hello! I'd like to book a ${f.car.value}. Name: ${f.name.value}, phone: ${f.phone.value}, from ${f.from.value} to ${f.to.value}. ${f.message.value}`;
    window.open('https://wa.me/995500000000?text=' + encodeURIComponent(msg), '_blank');
    toast(lang === 'ru' ? 'Открываем WhatsApp… ✅' : 'Opening WhatsApp… ✅');
    f.reset();
  });

  /* ---------- Min dates ---------- */
  const today = new Date().toISOString().split('T')[0];
  $$('input[type=date]').forEach(i => i.min = today);

  /* ---------- Init ---------- */
  renderFleet();
  renderReviews();
  applyLang();
  observeReveals();
  bindMagnetic();
})();
