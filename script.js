/* ══════════════════════════════════════════════════════════
   BARAN AKMANOĞLU — Portfolio / Vanilla JS
   All animations, i18n, cursor, parallax, 3D tilt
   ══════════════════════════════════════════════════════════ */

// ── Content Dictionary ──────────────────────────────────
const content = {
  tr: {
    nav: { about: "Hakkımda", skills: "Yetenekler", experience: "Deneyim", projects: "Projeler", education: "Eğitim" },
    hero: {
      badge: "ÇALIŞMAYA HAZIR",
      name: "YUSUF BARAN AKMANOĞLU\u00A0",
      roles: ["Bilişim Teknisyeni", "Full-Stack Developer", "Siber Güvenlik Meraklısı"],
      contact: "İstanbul, Türkiye | 0544 686 56 38 | yusufbaran360@gmail.com",
      cta: "İletişim",
    },
    about: { title: "Hakkımda", label: "HAKKIMDA", text: "Hem donanım, ağ altyapısı ve sistem yönetimi gibi bilişim teknisyenliği alanlarında hem de Full-Stack yazılım geliştirme süreçlerinde pratik tecrübeye sahibim. C#, ASP.NET Core, Python ve React teknolojileriyle CRM panelleri, e-ticaret altyapıları ve mobil uygulamalar geliştirirken; siber güvenlik yetkinliklerimle sistemlerin güvenli çalışmasını sağlıyorum. TÜBİTAK projelerinde teknik arıza tespitinden yazılım mimarisi kurmaya kadar geniş bir yelpazede çözümler üretiyorum." },
    stats: { tubitak: "TÜBİTAK Bilim Fuarı", crm: "Ayda CRM Projesi Tamamlandı" },
    skills: {
      languagesLabel: "DİLLER & FRAMEWORKLER",
      toolsLabel: "ARAÇLAR & PLATFORMLAR",
      securityLabel: "SİBER GÜVENLİK",
      security: "Temel Güvenlik Testleri, Ağ Güvenliği, Sistem Analizi & Güvenlik Araçları",
      languages: "C#, ASP.NET Core, Python, React, Tailwind CSS, Java, HTML5/CSS3, JavaScript",
      tools: "Git, GitHub, MS SQL Server, Docker, VS Code, Antigravity, REST API",
    },
    experience: {
      title: "Deneyim",
      role: "Stajyer Developer",
      company: "AddressBooking",
      date: "Eylül 2025 – Haziran 2026",
      items: [
        "Temizlik şirketi için CRM paneli ve online randevu yönetim sistemine sahip dinamik site scriptini 1.5 ayda bağımsız tasarlayıp geliştirdim.",
        "Takı mağazası için uçtan uca online sipariş altyapısına ve ürün yönetim paneline sahip e-ticaret platformu kurdum.",
        "Android/iOS için bağımsız mobil uygulamalar geliştirdim (Play Store/App Store lansman sürecinde).",
        "Lise süresince özgün yazılımlarla TÜBİTAK bilim fuarlarında 2 kez kurumu temsil ettim.",
      ],
    },
    projects: {
      title: "Öne Çıkan Projeler",
      list: [
        { name: "CRM Panelli Randevu & Hizmet Portalı", description: "Temizlik şirketi için tam kapsamlı müşteri yönetimi, randevu takibi ve dinamik hizmet portalı.", tags: ["ASP.NET Core", "React", "SQL Server", "REST API"] },
        { name: "Online Sipariş & E-Ticaret Platformu", description: "Takı mağazası için uçtan uca sipariş altyapısı, ödeme entegrasyonu ve ürün yönetim paneli.", tags: ["C#", "React", "Tailwind CSS", "Docker"] },
        { name: "Çoklu Platform Mobil Uygulamalar", description: "Android ve iOS için bağımsız mobil uygulamalar, uygulama mağazası lansman süreçleri.", tags: ["React Native", "Java", "Mobile", "CI/CD"] },
      ],
    },
    education: {
      title: "Eğitim & Başarılar",
      label: "EĞİTİM",
      hs_school: "Üsküdar Ticaret Mesleki ve Teknik Anadolu Lisesi (Bilişim Teknolojileri)",
      hs_status: "Mezun",
      uni_school: "İstanbul Üniversitesi (Yönetim Bilişim Sistemleri)",
      uni_status: "Devam Ediyor",
      certsLabel: "SERTİFİKALAR",
      certs: ["Siber Güvenlik Sertifikası", "Adli Bilişim Sertifikası", "Etkili İletişim Sertifikası", "TÜBİTAK 4006 Katılım Sertifikası (2x)"],
    },
    footer: {
      cta: "Birlikte Çalışalım",
      desc: "Yeni projeler ve fırsatlar için her zaman açığım. Hadi konuşalım!",
      credit: "Tasarım & Geliştirme — Yusuf Baran Akmanoğlu © 2026",
    },
  },
  en: {
    nav: { about: "About", skills: "Skills", experience: "Experience", projects: "Projects", education: "Education" },
    hero: {
      badge: "AVAILABLE FOR WORK",
      name: "YUSUF BARAN AKMANOĞLU\u00A0",
      roles: ["IT Technician", "Full-Stack Developer", "Cyber Security Enthusiast"],
      contact: "Istanbul, Turkey | 0544 686 56 38 | yusufbaran360@gmail.com",
      cta: "Contact",
    },
    about: { title: "About Me", label: "ABOUT ME", text: "I have practical experience in IT hardware, network infrastructure, system administration, and Full-Stack software development. I build CRM panels, e-commerce platforms, and mobile apps using C#, ASP.NET Core, Python, and React, while ensuring system integrity with my cybersecurity skills. I have contributed to TÜBİTAK projects, delivering solutions ranging from technical troubleshooting to software architecture." },
    stats: { tubitak: "TÜBİTAK Science Fair", crm: "Months to Complete CRM" },
    skills: {
      languagesLabel: "LANGUAGES & FRAMEWORKS",
      toolsLabel: "TOOLS & PLATFORMS",
      securityLabel: "CYBER SECURITY",
      security: "Basic Security Testing, Network Security, System Analysis & Security Tools",
      languages: "C#, ASP.NET Core, Python, React, Tailwind CSS, Java, HTML5/CSS3, JavaScript",
      tools: "Git, GitHub, MS SQL Server, Docker, VS Code, Antigravity, REST API",
    },
    experience: {
      title: "Experience",
      role: "Intern Developer",
      company: "AddressBooking",
      date: "September 2025 – June 2026",
      items: [
        "Independently designed and developed a dynamic site with a CRM panel and appointment management system for a cleaning company in 1.5 months.",
        "Completed the end-to-end installation of an e-commerce platform with an online ordering system and product management panel for a jewelry store.",
        "Developing independent mobile applications for Android and iOS, currently managing the publishing process on Google Play and App Store.",
        "Represented my institution by presenting original software projects at TÜBİTAK science fairs twice.",
      ],
    },
    projects: {
      title: "Featured Projects",
      list: [
        { name: "Appointment & Service Portal with CRM", description: "Full-featured customer management, appointment tracking, and dynamic service portal for a cleaning company.", tags: ["ASP.NET Core", "React", "SQL Server", "REST API"] },
        { name: "Online Order & E-Commerce Platform", description: "End-to-end ordering infrastructure, payment integration, and product management panel for a jewelry store.", tags: ["C#", "React", "Tailwind CSS", "Docker"] },
        { name: "Cross-Platform Mobile Applications", description: "Independent mobile applications for Android and iOS, managing app store launch processes.", tags: ["React Native", "Java", "Mobile", "CI/CD"] },
      ],
    },
    education: {
      title: "Education & Awards",
      label: "EDUCATION",
      hs_school: "Uskudar Vocational and Technical Anatolian High School (IT)",
      hs_status: "Graduated",
      uni_school: "Istanbul University (Management Information Systems)",
      uni_status: "Ongoing",
      certsLabel: "CERTIFICATES",
      certs: ["Cyber Security Certificate", "Digital Forensics Certificate", "Effective Communication Certificate", "TÜBİTAK 4006 Participation Certificate (x2)"],
    },
    footer: {
      cta: "Let's Work Together",
      desc: "I'm always open to new projects and opportunities. Let's talk!",
      credit: "Design & Development — Yusuf Baran Akmanoğlu © 2026",
    },
  },
};

