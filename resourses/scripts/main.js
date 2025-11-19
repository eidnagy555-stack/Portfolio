// EOSEM Single-Language Scripts
// Shows one language at a time (AR or EN), persists preference, flips page dir and nav labels.

(function () {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('toggleLang');

  // Detect stored preference or default to Arabic
  let currentLang = localStorage.getItem('eosem-lang') || 'ar';

  const langBlocks = {
    ar: document.querySelectorAll('.lang.lang-ar'),
    en: document.querySelectorAll('.lang.lang-en')
  };

  function updateFooterYear() {
    const y = new Date().getFullYear();
    const ya = document.getElementById('year-ar');
    const ye = document.getElementById('year-en');
    if (ya) ya.textContent = y;
    if (ye) ye.textContent = y;
  }

  function setNavContactLabel(lang) {
    const contactBtn = document.querySelector('.nav-contact');
    if (!contactBtn) return;
    contactBtn.textContent = lang === 'ar' ? 'تواصل' : 'Contact';
    contactBtn.setAttribute('href', lang === 'ar' ? '#contact-ar' : '#contact-en');
  }

  function showLanguage(lang) {
    // Update html attributes for direction and language
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);

    // Toggle visibility of language blocks
    langBlocks.ar.forEach(el => el.hidden = (lang !== 'ar'));
    langBlocks.en.forEach(el => el.hidden = (lang !== 'en'));

    // Update logo visibility handled by CSS via :root[dir]
    // Update nav labels
    setNavContactLabel(lang);

    // Update toggle aria-pressed (true when EN is active)
    toggleBtn.setAttribute('aria-pressed', (lang === 'en').toString());

    // Persist preference
    localStorage.setItem('eosem-lang', lang);
  }

  // Toggle handler
  toggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    showLanguage(currentLang);
  });

  // Initialize
  updateFooterYear();
  showLanguage(currentLang);

  // Skip link focus helper
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', () => {
      const targetId = currentLang === 'ar' ? 'about-ar' : 'about-en';
      const target = document.getElementById(targetId);
      if (target) target.focus({ preventScroll: false });
    });
  }

  // Demo contact form handler
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert(currentLang === 'ar' ? 'تم تسجيل رسالتك (عرض تجريبي).' : 'Your message has been noted (demo).');
      form.reset();
    });
  });
})();