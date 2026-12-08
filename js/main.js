// Pulsante WhatsApp fisso e barra «Prenota / Chiama» del telefono (iniettati su tutte le pagine)
(function () {
  if (document.querySelector('.wa-float')) return;
  const en = document.documentElement.lang === 'en';
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.href = 'https://wa.me/393513746102?text=' +
    encodeURIComponent(en ? 'Hello, I would like to book an ultrasound scan.' : 'Salve, vorrei prenotare un’ecografia.');
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', en ? 'Message us on WhatsApp' : 'Scrivere allo studio su WhatsApp');
  a.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.039zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>' +
    '<span class="wa-label">WhatsApp</span>';
  // Dentro <main>, così ogni contenuto sta in un landmark (regola axe "region")
  (document.querySelector('main') || document.body).appendChild(a);

  // Barra fissa sul telefono (iniettata su tutte le pagine): prenotare e chiamare restano
  // sempre a portata di dito, senza dover scorrere fino in fondo. Su schermi larghi è
  // nascosta dal CSS (c'è già «Prenota» nel menu in alto). Sul telefono prende il posto
  // del pulsante WhatsApp tondo, che entra nella barra.
  const PRENOTA = 'https://referteco-production.up.railway.app/prenota';
  // Nelle pagine esame porta al modulo con l'esame già scelto: stesso link del pulsante sotto
  // il titolo. Solo quello: nell'elenco esami ci sono tanti link diversi, lì resta generico.
  const conEsame = document.querySelector('.hero-prenota a[href^="' + PRENOTA + '?esame="]');
  const bar = document.createElement('nav');
  bar.className = 'azioni-rapide';
  bar.setAttribute('aria-label', en ? 'Book or call' : 'Prenotare o chiamare');

  const prenota = document.createElement('a');
  prenota.className = 'azioni-prenota';
  prenota.href = conEsame ? conEsame.getAttribute('href') : PRENOTA + (en ? '?lang=en' : '');
  prenota.rel = 'noopener';
  prenota.innerHTML = '<span class="ico ico-calendar" aria-hidden="true"></span>' + (en ? 'Book online' : 'Prenota online');

  const chiama = document.createElement('a');
  chiama.className = 'azioni-chiama';
  chiama.href = 'tel:+393513746102';
  chiama.setAttribute('aria-label', en ? 'Call +39 351 374 6102' : 'Chiama il +39 351 374 6102');
  chiama.innerHTML = '<span class="ico ico-phone" aria-hidden="true"></span>' + (en ? 'Call' : 'Chiama');

  const wa = document.createElement('a');
  wa.className = 'azioni-wa';
  wa.href = a.href;
  wa.target = '_blank';
  wa.rel = 'noopener';
  wa.setAttribute('aria-label', a.getAttribute('aria-label'));
  wa.innerHTML = a.querySelector('svg').outerHTML;

  bar.append(prenota, chiama, wa);
  document.body.appendChild(bar);
  document.body.classList.add('con-azioni-rapide');
})();

(function () {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  const body = document.body;
  const isEnglish = document.documentElement.lang === 'en';

  if (!toggle || !mobileNav) return;

  function setMenuOpen(open) {
    mobileNav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open
      ? (isEnglish ? 'Close menu' : 'Chiudi menu')
      : (isEnglish ? 'Open menu' : 'Apri menu'));
    body.classList.toggle('menu-open', open);
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(!mobileNav.classList.contains('open'));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 768px)').matches) setMenuOpen(false);
  });
})();