const skillIcons = {
  "C#": "⚡", "ASP.NET Core": "🔷", Python: "🐍", React: "⚛️",
  "Tailwind CSS": "🎨", Java: "☕", "HTML5/CSS3": "🌐", JavaScript: "📜",
  Git: "📦", GitHub: "🐙", "MS SQL Server": "🗄️", Docker: "🐳",
  "VS Code": "💻", Antigravity: "🚀", "REST API": "🔗",
};

const projectIcons = ["🖥️", "🛒", "📱"];
const projectColorClasses = ["blue", "green", "purple"];

// ── State ───────────────────────────────────────────────
let lang = "tr";
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let ringX = 0, ringY = 0;

// ══════════════════════════════════════════════════════════
// PRELOADER
// ══════════════════════════════════════════════════════════
function initPreloader() {
  const lines = ["tl-1", "tl-2", "tl-3", "tl-4", "tl-5"];
  const delays = [0, 400, 800, 1200, 1600];

  lines.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.classList.add("visible");
    }, delays[i]);
  });

  // Loading bar
  requestAnimationFrame(() => {
    const bar = document.getElementById("loading-bar-fill");
    if (bar) bar.style.width = "100%";
  });

  // Exit
  setTimeout(() => {
    const preloader = document.getElementById("preloader");
    if (preloader) preloader.classList.add("hide");
  }, 2200);

  setTimeout(() => {
    const preloader = document.getElementById("preloader");
    if (preloader) preloader.style.display = "none";
  }, 2800);
}

