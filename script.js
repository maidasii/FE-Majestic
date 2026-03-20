const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

if (window.lucide) {
  window.lucide.createIcons({ attrs: { "stroke-width": 1.5 } });
}

const state = {
  billing: "monthly",
  currentStep: 1,
  selectedPlan: "komfort",
  slugEdited: false,
};

const featureContent = {
  invoice: {
    title: "Rechnungen & Lieferscheine",
    text: "Auto-Nummerierung, mehrere Steuersätze und individuelle Zahlungsbedingungen.",
    tone: "linear-gradient(120deg, rgba(30,58,138,0.22), rgba(59,130,246,0.28))",
  },
  customers: {
    title: "Kundenverwaltung",
    text: "Alle Kontakte zentral mit Umsatzhistorie, Ansprechpartnern und Leitweg-ID.",
    tone: "linear-gradient(120deg, rgba(59,130,246,0.24), rgba(16,185,129,0.26))",
  },
  products: {
    title: "Produktkatalog",
    text: "Artikel, Einheiten, Gebindegrößen und schneller Import aus Excel-Dateien.",
    tone: "linear-gradient(120deg, rgba(16,185,129,0.26), rgba(45,212,191,0.2))",
  },
  xrechnung: {
    title: "XRechnung & ZUGFeRD",
    text: "UBL 2.1, PDF/A-3 und revisionssichere Archivierung für den deutschen Markt.",
    tone: "linear-gradient(120deg, rgba(30,58,138,0.24), rgba(245,158,11,0.24))",
  },
  mahnung: {
    title: "Mahnwesen",
    text: "Automatisierte Eskalation in 3 Stufen mit PDF- und E-Mail-Versand.",
    tone: "linear-gradient(120deg, rgba(245,158,11,0.22), rgba(251,146,60,0.22))",
  },
  ai: {
    title: "KI-Bestellassistent",
    text: "Natürliche Spracheingabe wandelt Bestellungen direkt in Dokumente um.",
    tone: "linear-gradient(120deg, rgba(16,185,129,0.26), rgba(59,130,246,0.24))",
  },
  analytics: {
    title: "Dashboard & Auswertungen",
    text: "Monatsvergleich, Trends und offene Posten auf einen Blick.",
    tone: "linear-gradient(120deg, rgba(99,102,241,0.25), rgba(59,130,246,0.25))",
  },
  datev: {
    title: "DATEV-Export",
    text: "SKR03-konforme CSV-Exporte für reibungslose Steuerberater-Prozesse.",
    tone: "linear-gradient(120deg, rgba(30,58,138,0.2), rgba(148,163,184,0.28))",
  },
  passport: {
    title: "EU-Pflanzenpässe",
    text: "VO 2016/2031 inklusive Felder A-D direkt auf Rechnungen/Lieferscheinen.",
    tone: "linear-gradient(120deg, rgba(34,197,94,0.26), rgba(16,185,129,0.26))",
  },
  mail: {
    title: "E-Mail-Versand",
    text: "Dokumente direkt aus Majestic mit Firmenadresse und Historie verschicken.",
    tone: "linear-gradient(120deg, rgba(59,130,246,0.22), rgba(14,116,144,0.25))",
  },
  templates: {
    title: "Dokumentvorlagen",
    text: "Branding mit Logo, Farben, Schrift und Spalten exakt auf Ihre Marke abgestimmt.",
    tone: "linear-gradient(120deg, rgba(245,158,11,0.22), rgba(59,130,246,0.24))",
  },
  backup: {
    title: "Backup & Datenexport",
    text: "Komplettes JSON-Backup jederzeit abrufbar für volle Datenkontrolle.",
    tone: "linear-gradient(120deg, rgba(15,23,42,0.2), rgba(59,130,246,0.24))",
  },
};

const industryContent = {
  gartenbau: {
    title: "Gartenbau",
    text: "Speziell für Gärtnereien, Baumschulen und Saatguthandel mit EU-Pflanzenpässen, botanischen Namen und Rückverfolgung.",
    tone: "green",
  },
  handel: {
    title: "Handel",
    text: "Artikelverwaltung mit Gebindegrößen, schnelle Rechnungserstellung und vollständige Kundenhistorie.",
    tone: "blue",
  },
  handwerk: {
    title: "Handwerk",
    text: "Stundenbasierte Abrechnung, Lieferscheine und XRechnung für Behördenaufträge.",
    tone: "amber",
  },
  dienst: {
    title: "Dienstleistung",
    text: "Flexible Positionserfassung mit individuellen Zahlungsbedingungen und E-Mail-Kommunikation.",
    tone: "slate",
  },
  gastro: {
    title: "Gastronomie",
    text: "Mehrere MwSt-Sätze (19%/7%), schneller Produktkatalog und saubere Positionsrechnungen.",
    tone: "orange",
  },
  sonstige: {
    title: "Sonstige",
    text: "Universelle Rechnungsstellung mit anpassbaren Vorlagen und vollem Funktionsumfang.",
    tone: "violet",
  },
};

