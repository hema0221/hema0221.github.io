import { CATEGORIES, PROJECTS } from "./projects.js";
import { initChatbot } from "./chatbot.js";

const COPY = {
  en: {
    skip: "Skip to content",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.veratech": "Vera Tech",
    "nav.contact": "Contact",
    "nav.cta": "Start a Project",
    "hero.role": "Front-End Engineer · Interactive 3D & AI-Driven Web",
    "hero.name": "Eng. Ibrahim Mansour",
    "hero.headline": "Engineering fast, intelligent web interfaces with refined 3D depth.",
    "hero.description":
      "Founder of Vera Tech. I craft clean, high-converting front-end systems — uniting React & modern JavaScript, tactile WebGL visuals, and technical SEO built to perform for businesses worldwide.",
    "hero.ctaPrimary": "Explore Projects",
    "hero.metric1": "Shipped Websites",
    "hero.metric2": "Founder & Lead Dev",
    "hero.metric3Val": "Mansoura, EG",
    "hero.metric3": "Available Worldwide",
    "hero.cardMeta": "Front-End · 3D UI · Vera Tech",
    "hero.askChip": "Ask AI",
    "hero.sceneHint": "Move cursor to interact with the 3D AI core",
    "ai.openBtn": "Ask Ibrahim AI",
    "aiStrip.title": "Meet Ibrahim AI",
    "aiStrip.desc":
      "Get instant answers about my skills, shipped websites, SEO approach, or how to start your project.",
    "aiStrip.p1": "What can he build?",
    "aiStrip.p2": "E-Commerce work",
    "aiStrip.p3": "Pricing & timeline",
    "projects.eyebrow": "Selected Work · Vera Tech",
    "projects.title": "Websites & Platforms",
    "projects.lead":
      "A curated showcase of 13 live client websites, stores, booking platforms, and web applications delivered through Vera Tech.",
    "projects.details": "Details",
    "projects.visit": "Live Site",
    "veratech.eyebrow": "My Company",
    "veratech.title": "Vera Tech (فيراتيك)",
    "veratech.description":
      "A software engineering and digital growth company based in Mansoura, Egypt. We build fast, conversion-focused websites, mobile applications, e-commerce platforms, SEO systems, and reliable VPS hosting — turning digital presence into measurable business results.",
    "veratech.visitSite": "Visit vera-tech-web.com",
    "veratech.viewAgencyPortfolio": "Agency Portfolio",
    "veratech.stackLabel": "Core Stack",
    "cap.1.title": "Front-End Engineering",
    "cap.1.desc":
      "Clean, semantic, responsive interfaces built with modern JavaScript, React, Next.js, and maintainable CSS architecture.",
    "cap.2.title": "Interactive 3D & AI UX",
    "cap.2.desc":
      "Smooth WebGL scenes with Three.js, tactile 3D depth, and embedded intelligent assistant experiences that stay fast.",
    "cap.3.title": "Technical SEO & Speed",
    "cap.3.desc":
      "Structured JSON-LD schema, XML sitemaps, optimized WebP assets, and Core Web Vitals tuning engineered for search visibility.",
    "cap.4.title": "Full Delivery via Vera Tech",
    "cap.4.desc":
      "End-to-end launch covering web and mobile apps, online stores, VPS hosting, official business emails, and growth campaigns.",
    "contact.eyebrow": "Get in Touch",
    "contact.title": "Let’s build something sharp together.",
    "contact.lead":
      "Have a website, platform, or interactive front-end project in mind? Reach out directly or send a quick message through WhatsApp.",
    "contact.emailLabel": "Email",
    "contact.copy": "Copy",
    "contact.copied": "Email copied to clipboard",
    "contact.phoneLabel": "Phone",
    "contact.whatsappLabel": "WhatsApp",
    "contact.whatsappAction": "Chat on WhatsApp ↗",
    "form.title": "Send a quick message",
    "form.note": "Opens WhatsApp with your project details pre-filled.",
    "form.nameLabel": "Your Name",
    "form.namePlaceholder": "e.g. Omar Ali",
    "form.typeLabel": "Project Type",
    "form.optCompany": "Company Website",
    "form.opt3d": "Interactive 3D / Portfolio",
    "form.optStore": "E-Commerce Store",
    "form.optPlatform": "Web Platform / Dashboard",
    "form.optOther": "Other",
    "form.messageLabel": "Message",
    "form.messagePlaceholder": "Tell me briefly about your project...",
    "form.submit": "Continue to WhatsApp",
    "modal.overview": "Overview",
    "modal.delivered": "What Was Built",
    "modal.visit": "Visit Live Website",
    "modal.close": "Close",
    "footer.copy": "© 2026 Eng. Ibrahim Mansour · Vera Tech. All rights reserved.",
    "footer.top": "Back to top ↑",
    "doc.title": "Eng. Ibrahim Mansour — Front-End Engineer, 3D Web & Founder of Vera Tech",
  },
  ar: {
    skip: "تخطّي إلى المحتوى",
    "nav.home": "الرئيسية",
    "nav.projects": "الأعمال",
    "nav.veratech": "فيراتيك",
    "nav.contact": "تواصل",
    "nav.cta": "ابدأ مشروعك",
    "hero.role": "مهندس فرونت إند · واجهات 3D وذكاء اصطناعي",
    "hero.name": "Eng. Ibrahim Mansour",
    "hero.headline": "أهندس واجهات ويب سريعة وذكية بلمسات 3D أنيقة.",
    "hero.description":
      "مؤسس شركة Vera Tech. أطوّر أنظمة واجهات أمامية نظيفة تركز على النتائج — تجمع بين React وJavaScript الحديث، وتفاعل WebGL السلس، وأساسيات Technical SEO للمشاريع حول العالم.",
    "hero.ctaPrimary": "تصفح الأعمال",
    "hero.metric1": "موقع تم تنفيذه",
    "hero.metric2": "مؤسس وقائد تطوير",
    "hero.metric3Val": "المنصورة، مصر",
    "hero.metric3": "متاح للعمل عن بُعد",
    "hero.cardMeta": "Front-End · 3D UI · Vera Tech",
    "hero.askChip": "اسأل AI",
    "hero.sceneHint": "حرّك الماوس للتفاعل مع نواة الـ 3D الذكية",
    "ai.openBtn": "اسأل Ibrahim AI",
    "aiStrip.title": "جرّب المساعد الذكي Ibrahim AI",
    "aiStrip.desc":
      "اسأله مباشرة عن مهاراتي، المشاريع المنفذة، شغلي في الـ SEO والـ 3D، أو ازاي تبدأ مشروعك.",
    "aiStrip.p1": "إيه اللي يقدر يعمله؟",
    "aiStrip.p2": "مشاريع المتاجر",
    "aiStrip.p3": "الأسعار والمدة",
    "projects.eyebrow": "أعمال مختارة · Vera Tech",
    "projects.title": "المواقع والمنصات",
    "projects.lead":
      "مجموعة منتقاة من 13 موقع ومنصة ومتجر إلكتروني وتطبيق ويب تم تنفيذها فعلياً عبر شركة فيراتيك (Vera Tech).",
    "projects.details": "التفاصيل",
    "projects.visit": "زيارة الموقع",
    "veratech.eyebrow": "شركتي",
    "veratech.title": "فيراتيك (Vera Tech)",
    "veratech.description":
      "شركة برمجة وتسويق رقمي في المنصورة، مصر. نطوّر مواقع سريعة تركز على زيادة التحويلات، متاجر إلكترونية، تطبيقات موبايل، تحسين محركات البحث (SEO)، واستضافة VPS وإيميلات رسمية لتحويل حضورك الرقمي إلى نتائج ملموسة.",
    "veratech.visitSite": "زيارة vera-tech-web.com",
    "veratech.viewAgencyPortfolio": "معرض أعمال الشركة",
    "veratech.stackLabel": "التقنيات الأساسية",
    "cap.1.title": "هندسة الواجهات الأمامية",
    "cap.1.desc":
      "واجهات نظيفة وسريعة ومتجاوبة مبنية بأحدث تقنيات JavaScript وReact وNext.js وبنية CSS منظمة.",
    "cap.2.title": "تفاعل 3D وتجارب AI",
    "cap.2.desc":
      "مشاهد WebGL تفاعلية باستخدام Three.js وعمق 3D للبطاقات ومساعدات ذكية مدمجة بأداء سريع وسلس.",
    "cap.3.title": "Technical SEO والسرعة",
    "cap.3.desc":
      "بنية JSON-LD Schema، خرائط Sitemap وRobots، صور WebP محسّنة، وتحسين Core Web Vitals لتصدّر البحث.",
    "cap.4.title": "تنفيذ متكامل عبر Vera Tech",
    "cap.4.desc":
      "إطلاق شامل يشمل المواقع والتطبيقات، المتاجر الإلكترونية، استضافة VPS، الإيميلات الرسمية، والحملات التسويقية.",
    "contact.eyebrow": "تواصل معي",
    "contact.title": "خلينا نبني مشروعك الجاي بشكل احترافي.",
    "contact.lead":
      "عندك فكرة موقع أو منصة أو واجهة تفاعلية؟ تواصل معايا مباشرة أو ابعت تفاصيل مشروعك عبر واتساب.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.copy": "نسخ",
    "contact.copied": "تم نسخ البريد الإلكتروني",
    "contact.phoneLabel": "الهاتف",
    "contact.whatsappLabel": "واتساب",
    "contact.whatsappAction": "تواصل عبر واتساب ↗",
    "form.title": "ابعت رسالة سريعة",
    "form.note": "هيفتح واتساب مباشرة برسالة جاهزة فيها تفاصيل طلبك.",
    "form.nameLabel": "اسمك",
    "form.namePlaceholder": "مثال: عمر علي",
    "form.typeLabel": "نوع المشروع",
    "form.optCompany": "موقع شركة",
    "form.opt3d": "موقع شخصي / تفاعلي 3D",
    "form.optStore": "متجر إلكتروني",
    "form.optPlatform": "منصة ويب / لوحة تحكم",
    "form.optOther": "أخرى",
    "form.messageLabel": "تفاصيل المشروع",
    "form.messagePlaceholder": "اكتب نبذة سريعة عن فكرتك أو موقعك...",
    "form.submit": "متابعة إلى واتساب",
    "modal.overview": "فكرة المشروع",
    "modal.delivered": "ما تم تنفيذه",
    "modal.visit": "زيارة الموقع المباشر",
    "modal.close": "إغلاق",
    "footer.copy": "© 2026 Eng. Ibrahim Mansour · Vera Tech. جميع الحقوق محفوظة.",
    "footer.top": "العودة للأعلى ↑",
    "doc.title": "Eng. Ibrahim Mansour — مهندس فرونت إند وواجهات 3D ومؤسس Vera Tech",
  },
};

