import { PROJECTS } from "./projects.js";

const PHONE_DISPLAY = "+20 155 010 8081";
const WHATSAPP_NUM = "201550108081";
const EMAIL = "ibrahim.h.mansour789@gmail.com";
const INSTAGRAM = "https://www.instagram.com/eng.ibrahim_mansour1?hvrq=NDFkemQ3Y3o2OWhn";
const VERATECH_URL = "https://vera-tech-web.com/";

const UI_TEXT = {
  en: {
    title: "Ibrahim AI",
    subtitle: "Interactive Portfolio Assistant",
    fabLabel: "Ask AI",
    placeholder: "Ask about skills, projects, pricing...",
    greeting:
      "Welcome! I’m <strong>Ibrahim AI</strong> — your guide to <strong>Eng. Ibrahim Mansour</strong> and his work at <strong>Vera Tech</strong>. Ask me about his skills, services, 13 shipped websites, or how to start your project.",
    suggestions: [
      "Who is Ibrahim?",
      "What can he build?",
      "Show projects",
      "Pricing & timeline",
      "Contact details",
    ],
    fallback:
      "I can help with Eng. Ibrahim Mansour’s <strong>bio, skills, 3D &amp; SEO work, all 13 live Vera Tech websites, pricing approach, and direct contact info</strong>. Try one of the quick questions below or message him directly on WhatsApp.",
    whatsappBtn: "Chat on WhatsApp ↗",
    viewProjectBtn: "View details",
    liveBtn: "Live Site ↗",
    emailBtn: "Email Ibrahim",
  },
  ar: {
    title: "Ibrahim AI",
    subtitle: "المساعد الذكي للبورتفوليو",
    fabLabel: "اسأل المساعد الذكي",
    placeholder: "اسأل عن المهارات، المشاريع، الأسعار...",
    greeting:
      "أهلاً بيك! أنا <strong>Ibrahim AI</strong> — المساعد الذكي لبورتفوليو <strong>م. إبراهيم منصور</strong> ومؤسس شركة <strong>Vera Tech</strong>. اسألني عن مهاراته، الخدمات اللي بيقدمها، الـ 13 موقع المنفذين، أو ازاي تبدأ مشروعك.",
    suggestions: [
      "مين م. إبراهيم؟",
      "إيه اللي يقدر يعمله؟",
      "وريني المشاريع",
      "الأسعار والمدة",
      "بيانات التواصل",
    ],
    fallback:
      "أقدر أساعدك في أي تفاصيل عن <strong>م. إبراهيم منصور، مهاراته، شغل الـ 3D والـ SEO، الـ 13 موقع المنفذين عبر Vera Tech، أو التواصل المباشر</strong>. جرّب أحد الأسئلة السريعة تحت أو تواصل معه مباشرة على واتساب.",
    whatsappBtn: "تواصل واتساب ↗",
    viewProjectBtn: "عرض التفاصيل",
    liveBtn: "الموقع المباشر ↗",
    emailBtn: "إرسال إيميل",
  },
};

const normalize = (str) =>
  str
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim();

function hasAny(text, keywords) {
  return keywords.some((kw) => text.includes(normalize(kw)));
}

function findMatchingProjects(rawText) {
  const tokens = normalize(rawText).split(/\s+/).filter((t) => t.length >= 2);
  if (!tokens.length) return [];

  const scored = PROJECTS.map((p) => {
    const haystack = normalize(
      [p.title, p.categoryLabel.en, p.categoryLabel.ar, ...(p.tags || [])].join(" ")
    );
    let score = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) score += token.length >= 4 ? 2 : 1;
    }
    return { project: p, score };
  })
    .filter((entry) => entry.score >= 2)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((s) => s.project);
}