// ══════════════════════════════════════════════════════════
// CUSTOM CURSOR
// ══════════════════════════════════════════════════════════
function initCursor() {
  if (window.innerWidth <= 768 || "ontouchstart" in window) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Hover detection
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("a, button, [data-magnetic], [data-hover]");
    if (t) {
      dot.classList.add("hovering");
      ring.classList.add("hovering");
    }
  });

  document.addEventListener("mouseout", (e) => {
    const t = e.target.closest("a, button, [data-magnetic], [data-hover]");
    if (t) {
      dot.classList.remove("hovering");
      ring.classList.remove("hovering");
    }
  });

  // Smooth follow with spring-like interpolation
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    ringX += (mouseX - ringX) * 0.08;
    ringY += (mouseY - ringY) * 0.08;

    dot.style.left = cursorX + "px";
    dot.style.top = cursorY + "px";
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";

    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

// ══════════════════════════════════════════════════════════
// TYPING EFFECT
// ══════════════════════════════════════════════════════════
let typedEl, typedText = "", typedStringIndex = 0, typedCharIndex = 0, isDeleting = false;

function initTyping() {
  typedEl = document.getElementById("hero-typed");
  typeStep();
}

function typeStep() {
  const roles = content[lang].hero.roles;
  const current = roles[typedStringIndex % roles.length];

  if (!isDeleting) {
    typedText = current.slice(0, typedCharIndex + 1);
    typedCharIndex++;
    if (typedCharIndex === current.length) {
      setTimeout(() => { isDeleting = true; typeStep(); }, 2000);
      return;
    }
  } else {
    typedText = current.slice(0, typedCharIndex - 1);
    typedCharIndex--;
    if (typedCharIndex <= 0) {
      typedCharIndex = 0;
      isDeleting = false;
      typedStringIndex = (typedStringIndex + 1) % roles.length;
    }
  }

  if (typedEl) typedEl.textContent = typedText;
  setTimeout(typeStep, isDeleting ? 40 : 80);
}