let currentLang = localStorage.getItem("im_lang") === "ar" ? "ar" : "en";
let activeCategory = "all";
let lastFocusedElement = null;

const filterBar = document.getElementById("filter-bar");
const projectsGrid = document.getElementById("projects-grid");
const modal = document.getElementById("project-modal");
const toastEl = document.getElementById("toast");

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("im_lang", lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = COPY[lang]["doc.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (COPY[lang][key] !== undefined) {
      el.textContent = COPY[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (COPY[lang][key] !== undefined) {
      el.setAttribute("placeholder", COPY[lang][key]);
    }
  });

  document.querySelectorAll(".lang-option").forEach((span) => {
    span.classList.toggle("active", span.dataset.lang === lang);
  });

  renderFilters();
  renderProjects();

  if (typeof window.syncPortfolioChatbot === "function") {
    window.syncPortfolioChatbot(lang);
  }
}

function getCategoryCount(catId) {
  if (catId === "all") return PROJECTS.length;
  return PROJECTS.filter((p) => p.category === catId).length;
}

function renderFilters() {
  if (!filterBar) return;
  filterBar.innerHTML = CATEGORIES.map((cat) => {
    const isActive = cat.id === activeCategory;
    const label = cat[currentLang];
    const count = getCategoryCount(cat.id);
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="filter-btn${isActive ? " active" : ""}"
        data-category="${cat.id}"
      >
        <span>${label}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join("");

  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      renderFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  if (!projectsGrid) return;
  const list =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  projectsGrid.innerHTML = list
    .map((project, index) => {
      const num = String(index + 1).padStart(2, "0");
      const mediaHtml = project.image
        ? `
          <div class="project-thumb">
            <img
              src="${project.image}"
              alt="${project.title} — ${project.categoryLabel.en}"
              decoding="async"
              width="960"
              height="436"
            />
            <div class="tilt-glare" aria-hidden="true"></div>
          </div>`
        : `
          <div class="project-thumb is-cover">
            <span class="project-cover-title">${project.title}</span>
            <span class="project-cover-sub">${project.coverSubtitle?.[currentLang] || project.categoryLabel[currentLang]}</span>
            <div class="tilt-glare" aria-hidden="true"></div>
          </div>`;

      return `
        <article
          class="project-card"
          data-project-id="${project.id}"
          data-tilt
          data-tilt-max="4.5"
        >
          ${mediaHtml}
          <div class="project-body">
            <div class="project-meta">
              <span class="project-type">${project.categoryLabel[currentLang]}</span>
              <span class="project-num">${num}</span>
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.overview[currentLang]}</p>
            <div class="project-footer">
              <button
                type="button"
                class="project-details-btn"
                data-open-modal="${project.id}"
              >
                ${COPY[currentLang]["projects.details"]}
              </button>
              <a
                href="${project.url}"
                target="_blank"
                rel="noopener noreferrer"
                class="project-live-link"
                onclick="event.stopPropagation();"
              >
                <span>${COPY[currentLang]["projects.visit"]}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7"></path>
                  <path d="M7 7h10v10"></path>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const id = card.dataset.projectId;
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openProjectModal(id, card.querySelector(".project-details-btn") || card);
    });
  });
}

function openProjectModal(projectId, triggerEl) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project || !modal) return;

  lastFocusedElement = triggerEl || document.activeElement;

  const mediaWrap = document.getElementById("modal-media");
  const img = document.getElementById("modal-image");
  const coverTitle = document.getElementById("modal-cover-title");

  if (project.image) {
    mediaWrap?.classList.remove("is-cover");
    img.src = project.image;
    img.alt = `${project.title} preview`;
    if (coverTitle) coverTitle.hidden = true;
  } else {
    mediaWrap?.classList.add("is-cover");
    img.removeAttribute("src");
    img.alt = "";
    if (coverTitle) {
      coverTitle.textContent = project.title;
      coverTitle.hidden = false;
    }
  }

  document.getElementById("modal-category").textContent = project.categoryLabel[currentLang];
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-problem").textContent = project.overview[currentLang];
  document.getElementById("modal-solution").textContent = project.delivered[currentLang];
  document.getElementById("modal-live-link").href = project.url;

  const resultsEl = document.getElementById("modal-results");
  resultsEl.innerHTML = project.results[currentLang]
    .map((item) => `<span class="modal-tag">${item}</span>`)
    .join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close")?.focus();
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initModalEvents() {
  document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
  document.getElementById("modal-close-secondary")?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeProjectModal();
    }
  });
}

function initHeaderAndNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const onScroll = () => {
    header?.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    mobileDrawer?.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileDrawer?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      mobileDrawer.setAttribute("aria-hidden", "true");
    });
  });

  const sections = ["hero", "projects", "veratech", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

function initScrollReveals() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

function initContactInteractions() {
  document.getElementById("copy-email-btn")?.addEventListener("click", async (e) => {
    const value = e.currentTarget.getAttribute("data-copy");
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(COPY[currentLang]["contact.copied"]);
    } catch {
      showToast(value);
    }
  });

  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("form-name").value.trim();
    const typeSelect = document.getElementById("form-type");
    const type = typeSelect.options[typeSelect.selectedIndex]?.text || typeSelect.value;
    const msg = document.getElementById("form-message").value.trim();

    const lines =
      currentLang === "ar"
        ? [
            `مرحباً م. إبراهيم منصور،`,
            `الاسم: ${name}`,
            `نوع المشروع: ${type}`,
            `التفاصيل: ${msg}`,
          ]
        : [
            `Hello Eng. Ibrahim Mansour,`,
            `Name: ${name}`,
            `Project Type: ${type}`,
            `Message: ${msg}`,
          ];

    const url = `https://wa.me/201550108081?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// Allow the AI chatbot to open any project detail modal directly
window.openPortfolioProject = (projectId) => openProjectModal(projectId);

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});

applyLanguage(currentLang);
initHeaderAndNavigation();
initModalEvents();
initScrollReveals();
initContactInteractions();
initChatbot(() => currentLang);
