document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  // 2. Portfolio Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 3. FAQ Accordion
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('i');
      content.classList.toggle('hidden');
      icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(45deg)';
    });
  });

  // 4. Contact Form -> Direct WhatsApp Inquiry
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const text = `New Inquiry - Rawnaq Solutions%0A` +
      `Name: ${data.get('name')}%0A` +
      `Company: ${data.get('company') || '-'}%0A` +
      `Email: ${data.get('email')}%0A` +
      `Phone: ${data.get('phone') || '-'}%0A` +
      `Service: ${data.get('service')}%0A` +
      `Budget: ${data.get('budget')}%0A` +
      `Message: ${data.get('message')}`;

    window.open(`https://wa.me/971503078062?text=${text}`, '_blank');
    formFeedback.textContent = 'Opening WhatsApp to send your inquiry directly to our team...';
    formFeedback.classList.remove('hidden');
    contactForm.reset();
  });

  // 5. Bilingual Support (EN / AR)
  const translations = {
    ar: {
      'nav.home': 'الرئيسية',
      'nav.about': 'من نحن',
      'nav.services': 'خدماتنا',
      'nav.portfolio': 'أعمالنا',
      'nav.insights': 'المقالات',
      'nav.contact': 'تواصل معنا',
      'nav.cta': 'ابدأ مشروعك',
      'hero.badge': 'أبوظبي، الإمارات • شريكك التقني الرقمي',
      'hero.title': 'نبني تجارب رقمية <span class="text-gradient">تقود نمو أعمالك.</span>',
      'hero.subtitle': 'من المواقع الاحترافية إلى تطبيقات الجوال المبتكرة، نحول أفكارك إلى حلول رقمية تدفع مشروعك للأمام.',
      'hero.ctaPrimary': 'ابدأ مشروعك الآن',
      'hero.ctaSecondary': 'استكشف خدماتنا',
      'about.title': 'رحلتك الرقمية تبدأ من هنا.',
      'about.subtitle': 'التقنية يجب أن تتجاوز المظهر الجذاب؛ يجب أن تحل المشكلات وتخلق الفرص وتساعد الأعمال على النمو.',
      'about.v1.title': 'الابتكار',
      'about.v1.desc': 'تقنيات حديثة وتفكير إبداعي لمعالجة تحديات الأعمال الحقيقية.',
      'about.v2.title': 'الجودة',
      'about.v2.desc': 'تجارب رقمية مطورة بعناية مع التركيز على الأداء والموثوقية.',
      'about.v3.title': 'الشراكة',
      'about.v3.desc': 'حلول مصممة حول أهداف عملك مع تواصل شفاف وواضح.',
      'services.badge': 'خدماتنا',
      'services.heading': 'حلول رقمية ذكية. صُممت لنجاحك.',
      'services.s1.title': 'تطوير المواقع الإلكترونية',
      'services.s1.tagline': 'مواقع تعمل بجد كما تعمل أنت.',
      'services.s1.desc': 'نصمم ونطور مواقع حديثة ومتجاوبة وعالية الأداء تعزز حضورك الرقمي وتدعم أهداف عملك.',
      'services.s1.cta': 'استكشف تطوير المواقع',
      'services.s2.title': 'تطوير تطبيقات الجوال',
      'services.s2.tagline': 'أفكارك بين أيدي عملائك.',
      'services.s2.desc': 'نحول الأفكار إلى تطبيقات جوال سلسة تقدم تجربة مستخدم مميزة ووظائف عملية.',
      'services.s2.cta': 'استكشف تطوير التطبيقات',
      'services.s3.title': 'تصميم UI/UX',
      'services.s3.tagline': 'تصميم يتواصل مع المستخدم ويصنع الفرق.',
      'services.s3.desc': 'نصمم واجهات تركز على المستخدم وتجمع بين الجمال البصري وسهولة التنقل.',
      'services.s3.cta': 'استكشف تصميم الواجهات',
      'services.s4.title': 'تطوير البرمجيات المخصصة',
      'services.s4.tagline': 'تقنية مصممة خصيصاً لعملك.',
      'services.s4.desc': 'نطور حلولاً رقمية مخصصة لتحسين سير العمل ورفع الكفاءة التشغيلية.',
      'services.s4.cta': 'استكشف الحلول المخصصة',
      'why.title': 'لماذا تختار الشركات رونق؟',
      'why.1.t': 'حلول مخصصة',
      'why.1.d': 'كل مشروع يُصمم وفق متطلباتك الخاصة.',
      'why.2.t': 'تقنيات حديثة',
      'why.2.d': 'نستخدم أحدث التقنيات وأفضل الممارسات.',
      'why.3.t': 'تصميم يركز على المستخدم',
      'why.3.d': 'أولويتنا سهولة الاستخدام وتجربة العميل.',
      'why.4.t': 'تطوير عالي الجودة',
      'why.4.d': 'كود نظيف واختبارات دقيقة وموثوقية.',
      'why.5.t': 'تواصل واضح',
      'why.5.d': 'شفافية وتعاون كامل طوال مراحل المشروع.',
      'why.6.t': 'تفكير موجه للنمو',
      'why.6.d': 'نبني حلولاً تدعم توسعك المستقبلي.',
      'portfolio.title': 'أعمالنا تتحدث عن خبرتنا.',
      'portfolio.note': 'سيتم إضافة دراسات الحالة والمشاريع الحقيقية قريباً. المعروض حالياً تصاميم مفاهيمية.',
      'process.title': 'من الفكرة إلى الواقع الرقمي.',
      'process.s1': 'الاستكشاف',
      'process.s2': 'الاستراتيجية والتخطيط',
      'process.s3': 'تصميم UI/UX',
      'process.s4': 'التطوير',
      'process.s5': 'الاختبار والجودة',
      'process.s6': 'الإطلاق والدعم',
      'insights.title': 'مقالات ورؤى تدفع أعمالك للأمام.',
      'faq.title': 'الأسئلة الشائعة.',
      'contact.title': 'فكرتك الكبيرة القادمة تبدأ هنا.',
      'contact.subtitle': 'دعنا نحول رؤيتك إلى تجربة رقمية قوية. أخبرنا عن مشروعك وسيتواصل معك فريقنا.'
    }
  };

  let currentLang = 'en';
  const originalTexts = {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    originalTexts[el.dataset.i18n] = el.innerHTML;
  });

  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const label = currentLang === 'en' ? 'AR' : 'EN';
    document.getElementById('langToggle').querySelector('span').textContent = label;
    document.getElementById('langToggleMobile').textContent = label;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.innerHTML = currentLang === 'ar' ? (translations.ar[key] || originalTexts[key]) : originalTexts[key];
    });
  }

  document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('langToggleMobile')?.addEventListener('click', toggleLanguage);
});