(() => {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.menu');
  const ind = document.querySelector('.menu__ind');
  const callbar = document.querySelector('.callbar');

  // Linia pod navbarem po przewinięciu (wysokość stała)
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 8);
    if (callbar) callbar.classList.toggle('show', y > 420);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobilne
  if (burger) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { burger.click(); burger.focus(); }
    });
  }
  menu && menu.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i));

  // Wskaźnik aktywnej podstrony, który przesuwa się za kursorem
  if (ind && menu) {
    const current = menu.querySelector('a[aria-current="page"]');
    const place = el => {
      if (!el || getComputedStyle(ind).display === 'none') { ind.classList.remove('on'); return; }
      const m = menu.getBoundingClientRect(), r = el.getBoundingClientRect();
      ind.style.width = (r.width - 24) + 'px';
      ind.style.transform = `translateX(${r.left - m.left + 12}px)`;
      ind.classList.add('on');
    };
    place(current);
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('mouseenter', () => place(a));
      a.addEventListener('focus', () => place(a));
    });
    menu.addEventListener('mouseleave', () => place(current));
    window.addEventListener('resize', () => place(current));
    document.fonts && document.fonts.ready.then(() => place(current));
  }

  // Kafle: wypełnienie łukiem od miejsca wejścia kursora
  document.querySelectorAll('.tile').forEach(t => {
    t.addEventListener('pointerenter', e => {
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      t.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  // Kopiowanie numerów
  document.querySelectorAll('[data-copy]').forEach(b => {
    b.addEventListener('click', async () => {
      const label = b.querySelector('span');
      const old = label.textContent;
      try { await navigator.clipboard.writeText(b.dataset.copy); label.textContent = 'Skopiowano'; }
      catch { label.textContent = b.dataset.copy; }
      setTimeout(() => (label.textContent = old), 1800);
    });
  });

  // Formularz kontaktowy -> e-mail (bez serwera)
  const form = document.querySelector('form[data-mailto]');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = `${d.get('temat')} - zapytanie ze strony`;
      const body = `${d.get('wiadomosc') || ''}\n\n${d.get('imie') || ''}\nKontakt: ${d.get('kontakt') || ''}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  // Film: rusza bez dźwięku, gdy jest widoczny; dźwięk na żądanie
  const film = document.querySelector('.film__v');
  if (film) {
    const btn = document.querySelector('.film__sound');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in window) {
      let userTook = false;
      film.controls = false; film.muted = true;
      btn.hidden = false;
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && e.intersectionRatio >= .5) { if (!userTook) film.play().catch(() => {}); }
        else film.pause();
      }, { threshold: [0, .5] }).observe(film);
      btn.addEventListener('click', () => {
        userTook = true;
        film.muted = false; film.currentTime = 0; film.controls = true;
        btn.hidden = true;
        film.play().catch(() => {});
      });
      film.addEventListener('ended', () => { if (!userTook) { film.currentTime = 0; film.play().catch(() => {}); } });
    }
  }
})();