// ══════════════════════════════════════════════════════════
// PARALLAX (Hero)
// ══════════════════════════════════════════════════════════
function initParallax() {
  const hero = document.getElementById("hero");
  const grid = document.getElementById("hero-grid");
  const shape1 = document.getElementById("hero-shape-1");
  const shape2 = document.getElementById("hero-shape-2");

  if (!hero) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const cx = e.clientX - rect.left - rect.width / 2;
    const cy = e.clientY - rect.top - rect.height / 2;

    const gx = (cx / rect.width) * 30;
    const gy = (cy / rect.height) * 30;

    if (grid) grid.style.transform = `translate(${gx}px, ${gy}px)`;
    if (shape1) shape1.style.transform = `translate(${-gx * 0.7}px, ${-gy * 0.7}px)`;
    if (shape2) shape2.style.transform = `translate(${gx * 0.8}px, ${gy * 0.8}px)`;
  });
}

// ══════════════════════════════════════════════════════════
// MAGNETIC BUTTONS
// ══════════════════════════════════════════════════════════
function initMagnetic() {
  const els = document.querySelectorAll("[data-magnetic]");
  els.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0, 0)";
      el.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
      setTimeout(() => { el.style.transition = ""; }, 400);
    });
  });
}

// ══════════════════════════════════════════════════════════
// 3D TILT (Project Cards)
// ══════════════════════════════════════════════════════════
function initTilt() {
  const wrappers = document.querySelectorAll(".project-card-wrapper");
  wrappers.forEach((wrapper) => {
    const card = wrapper.querySelector(".project-card");
    if (!card) return;

    wrapper.addEventListener("mousemove", (e) => {
      const rect = wrapper.getBoundingClientRect();
      const cx = e.clientX - rect.left - rect.width / 2;
      const cy = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(cy / rect.height) * 15;
      const rotateY = (cx / rect.width) * 15;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    wrapper.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
      card.style.transition = "transform 0.5s ease";
      setTimeout(() => { card.style.transition = "transform 0.15s ease-out"; }, 500);
    });
  });
}

// ══════════════════════════════════════════════════════════
// SCROLL REVEAL
// ══════════════════════════════════════════════════════════
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "-60px" }
  );

  document.querySelectorAll(".reveal, .reveal-scale, .reveal-left, .reveal-right").forEach((el) => {
    observer.observe(el);
  });

  // Timeline line
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  const tl = document.getElementById("timeline-line");
  if (tl) timelineObserver.observe(tl);
}

// ══════════════════════════════════════════════════════════
// NAVBAR SCROLL
// ══════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // Mobile menu
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    menu.classList.toggle("open");
  });

  // Close mobile menu on link click
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      btn.classList.remove("open");
      menu.classList.remove("open");
    });
  });
}

// ══════════════════════════════════════════════════════════
// DYNAMIC CONTENT RENDERING
// ══════════════════════════════════════════════════════════
function renderSkillTags() {
  const t = content[lang];

  // Languages
  const langContainer = document.getElementById("skill-languages");
  if (langContainer) {
    langContainer.innerHTML = t.skills.languages.split(", ").map((s) => {
      const icon = skillIcons[s.trim()] || "•";
      return `<span class="skill-tag skill-tag-blue"><span class="skill-tag-emoji">${icon}</span>${s.trim()}</span>`;
    }).join("");
  }

  // Tools
  const toolContainer = document.getElementById("skill-tools");
  if (toolContainer) {
    toolContainer.innerHTML = t.skills.tools.split(", ").map((s) => {
      const icon = skillIcons[s.trim()] || "•";
      return `<span class="skill-tag skill-tag-green"><span class="skill-tag-emoji">${icon}</span>${s.trim()}</span>`;
    }).join("");
  }
}

function renderExperienceItems() {
  const t = content[lang];
  const container = document.getElementById("experience-items");
  if (!container) return;

  container.innerHTML = t.experience.items.map((item, i) => `
    <div class="timeline-item reveal stagger-${i + 1}">
      <div class="timeline-item-dot"></div>
      <p class="timeline-item-text" data-i18n-key="experience.items.${i}">${item}</p>
    </div>
  `).join("");
}

