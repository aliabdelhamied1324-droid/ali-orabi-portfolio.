window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('preloader').classList.add('hidden');
    }, 900);
  });
  
  let currentLang = 'en';
  
  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const html = document.documentElement;
    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.getElementById('langLabel').textContent = currentLang === 'en' ? 'AR' : 'EN';
    document.querySelectorAll('a[href="#certificates"]').forEach(el => { el.textContent = currentLang === 'ar' ? 'شهاداتي' : 'Certificates'; });
    document.querySelectorAll('[data-en]').forEach(el => {
      el.innerHTML = el.getAttribute(`data-${currentLang}`);
    });
  }
  
  const sections = document.querySelectorAll('section, .hero');
  const navLinks = document.querySelectorAll('nav a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = window.scrollY;
      if (top >= sec.offsetTop - 180) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) {
        a.classList.add('active');
      }
    });
  });
  
  function sendToWhatsApp(e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const phone = document.getElementById('clientPhone').value;
    const brand = document.getElementById('brandName').value;
    const service = document.getElementById('serviceType').value;
    const details = document.getElementById('projectDetails').value;
  
    const text = `مرحباً علي، لدي استفسار بخصوص مشروع جديد:%0A` +
                 `• الاسم: ${name}%0A` +
                 `• رقم التواصل: ${phone}%0A` +
                 `• اسم المشروع/البراند: ${brand || 'غير محدد'}%0A` +
                 `• الخدمة المطلوبة: ${service}%0A` +
                 `• التفاصيل: ${details}`;
  
    window.open(`https://wa.me/201144318214?text=${text}`, '_blank');
  }