function buildReply(rawQuery, lang) {
  const q = normalize(rawQuery);
  const t = UI_TEXT[lang];
  const isAr = lang === "ar";
  const waLink = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
    isAr
      ? `مرحباً م. إبراهيم، جئت من المساعد الذكي في الموقع. سؤالي: ${rawQuery}`
      : `Hello Eng. Ibrahim, reaching out from your portfolio AI assistant. Question: ${rawQuery}`
  )}`;

  // 1. Greetings
  if (
    hasAny(q, ["hi", "hello", "hey", "salam", "مرحبا", "اهلا", "سلام", "ازيك", "صباح", "مساء", "عامل ايه"]) &&
    q.split(/\s+/).length <= 4
  ) {
    return {
      html: isAr
        ? "أهلاً وسهلاً! أسعدني وجودك هنا. تقدر تسألني عن <strong>م. إبراهيم منصور</strong>، مهاراته في الـ Front-End والـ 3D والـ SEO، أو تخليني أرشّح لك مشاريع شبه مشروعك."
        : "Hello! Glad you stopped by. Ask me anything about <strong>Eng. Ibrahim Mansour</strong>, his Front-End / 3D / SEO expertise, or let me show you live projects similar to what you want to build.",
      actions: [],
    };
  }

  // 2. Who is Ibrahim / About
  if (
    hasAny(q, ["who", "about", "ibrahim", "bio", "mansour", "location", "where", "مين", "ابراهيم", "عن", "نبذه", "منصوره", "فين", "موجود"])
  ) {
    return {
      html: isAr
        ? `<strong>Eng. Ibrahim Mansour</strong> هو مهندس واجهات أمامية (<strong>Front-End Engineer</strong>) ومؤسس شركة <strong>Vera Tech (فيراتيك)</strong> في <strong>المنصورة، مصر</strong>، ومتاح للعمل مع عملاء وشركات داخل مصر وخارجها.<ul><li>ركّز في شغله على السرعة العالية، تجربة المستخدم السلسة، لمسات <strong>3D تفاعلية</strong>، وأساسيات <strong>Technical SEO</strong>.</li><li>نفّذ وأشرف على أكثر من <strong>13 موقع ومنصة</strong> حقيقية عبر Vera Tech.</li></ul>`
        : `<strong>Eng. Ibrahim Mansour</strong> is a <strong>Front-End Engineer</strong> and Founder of <strong>Vera Tech</strong>, based in <strong>Mansoura, Egypt</strong>, working with clients worldwide.<ul><li>Specializes in clean, fast web interfaces, <strong>interactive 3D (Three.js)</strong>, responsive precision, and <strong>technical SEO</strong>.</li><li>Shipped <strong>13+ live websites</strong>, platforms, e-commerce stores, and web apps through Vera Tech.</li></ul>`,
      actions: [
        { label: isAr ? "زيارة Vera Tech ↗" : "Visit Vera Tech ↗", href: VERATECH_URL },
        { label: t.whatsappBtn, href: waLink },
      ],
    };
  }

  // 3. Contact / Phone / WhatsApp / Email / Instagram
  if (
    hasAny(q, ["contact", "phone", "call", "whatsapp", "email", "gmail", "insta", "instagram", "reach", "social", "تواصل", "رقم", "موبايل", "تليفون", "واتس", "ايميل", "جيميل", "انستا", "حساب"])
  ) {
    return {
      html: isAr
        ? `تقدر تتواصل مع <strong>م. إبراهيم منصور</strong> مباشرة عبر:<ul><li><strong>الهاتف / واتساب:</strong> <span dir="ltr">${PHONE_DISPLAY}</span></li><li><strong>الإيميل:</strong> ${EMAIL}</li><li><strong>إنستغرام:</strong> <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">@eng.ibrahim_mansour1</a></li></ul>`
        : `You can reach <strong>Eng. Ibrahim Mansour</strong> directly:<ul><li><strong>Phone / WhatsApp:</strong> ${PHONE_DISPLAY}</li><li><strong>Email:</strong> ${EMAIL}</li><li><strong>Instagram:</strong> <a href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer">@eng.ibrahim_mansour1</a></li></ul>`,
      actions: [
        { label: t.whatsappBtn, href: waLink },
        { label: t.emailBtn, href: `mailto:${EMAIL}` },
      ],
    };
  }

  // 4. Skills / Stack / What can he build / 3D / SEO
  if (
    hasAny(q, ["skill", "stack", "tech", "react", "next", "three", "3d", "seo", "build", "offer", "service", "do", "مهار", "تقني", "يقدر", "بتعمل", "تعمل", "خدمات", "سيو", "ثري", "فرونت"])
  ) {
    return {
      html: isAr
        ? `<strong>إيه اللي م. إبراهيم يقدر ينفّذه لك؟</strong><ul><li><strong>تطوير Front-End احترافي:</strong> HTML5, CSS3, JavaScript, TypeScript, React, Next.js.</li><li><strong>واجهات 3D تفاعلية:</strong> مشاهد WebGL باستخدام Three.js وحركة سلسة تحافظ على الأداء.</li><li><strong>Technical SEO &amp; Performance:</strong> Schema/JSON-LD، سرعة تحميل عالية، هيكلة Semantic HTML، وخريطة موقع متكاملة.</li><li><strong>حلول متكاملة عبر Vera Tech:</strong> متاجر إلكترونية، منصات حجز، تطبيقات موبايل، لوحات تحكم، استضافة VPS، وإيميلات رسمية.</li></ul>`
        : `<strong>What Eng. Ibrahim Mansour builds:</strong><ul><li><strong>Front-End Engineering:</strong> HTML5, CSS3, JavaScript, TypeScript, React, and Next.js.</li><li><strong>Interactive 3D &amp; Motion:</strong> Smooth Three.js / WebGL scenes and tactile 3D depth with high frame rates.</li><li><strong>Technical SEO &amp; Speed:</strong> Structured JSON-LD schema, semantic HTML, sitemap/robots setup, and Core Web Vitals tuning.</li><li><strong>End-to-End via Vera Tech:</strong> E-commerce stores, booking platforms, dashboards, mobile apps, VPS hosting, and business emails.</li></ul>`,
      actions: [
        { label: t.whatsappBtn, href: waLink },
        { label: isAr ? "عرض المشاريع" : "Browse Projects", scroll: "#projects" },
      ],
    };
  }

  // 5. Vera Tech Company
  if (hasAny(q, ["vera", "company", "agency", "فيراتيك", "فيرا", "شركه", "الشركه"])) {
    return {
      html: isAr
        ? `<strong>فيراتيك (Vera Tech)</strong> هي شركة برمجة وتسويق رقمي أسّسها م. إبراهيم منصور في المنصورة، مصر. تركّز الشركة على بناء مواقع تزيد المبيعات والتحويلات، متاجر إلكترونية، تطبيقات iOS/Android، خطط SEO، حملات إعلانية، استضافة VPS وإيميلات رسمية.`
        : `<strong>Vera Tech</strong> is the software engineering and digital growth company founded by Eng. Ibrahim Mansour in Mansoura, Egypt. Services span high-converting websites, e-commerce stores, mobile apps, SEO, paid campaigns, VPS hosting, and official business emails.`,
      actions: [
        { label: isAr ? "موقع Vera Tech ↗" : "Visit Vera Tech ↗", href: VERATECH_URL },
        { label: t.whatsappBtn, href: waLink },
      ],
    };
  }

  // 6. Pricing / Cost / Timeline / Hire / Start a project
  if (
    hasAny(q, ["price", "cost", "budget", "how much", "timeline", "time", "hire", "start", "quote", "سعر", "تكلف", "بكام", "كام", "مدة", "وقت", "ابدا", "مشروع", "شغل", "اتفاق"])
  ) {
    return {
      html: isAr
        ? `التكلفة والمدة بتتحدد بدقة حسب نوع الموقع وحجمه (موقع تعريفي/بورتفوليو، موقع شركة، متجر إلكتروني، أو منصة مخصصة).<ul><li>ابعت وصف بسيط لفكرتك أو رابط مرجعي على واتساب.</li><li>بيرد عليك م. إبراهيم بتقدير واضح للوقت والسعر المقترح.</li></ul>`
        : `Pricing and timeline depend on project scope (landing/portfolio site, corporate website, e-commerce store, or custom platform).<ul><li>Share a short brief or reference link on WhatsApp.</li><li>Eng. Ibrahim will reply with a tailored scope, timeline, and quote.</li></ul>`,
      actions: [
        { label: t.whatsappBtn, href: waLink },
        { label: isAr ? "نموذج التواصل" : "Contact Form", scroll: "#contact" },
      ],
    };
  }

  // 7. Specific project category / keyword match
  const matched = findMatchingProjects(rawQuery);
  if (matched.length > 0) {
    const listHtml = matched
      .map(
        (p) =>
          `<li><strong>${p.title}</strong> (${p.categoryLabel[lang]}) — ${p.overview[lang]}</li>`
      )
      .join("");
    return {
      html: isAr
        ? `أقرب مشاريع مطابقة لطلبك من أعمال م. إبراهيم:<ul>${listHtml}</ul>`
        : `Here are the closest matching projects from Eng. Ibrahim’s work:<ul>${listHtml}</ul>`,
      actions: matched.map((p) => ({
        label: `${p.title} →`,
        projectId: p.id,
      })),
    };
  }

  // 8. General portfolio / projects request
  if (hasAny(q, ["project", "work", "portfolio", "site", "website", "example", "show", "مشاريع", "اعمال", "مواقع", "نماذج", "شغل", "وريني", "عرض"])) {
    const featured = PROJECTS.slice(0, 3);
    return {
      html: isAr
        ? `م. إبراهيم نفّذ <strong>${PROJECTS.length} موقع ومنصة حقيقية</strong> عبر Vera Tech (منصات تعليمية وسياحية، مواقع شركات، متاجر إلكترونية، لوحة تحكم صيدلية، مطاعم، ومعارض). من أبرزها:<ul>${featured
            .map((p) => `<li><strong>${p.title}</strong> — ${p.categoryLabel.ar}</li>`)
            .join("")}</ul>`
        : `Eng. Ibrahim has shipped <strong>${PROJECTS.length} live websites &amp; platforms</strong> through Vera Tech — spanning platforms, company sites, e-commerce, dashboards, catalogs, and restaurants. Featured highlights:<ul>${featured
            .map((p) => `<li><strong>${p.title}</strong> — ${p.categoryLabel.en}</li>`)
            .join("")}</ul>`,
      actions: [
        ...featured.map((p) => ({ label: p.title, projectId: p.id })),
        { label: isAr ? "كل الـ 13 مشروع" : "All 13 Projects", scroll: "#projects" },
      ],
    };
  }

  // 9. Thanks
  if (hasAny(q, ["thanks", "thank", "great", "awesome", "شكرا", "تسلم", "ممتاز", "رائع"])) {
    return {
      html: isAr
        ? "العفو! لو احتجت أي تفاصيل تانية أو حابب تبدأ مشروعك، أنا هنا أو تقدر تكلم م. إبراهيم مباشرة على واتساب."
        : "You’re welcome! If you’d like any more details or want to kick off a project, I’m here — or reach Eng. Ibrahim directly on WhatsApp.",
      actions: [{ label: t.whatsappBtn, href: waLink }],
    };
  }

  return {
    html: t.fallback,
    actions: [{ label: t.whatsappBtn, href: waLink }],
  };
}