function renderProjects() {
  const t = content[lang];
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = t.projects.list.map((project, i) => {
    const color = projectColorClasses[i];
    const icon = projectIcons[i];
    const bottomLine = i === 0
      ? "linear-gradient(to right, transparent, rgba(0,212,255,0.5), transparent)"
      : i === 1
        ? "linear-gradient(to right, transparent, rgba(57,255,20,0.5), transparent)"
        : "linear-gradient(to right, transparent, rgba(168,85,247,0.5), transparent)";

    return `
      <div class="project-card-wrapper reveal-scale stagger-${i + 1}">
        <div class="project-card glass project-card-${color}">
          <div class="project-orb"></div>
          <div class="project-card-inner">
            <div class="project-top">
              <span class="project-icon">${icon}</span>
              <span class="project-num">0${i + 1}</span>
            </div>
            <h3 class="project-name" data-i18n-key="projects.list.${i}.name">${project.name}</h3>
            <p class="project-desc" data-i18n-key="projects.list.${i}.description">${project.description}</p>
            <div class="project-tags">
              ${project.tags.map((tag) => `<span class="project-tag project-tag-${color}">${tag}</span>`).join("")}
            </div>
          </div>
          <div class="project-bottom-line" style="background: ${bottomLine};"></div>
        </div>
      </div>
    `;
  }).join("");
}

function renderCerts() {
  const t = content[lang];
  const container = document.getElementById("cert-list");
  if (!container) return;

  container.innerHTML = t.education.certs.map((cert, i) => `
    <div class="cert-item">
      <div class="cert-num">${i + 1}</div>
      <span class="cert-text" data-i18n-key="education.certs.${i}">${cert}</span>
    </div>
  `).join("");
}

function renderAllDynamic() {
  renderSkillTags();
  renderExperienceItems();
  renderProjects();
  renderCerts();
}

// ══════════════════════════════════════════════════════════
// LANGUAGE SWITCHING
// ══════════════════════════════════════════════════════════
function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, key) => acc && acc[key], obj);
}

function switchLanguage(newLang) {
  if (newLang === lang) return;
  lang = newLang;

  const t = content[lang];
  const toggle = document.getElementById("lang-toggle");
  toggle.setAttribute("data-lang", lang);

  // Add switching class to all translatable text elements for animation
  const switchableSelectors = [
    ".section-title", ".hero-name", ".hero-contact",
    ".about-text", ".stat-label", ".card-label-text",
    ".security-text", ".timeline-role", ".timeline-date",
    ".project-name", ".project-desc", ".edu-school",
    ".cert-text", ".timeline-item-text"
  ];

  const switchables = document.querySelectorAll(switchableSelectors.join(", "));
  switchables.forEach((el) => el.classList.add("switching"));

  // After animation out, update text
  setTimeout(() => {
    // Update all [data-i18n] elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getNestedValue(t, key);
      if (value !== undefined) el.textContent = value;
    });

    // Re-render dynamic content
    renderAllDynamic();

    // Reset typing effect for new language roles
    typedStringIndex = 0;
    typedCharIndex = 0;
    isDeleting = false;

    // Remove switching class
    setTimeout(() => {
      document.querySelectorAll(".switching").forEach((el) => el.classList.remove("switching"));

      // Re-init scroll reveal for new elements
      initScrollReveal();
      initTilt();
      initMagnetic();
    }, 50);
  }, 300);
}

function initLanguageToggle() {
  const toggle = document.getElementById("lang-toggle");
  toggle.addEventListener("click", () => {
    const newLang = lang === "tr" ? "en" : "tr";
    switchLanguage(newLang);
  });
}

// ══════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  // Render dynamic content first
  renderAllDynamic();

  // Init systems
  initPreloader();
  initCursor();
  initTyping();
  initParallax();
  initNavbar();
  initLanguageToggle();

  // Delayed inits (after preloader)
  setTimeout(() => {
    initScrollReveal();
    initMagnetic();
    initTilt();
  }, 2800);
});
