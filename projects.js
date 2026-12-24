// Curated portfolio catalog of 13 live projects delivered through Vera Tech
export const CATEGORIES = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "platforms", en: "Platforms", ar: "منصات" },
  { id: "company-sites", en: "Company Sites", ar: "مواقع شركات" },
  { id: "ecommerce", en: "E-Commerce", ar: "متاجر" },
  { id: "catalog-restaurants", en: "Catalog & Dining", ar: "كتالوج ومطاعم" },
  { id: "apps-landing", en: "Apps & Landing", ar: "أنظمة وصفحات هبوط" },
];

export const PROJECTS = [
  {
    id: "smart-student-platform",
    title: "Smart Student Platform",
    category: "platforms",
    categoryLabel: { en: "Platform", ar: "منصة تعليمية" },
    image: "assets/projects/smart-student.webp",
    url: "https://smart-student-platform.com/",
    tags: ["education", "learning", "student", "platform", "ai", "dashboard", "منصة", "تعليم", "طلاب", "مذاكرة"],
    overview: {
      en: "An AI-assisted educational platform designed to organize study content and deliver a calm, effortless learning experience.",
      ar: "منصة تعليمية حديثة بواجهة واضحة تساعد على تنظيم المحتوى الدراسي وتقديم تجربة استخدام سهلة ومريحة.",
    },
    delivered: {
      en: "Modern UI system, well-structured dashboards, Arabic-friendly layout, and fast client-side navigation.",
      ar: "تصميم UI حديث + صفحات منظمة + تجربة تصفح سريعة ومتناسقة.",
    },
    results: {
      en: ["Clean UI", "Streamlined UX", "Consistent System"],
      ar: ["واجهة نظيفة", "UX مبسّط", "تجربة متناسقة"],
    },
  },
  {
    id: "al-bahar-service",
    title: "Al Bahar Service",
    category: "company-sites",
    categoryLabel: { en: "Company Site", ar: "موقع شركة" },
    image: "assets/projects/albaharservice.webp",
    url: "https://albaharservice.com/",
    tags: ["company", "service", "car", "auto", "checkout", "store", "شركة", "سيارات", "حجز", "دفع", "مغسلة"],
    overview: {
      en: "Full digital presence for an auto detailing & wash service transitioning to online bookings, product ordering, and checkout.",
      ar: "تحويل مغسلة وخدمات سيارات إلى موقع متكامل يخدم العملاء: عرض خدمات، حجز/شراء أونلاين، وتجربة دفع سهلة.",
    },
    delivered: {
      en: "Multilingual service pages, integrated online store with checkout flow, vehicle tracking, and responsive layout.",
      ar: "موقع كامل + متجر بخيارات واضحة + صفحات خدمات منظمة + تجربة شراء ودفع أونلاين (Checkout) + تصميم سريع ومتجاوب.",
    },
    results: {
      en: ["Online Checkout", "Multilingual", "Mobile Ready"],
      ar: ["دفع أونلاين", "متعدد اللغات", "متجاوب بالكامل"],
    },
  },
  {
    id: "the-new-muslims",
    title: "The New Muslims",
    category: "platforms",
    categoryLabel: { en: "Platform", ar: "منصة محتوى" },
    image: "assets/projects/new-muslims.webp",
    url: "https://the-new-muslims.com/",
    tags: ["platform", "content", "reading", "islamic", "منصة", "محتوى", "قراءة", "إسلامي"],
    overview: {
      en: "A content-focused platform needing clear topic structure and effortless access to educational resources.",
      ar: "منصة محتوى تحتاج تنظيماً واضحاً وسهولة وصول للموضوعات والمصادر.",
    },
    delivered: {
      en: "Readable page architecture, simple topic navigation, and a calm, modern interface across all screens.",
      ar: "هيكلة صفحات منظمة + تجربة قراءة مريحة + تصميم حديث.",
    },
    results: {
      en: ["Comfortable Reading", "Clear Navigation", "Structured Pages"],
      ar: ["تجربة قراءة ممتازة", "تنقل بسيط", "صفحات واضحة"],
    },
  },
  {
    id: "pharmacy-cashier",
    title: "Pharmacy Cashier",
    category: "apps-landing",
    categoryLabel: { en: "Dashboard / POS", ar: "نظام كاشير صيدلية" },
    image: "assets/projects/pharmacy-cashier.webp",
    url: "https://pharmacycashier.vercel.app/",
    tags: ["dashboard", "pos", "cashier", "pharmacy", "app", "system", "صيدلية", "كاشير", "داشبورد", "لوحة تحكم", "نظام", "مخزون"],
    overview: {
      en: "A fast point-of-sale and pharmacy management dashboard focused on speed and clarity during daily operations.",
      ar: "واجهة Dashboard ونظام كاشير صيدلية لتجربة إدارة يومية سريعة ومباشرة.",
    },
    delivered: {
      en: "Structured inventory table, barcode/name search, instant sale actions, and sales reporting views.",
      ar: "UI منظم + صفحات واضحة + تجربة استخدام مباشرة وسريعة.",
    },
    results: {
      en: ["Fast POS Flow", "Clean Dashboard", "Easy to Operate"],
      ar: ["تنظيم قوي", "واجهة Dashboard", "سهولة استخدام"],
    },
  },
  {
    id: "al-hamd-company",
    title: "Al-Hamd Company",
    category: "company-sites",
    categoryLabel: { en: "Company Site", ar: "موقع شركة" },
    image: "assets/projects/al-hamd.webp",
    url: "https://al-hamdcompany.com/",
    tags: ["company", "corporate", "services", "moving", "kuwait", "شركة", "شركات", "نقل عفش", "خدمات"],
    overview: {
      en: "Corporate website built to establish a strong professional presence and communicate services clearly.",
      ar: "موقع شركة يحتاج حضوراً احترافياً ورسالة واضحة للخدمات المقدمة.",
    },
    delivered: {
      en: "Corporate layout, organized service sections, trust elements, and direct inquiry CTAs.",
      ar: "تصميم Corporate + أقسام خدمات + CTA للتواصل المباشر.",
    },
    results: {
      en: ["Corporate Identity", "Structured Content", "Higher Trust"],
      ar: ["هوية احترافية", "محتوى منظم", "ثقة أعلى"],
    },
  },
  {
    id: "al-riyad-tansiq",
    title: "Al Riyad Tansiq",
    category: "company-sites",
    categoryLabel: { en: "Company Site", ar: "موقع شركة" },
    image: "assets/projects/alriyad-tansiq.webp",
    url: "https://alriyadtansiq.com/",
    tags: ["company", "garden", "landscaping", "booking", "services", "شركة", "حدائق", "تنسيق", "خدمات"],
    overview: {
      en: "Service showcase website designed to highlight offerings cleanly and simplify customer contact and booking.",
      ar: "عرض الخدمات بشكل واضح مع تسهيل تواصل العملاء وحجز الخدمة مباشرة.",
    },
    delivered: {
      en: "Organized service pages, visual trust indicators, and clear conversion-focused call-to-action buttons.",
      ar: "صفحات خدمة منظمة + عناصر ثقة + CTA واضحة.",
    },
    results: {
      en: ["Service Showcase", "Frictionless Contact", "Better UX"],
      ar: ["عرض خدمات قوي", "سهولة تواصل", "تحسين تجربة العميل"],
    },
  },
  {
    id: "shoestore",
    title: "ShoeStore",
    category: "ecommerce",
    categoryLabel: { en: "E-Commerce", ar: "متجر إلكتروني" },
    image: "assets/projects/shoestore.webp",
    url: "https://shoestore31.netlify.app/",
    tags: ["ecommerce", "store", "shop", "shoes", "products", "متجر", "تجارة إلكترونية", "شراء", "أحذية", "منتجات"],
    overview: {
      en: "Modern footwear e-commerce storefront designed around clean product presentation and smooth browsing.",
      ar: "واجهة متجر إلكتروني للأحذية لعرض المنتجات وتجربة شراء سهلة وسلسة.",
    },
    delivered: {
      en: "Storefront layout, product listing and detail pages, and responsive shopping interactions.",
      ar: "تصميم متجر + صفحات منتجات + تجربة تصفح سلسة.",
    },
    results: {
      en: ["Modern Store UI", "Clear Product Cards", "Smooth Browsing"],
      ar: ["UI متجر حديث", "عرض منتجات واضح", "تجربة سلسة"],
    },
  },
  {
    id: "al-baroudi-furniture",
    title: "Al Baroudi Furniture",
    category: "catalog-restaurants",
    categoryLabel: { en: "Catalog Site", ar: "معرض أثاث" },
    image: "assets/projects/al-baroudi.webp",
    url: "https://al-baroudifurniture.vercel.app/",
    tags: ["catalog", "furniture", "gallery", "brand", "أثاث", "معرض", "كتالوج", "براند"],
    overview: {
      en: "Refined digital catalog for a furniture brand to showcase collections with visual elegance.",
      ar: "موقع براند أثاث لعرض الموديلات والمنتجات بشكل أنيق وجذاب.",
    },
    delivered: {
      en: "Editorial product gallery, organized catalog categories, and rapid responsive navigation.",
      ar: "واجهة راقية + أقسام كتالوج + تجربة تصفح سريعة.",
    },
    results: {
      en: ["Strong Showcase", "Refined Design", "Clear Brand Identity"],
      ar: ["عرض منتجات قوي", "تصميم راقٍ", "هوية واضحة"],
    },
  },
  {
    id: "haza-syrian-restaurant",
    title: "Haza Syrian Restaurant",
    category: "catalog-restaurants",
    categoryLabel: { en: "Restaurant", ar: "مطعم" },
    image: "assets/projects/haza-restaurant.webp",
    url: "https://hazasyriainrestaurant.vercel.app/",
    tags: ["restaurant", "menu", "food", "ordering", "مطعم", "منيو", "أكل", "طلبات"],
    overview: {
      en: "Restaurant website built to highlight the menu appetizingly and turn visitors into direct orders.",
      ar: "موقع مطعم يعرض القائمة ويعزز الثقة ويزيد الطلبات المباشرة.",
    },
    delivered: {
      en: "Inviting brand design, clear menu categories, and direct ordering and contact actions.",
      ar: "تصميم جذاب + أقسام منيو + CTA للتواصل والطلب.",
    },
    results: {
      en: ["Clear Menu", "Engaging Design", "Direct Ordering"],
      ar: ["عرض منيو واضح", "تصميم جذاب", "تجربة ممتعة"],
    },
  },
  {
    id: "egypt-tourism",
    title: "Egypt Tourism Booking Platform",
    category: "platforms",
    categoryLabel: { en: "Booking Platform", ar: "منصة سياحية" },
    image: "assets/projects/egypt-tourism.webp",
    url: "https://egypt-tourism-booking-platform.vercel.app/",
    tags: ["tourism", "booking", "travel", "egypt", "platform", "سياحة", "حجز", "منصة", "سفر", "مصر"],
    overview: {
      en: "Tourism booking platform presenting destinations, tour services, and a straightforward booking experience.",
      ar: "منصة حجز سياحية لعرض الخدمات السياحية وتقديم تجربة حجز سهلة.",
    },
    delivered: {
      en: "Structured destination pages, simple booking flow, and fast, modern UI.",
      ar: "تصميم منظم + واجهة حجز سهلة + تجربة تصفح سريعة.",
    },
    results: {
      en: ["Booking Flow", "Clear Offers", "Modern UI"],
      ar: ["عرض خدمات واضح", "تجربة حجز سهلة", "تصميم حديث"],
    },
  },
  {
    id: "quran-elkarim",
    title: "Quran ElKarim",
    category: "apps-landing",
    categoryLabel: { en: "Landing Page", ar: "مصحف إلكتروني" },
    image: "assets/projects/quran-elkarim.webp",
    url: "https://quranelkarim.vercel.app/",
    tags: ["quran", "landing", "reading", "minimal", "مصحف", "قرآن", "قراءة", "صفحة هبوط"],
    overview: {
      en: "Lightweight, serene web experience focused on clarity, fast loading, and distraction-free reading.",
      ar: "واجهة خفيفة وسريعة لعرض المحتوى القرآني بأسلوب هادئ وبسيط.",
    },
    delivered: {
      en: "Minimal layout, clear sections, and performance-tuned front-end implementation.",
      ar: "تصميم بسيط + Sections واضحة + أداء سريع.",
    },
    results: {
      en: ["High Speed", "Minimal Interface", "Direct Access"],
      ar: ["سرعة عالية", "واجهة بسيطة", "عرض مباشر"],
    },
  },
  {
    id: "nefertari",
    title: "Nefertari",
    category: "company-sites",
    categoryLabel: { en: "Brand Site", ar: "موقع براند" },
    image: null,
    coverSubtitle: { en: "Brand Showcase", ar: "موقع براند" },
    url: "https://nefertari-psi.vercel.app/",
    tags: ["brand", "company", "showcase", "براند", "شركة", "هوية"],
    overview: {
      en: "Brand showcase website presenting signature products and services with an elevated aesthetic.",
      ar: "موقع براند لعرض المنتجات والخدمات بهوية راقية وتصميم مميز.",
    },
    delivered: {
      en: "Polished visual interface, structured brand sections, and fast responsive browsing.",
      ar: "واجهة راقية + تصميم مميز + أقسام منظمة.",
    },
    results: {
      en: ["Refined Visuals", "Fast Navigation", "Clear Showcase"],
      ar: ["تصميم جذاب", "تصفح سريع", "عرض واضح"],
    },
  },
  {
    id: "scrapandused",
    title: "Scrapandused",
    category: "ecommerce",
    categoryLabel: { en: "E-Commerce", ar: "متجر إلكتروني" },
    image: null,
    coverSubtitle: { en: "Online Marketplace", ar: "متجر إلكتروني" },
    url: "http://scrapandused.com/",
    tags: ["ecommerce", "marketplace", "store", "used", "متجر", "تجارة إلكترونية", "مستعمل", "بيع وشراء"],
    overview: {
      en: "Marketplace-style e-commerce website built for buying and selling pre-owned products easily.",
      ar: "متجر إلكتروني لشراء وبيع المنتجات المستعملة بتجربة استخدام مباشرة.",
    },
    delivered: {
      en: "Clean storefront UI, structured product listings, and smooth browsing across devices.",
      ar: "تصميم متجر + صفحات منتجات + تجربة تصفح سلسة.",
    },
    results: {
      en: ["Modern Store UI", "Clear Listings", "Smooth Flow"],
      ar: ["UI متجر حديث", "عرض منتجات واضح", "تجربة سلسة"],
    },
  },
];