export function initChatbot(getLang) {
  const fab = document.getElementById("chat-fab");
  const panel = document.getElementById("chat-panel");
  const closeBtn = document.getElementById("chat-close-btn");
  const resetBtn = document.getElementById("chat-reset-btn");
  const messagesEl = document.getElementById("chat-messages");
  const suggestionsEl = document.getElementById("chat-suggestions");
  const form = document.getElementById("chat-input-form");
  const input = document.getElementById("chat-input");

  if (!fab || !panel || !messagesEl || !form || !input) return;

  let initializedLang = null;

  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const appendMessage = (role, html, actions = []) => {
    const bubble = document.createElement("div");
    bubble.className = `chat-msg ${role}`;
    bubble.innerHTML = html;

    if (actions.length) {
      const actionsWrap = document.createElement("div");
      actionsWrap.className = "chat-msg-actions";
      actions.forEach((act) => {
        if (act.href) {
          const a = document.createElement("a");
          a.className = "chat-action-btn";
          a.href = act.href;
          a.target = act.href.startsWith("mailto:") ? "_self" : "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = act.label;
          actionsWrap.appendChild(a);
        } else if (act.projectId) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "chat-action-btn";
          b.textContent = act.label;
          b.addEventListener("click", () => {
            if (typeof window.openPortfolioProject === "function") {
              window.openPortfolioProject(act.projectId);
            }
          });
          actionsWrap.appendChild(b);
        } else if (act.scroll) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "chat-action-btn";
          b.textContent = act.label;
          b.addEventListener("click", () => {
            toggleOpen(false);
            document.querySelector(act.scroll)?.scrollIntoView({ behavior: "smooth" });
          });
          actionsWrap.appendChild(b);
        }
      });
      bubble.appendChild(actionsWrap);
    }

    messagesEl.appendChild(bubble);
    scrollToBottom();
    return bubble;
  };

  const renderSuggestions = (lang) => {
    if (!suggestionsEl) return;
    suggestionsEl.innerHTML = "";
    UI_TEXT[lang].suggestions.forEach((text) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chat-chip";
      chip.textContent = text;
      chip.addEventListener("click", () => sendQuery(text));
      suggestionsEl.appendChild(chip);
    });
  };

  const syncLocale = (lang, forceReset = false) => {
    const t = UI_TEXT[lang];
    document.getElementById("chat-title").textContent = t.title;
    document.getElementById("chat-subtitle").textContent = t.subtitle;
    document.getElementById("chat-fab-label").textContent = t.fabLabel;
    input.placeholder = t.placeholder;
    renderSuggestions(lang);

    if (forceReset || initializedLang !== lang) {
      messagesEl.innerHTML = "";
      appendMessage("bot", t.greeting);
      initializedLang = lang;
    }
  };

  const sendQuery = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const lang = getLang();

    if (!panel.classList.contains("open")) {
      toggleOpen(true);
    }

    // Plain text user bubble (safe against XSS)
    const userBubble = document.createElement("div");
    userBubble.className = "chat-msg user";
    userBubble.textContent = trimmed;
    messagesEl.appendChild(userBubble);
    input.value = "";
    scrollToBottom();

    // Subtle typing indicator
    const typing = document.createElement("div");
    typing.className = "chat-msg bot";
    typing.innerHTML = `<span class="typing-dots" aria-label="Thinking"><span></span><span></span><span></span></span>`;
    messagesEl.appendChild(typing);
    scrollToBottom();

    window.setTimeout(() => {
      typing.remove();
      const reply = buildReply(trimmed, lang);
      appendMessage("bot", reply.html, reply.actions);
    }, 360);
  };

  const toggleOpen = (open) => {
    const shouldOpen = typeof open === "boolean" ? open : !panel.classList.contains("open");
    panel.classList.toggle("open", shouldOpen);
    panel.setAttribute("aria-hidden", String(!shouldOpen));
    fab.setAttribute("aria-expanded", String(shouldOpen));
    if (shouldOpen) {
      syncLocale(getLang(), false);
      window.setTimeout(() => input.focus(), 180);
    }
  };

  fab.addEventListener("click", () => toggleOpen());
  closeBtn?.addEventListener("click", () => toggleOpen(false));
  resetBtn?.addEventListener("click", () => syncLocale(getLang(), true));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendQuery(input.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) {
      toggleOpen(false);
    }
  });

  // Wire any external buttons or prompt chips that launch the AI assistant
  document.querySelectorAll("[data-open-chat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-chat-prompt");
      toggleOpen(true);
      if (preset) {
        sendQuery(preset);
      }
    });
  });

  // Expose helper for language toggle sync
  window.syncPortfolioChatbot = (lang) => syncLocale(lang, false);
  window.askPortfolioAI = (promptText) => sendQuery(promptText);

  syncLocale(getLang(), true);
}