function initMobileNav() {
  const btn = $("#mobileMenuBtn");
  const drawer = $("#navDrawer");
  if (!btn || !drawer) return;
  btn.addEventListener("click", () => drawer.classList.toggle("open"));
  $$("a", drawer).forEach((link) =>
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
    })
  );
}

function initReveals() {
  const revealEls = $$(".reveal");
  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 8) * 100}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initCounters() {
  const counters = $$(".counter");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const duration = 1100;
        const start = performance.now();
        const from = 0;

        const tick = (ts) => {
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(from + (target - from) * eased);
          el.textContent = `${value}+`;
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initHeroMockupRotation() {
  const screens = $$(".mockup-screen");
  if (!screens.length) return;
  let idx = 0;
  setInterval(() => {
    screens[idx].classList.remove("active");
    idx = (idx + 1) % screens.length;
    screens[idx].classList.add("active");
  }, 3200);
}

function initTilt() {
  const tilt = $(".tilt");
  if (!tilt) return;
  tilt.addEventListener("mousemove", (e) => {
    const rect = tilt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tilt.style.transform = `rotateX(${7 - y * 8}deg) rotateY(${-8 + x * 10}deg)`;
  });
  tilt.addEventListener("mouseleave", () => {
    tilt.style.transform = "rotateX(8deg) rotateY(-8deg)";
  });
}

function initFeaturePreview() {
  const cards = $$(".feature-card");
  const preview = $("#featurePreview");
  if (!cards.length || !preview) return;

  const title = $("h3", preview);
  const text = $("p", preview);
  const head = $(".preview-head", preview);

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => setFeature(card));
    card.addEventListener("click", () => setFeature(card));
  });

  function setFeature(card) {
    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    const key = card.dataset.feature;
    const data = featureContent[key];
    if (!data) return;
    title.textContent = data.title;
    text.textContent = data.text;
    head.style.background = data.tone;
  }
}

function initIndustryTabs() {
  const tabs = $$(".industry-tab");
  const panel = $("#industryPanel");
  if (!tabs.length || !panel) return;
  const title = $("h3", panel);
  const text = $("p", panel);
  const head = $(".preview-head", panel);

  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const content = industryContent[tab.dataset.industry];
      if (!content) return;
      title.textContent = content.title;
      text.textContent = content.text;
      head.style.background = getIndustryGradient(content.tone);
    })
  );
}

function getIndustryGradient(tone) {
  const tones = {
    green: "linear-gradient(120deg, rgba(16,185,129,0.35), rgba(74,222,128,0.2))",
    blue: "linear-gradient(120deg, rgba(30,58,138,0.34), rgba(59,130,246,0.24))",
    amber: "linear-gradient(120deg, rgba(245,158,11,0.34), rgba(251,146,60,0.25))",
    slate: "linear-gradient(120deg, rgba(15,23,42,0.28), rgba(100,116,139,0.2))",
    orange: "linear-gradient(120deg, rgba(249,115,22,0.34), rgba(245,158,11,0.22))",
    violet: "linear-gradient(120deg, rgba(124,58,237,0.3), rgba(59,130,246,0.2))",
  };
  return tones[tone] || tones.blue;
}

function initPricingToggle() {
  const toggle = $("#billingToggle");
  const buttons = $$("button", toggle);
  const prices = $$("[data-monthly][data-yearly]");
  if (!toggle || !buttons.length) return;

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      state.billing = btn.dataset.interval;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      toggle.classList.toggle("yearly", state.billing === "yearly");
      prices.forEach((price) => {
        const value = state.billing === "monthly" ? price.dataset.monthly : price.dataset.yearly;
        price.textContent = value;
      });
      $$(".annual-note").forEach((note) => {
        note.style.opacity = state.billing === "yearly" ? "1" : "0.7";
      });
    })
  );
}

function initFaq() {
  const items = $$(".faq-item");
  items.forEach((item) => {
    const q = $(".faq-question", item);
    q.addEventListener("click", () => {
      items.forEach((it) => it.classList.remove("open"));
      item.classList.add("open");
    });
  });
}

function initModal() {
  const modal = $("#registerModal");
  const openBtns = $$(".open-modal");
  const closeBtn = $("#modalClose");
  const prev = $("#prevStep");
  const next = $("#nextStep");
  const checkout = $("#checkoutBtn");
  const steps = $$(".form-step");
  const form = $("#registerForm");
  const progressFill = $("#progressFill");
  const progressLabel = $("#progressLabel");
  const slugInput = $("#slugInput");
  const emailInput = $("#emailInput");
  const slugStatus = $("#slugStatus");
  const emailStatus = $("#emailStatus");
  const domainPreview = $("#domainPreview");
  const nameInput = $('input[name="name"]');
  const planInputs = $$('input[name="plan"]');

  if (!modal || !form) return;

  const open = (preferredPlan) => {
    if (preferredPlan) {
      state.selectedPlan = preferredPlan;
      planInputs.forEach((input) => {
        input.checked = input.value === preferredPlan;
      });
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    state.currentStep = 1;
    syncModalStep();
  };

  const close = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan || state.selectedPlan;
      open(plan);
    });
  });

  closeBtn?.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) close();
  });

  planInputs.forEach((input) =>
    input.addEventListener("change", () => {
      state.selectedPlan = input.value;
    })
  );

  nameInput?.addEventListener("input", () => {
    if (state.slugEdited) return;
    const slug = toSlug(nameInput.value || "");
    slugInput.value = slug;
    updateDomainPreview(slug);
    maybeCheckSlug(slug);
  });

  slugInput?.addEventListener("input", () => {
    state.slugEdited = true;
    const slug = toSlug(slugInput.value || "");
    slugInput.value = slug;
    updateDomainPreview(slug);
    maybeCheckSlug(slug);
  });

  emailInput?.addEventListener("input", () => {
    maybeCheckEmail(emailInput.value.trim());
  });

  prev?.addEventListener("click", () => {
    state.currentStep = Math.max(1, state.currentStep - 1);
    syncModalStep();
  });

  next?.addEventListener("click", async () => {
    const ok = await validateStep(state.currentStep);
    if (!ok) return;
    state.currentStep = Math.min(4, state.currentStep + 1);
    syncModalStep();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ok = await validateStep(4);
    if (!ok) return;
    checkout.disabled = true;
    checkout.textContent = "Weiterleitung...";
    const payload = collectPayload(form);

    try {
      const res = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;
      } else {
        window.location.href = `https://${payload.slug}.majestic-ib.com/login?setup=success`;
      }
    } catch (_err) {
      window.location.href = `https://${payload.slug}.majestic-ib.com/login?setup=success`;
    } finally {
      checkout.disabled = false;
      checkout.textContent = "Zu Stripe Checkout";
    }
  });

  function syncModalStep() {
    steps.forEach((step, idx) => {
      step.classList.toggle("active", idx + 1 === state.currentStep);
    });
    progressFill.style.width = `${(state.currentStep / 4) * 100}%`;
    progressLabel.textContent = `Schritt ${state.currentStep} von 4`;
    prev.style.visibility = state.currentStep === 1 ? "hidden" : "visible";
    next.style.display = state.currentStep < 4 ? "inline-flex" : "none";
    checkout.style.display = state.currentStep === 4 ? "inline-flex" : "none";
  }

  function updateDomainPreview(slug) {
    domainPreview.textContent = `${slug || "ihre-firma"}.majestic-ib.com`;
  }

  async function validateStep(step) {
    if (step === 2) {
      if (!nameInput.value.trim() || !slugInput.value.trim()) return false;
      const available = await checkSlug(slugInput.value.trim());
      return available;
    }
    if (step === 3) {
      if (!emailInput.value.trim()) return false;
      return checkEmail(emailInput.value.trim());
    }
    return true;
  }

  const maybeCheckSlug = debounce(async (slug) => checkSlug(slug), 450);
  const maybeCheckEmail = debounce(async (email) => checkEmail(email), 450);

  async function checkSlug(slug) {
    if (!slug) return false;
    slugStatus.textContent = "Prüfe Verfügbarkeit...";
    try {
      const res = await fetch("/api/check-slug", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      const available = Boolean(data?.available ?? true);
      slugStatus.textContent = available ? "Slug ist verfügbar." : "Slug ist leider bereits vergeben.";
      slugStatus.style.color = available ? "#059669" : "#dc2626";
      return available;
    } catch (_err) {
      slugStatus.textContent = "API nicht erreichbar. Slug wird später erneut geprüft.";
      slugStatus.style.color = "#64748b";
      return true;
    }
  }

  async function checkEmail(email) {
    if (!email) return false;
    emailStatus.textContent = "Prüfe E-Mail...";
    try {
      const res = await fetch("/api/check-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      const available = Boolean(data?.available ?? true);
      emailStatus.textContent = available ? "E-Mail kann verwendet werden." : "E-Mail wird bereits genutzt.";
      emailStatus.style.color = available ? "#059669" : "#dc2626";
      return available;
    } catch (_err) {
      emailStatus.textContent = "API nicht erreichbar. E-Mail wird beim Checkout geprüft.";
      emailStatus.style.color = "#64748b";
      return true;
    }
  }
}

function collectPayload(form) {
  const fd = new FormData(form);
  return {
    slug: String(fd.get("slug") || ""),
    email: String(fd.get("email") || ""),
    name: String(fd.get("name") || ""),
    plan: String(fd.get("plan") || "komfort"),
    industry: String(fd.get("industry") || "Gartenbau"),
    interval: String(fd.get("interval") || "monthly"),
  };
}

function toSlug(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function debounce(fn, delay) {
  let t = null;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

initMobileNav();
initReveals();
initCounters();
initHeroMockupRotation();
initTilt();
initFeaturePreview();
initIndustryTabs();
initPricingToggle();
initFaq();
initModal();
