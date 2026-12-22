import { inject } from "@vercel/analytics";

// Initialize Vercel Web Analytics
inject();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const trackAnalyticsEvent = (name, params = {}) => {
  if (!name) return;
  const eventParams = { ...params, transport_type: "beacon" };
  if (typeof window.gtag === "function") {
    window.gtag("event", name, eventParams);
    return;
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...eventParams });
  }
};

const bindAnalyticsClickTracking = () => {
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[data-analytics-event], button[data-analytics-event]");
    if (!anchor || !document.body.contains(anchor)) return;

    const eventName = anchor.dataset.analyticsEvent;
    if (!eventName) return;

    const eventCategory = eventName.startsWith("booking_")
      ? "booking"
      : eventName.startsWith("contact_")
        ? "contact"
        : "engagement";

    trackAnalyticsEvent(eventName, {
      event_category: eventCategory,
      event_label: anchor.dataset.analyticsLabel || "tracked_link",
      link_location: anchor.dataset.analyticsLocation || "unknown",
      link_url: anchor.getAttribute("href") || "",
      link_text: anchor.textContent?.trim() || "",
    });
  });
};
bindAnalyticsClickTracking();

const trackContactError = (type, details = {}) => {
  trackAnalyticsEvent("contact_form_validation_error", {
    event_category: "contact",
    error_type: type,
    ...details,
  });
};

for (const line of document.querySelectorAll("[data-photo-line]")) {
  const rail = line.querySelector(".photo-rail");
  const items = [...line.querySelectorAll("[data-gallery-item]")];
  const status = line.querySelector("[data-gallery-status]");
  const previous = line.querySelector("[data-gallery-prev]");
  const next = line.querySelector("[data-gallery-next]");
  let activeIndex = 0;

  const setActive = (index, announce = false) => {
    activeIndex = Math.max(0, Math.min(items.length - 1, index));
    items.forEach((item, itemIndex) => item.classList.toggle("is-active", itemIndex === activeIndex));
    if (announce && status) {
      const caption = items[activeIndex].querySelector("figcaption")?.textContent.trim() ?? "Photograph";
      status.textContent = `Photograph ${activeIndex + 1} of ${items.length}: ${caption}`;
    }
  };

  const moveTo = (index) => {
    setActive(index, true);
    items[activeIndex].scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest", inline: "center" });
  };

  previous?.addEventListener("click", () => moveTo(activeIndex - 1));
  next?.addEventListener("click", () => moveTo(activeIndex + 1));
  rail.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); moveTo(activeIndex - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); moveTo(activeIndex + 1); }
    if (event.key === "Home") { event.preventDefault(); moveTo(0); }
    if (event.key === "End") { event.preventDefault(); moveTo(items.length - 1); }
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(items.indexOf(visible.target));
    }, { root: rail, threshold: [0.45, 0.65, 0.8] });
    items.forEach((item) => observer.observe(item));
  } else {
    setActive(0);
  }

  let pointerId = null;
  let startX = 0;
  let startScroll = 0;
  let dragged = false;
  rail.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startScroll = rail.scrollLeft;
    dragged = false;
    rail.setPointerCapture(pointerId);
  });
  rail.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointerId) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 5) dragged = true;
    if (dragged) rail.scrollLeft = startScroll - delta;
  });
  rail.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointerId) return;
    rail.releasePointerCapture(pointerId);
    pointerId = null;
  });
  rail.addEventListener("click", (event) => { if (dragged) event.preventDefault(); }, true);
  setActive(0);
}

const guestyTarget = document.querySelector("[data-guesty-widget]");
if (guestyTarget) {
  let requested = false;
  const loadGuesty = () => {
    if (requested) return;
    requested = true;
    guestyTarget.dataset.state = "loading";
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "https://s3.amazonaws.com/guesty-frontend-production/search-bar-production.css";
    document.head.append(stylesheet);

    const script = document.createElement("script");
    script.src = "https://s3.amazonaws.com/guesty-frontend-production/search-bar-production.js";
    script.async = true;
    script.addEventListener("load", async () => {
      try {
        await window.GuestySearchBarWidget?.create({ rootElementID: "search-widget_IO312PWQ", siteUrl: "jtaylormade.guestybookings.com", color: "#ff6a52" });
        guestyTarget.dataset.state = "loaded";
      } catch (error) {
        guestyTarget.dataset.state = "failed";
        console.warn("Guesty widget unavailable; the direct booking link remains active.", error);
      }
    });
    script.addEventListener("error", () => { guestyTarget.dataset.state = "failed"; });
    document.head.append(script);
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      loadGuesty();
      observer.disconnect();
    }
  }, { rootMargin: "600px 0px" });
  observer.observe(guestyTarget);
  if (location.hash === "#booking") loadGuesty();
}


// Header: glass once the page starts moving
const header = document.querySelector("[data-header]");
if (header) {
  const setHeader = () => header.classList.toggle("is-scrolled", scrollY > 24);
  addEventListener("scroll", setHeader, { passive: true });
  setHeader();
}

// Reveal on scroll
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add("io-visible"); io.unobserve(entry.target); }
    }
  }, { rootMargin: "0px 0px -8%" });
  for (const el of reveals) { el.classList.add("io-pending"); io.observe(el); }
}

// Front-End JSON Database Helper
const DB_KEY = "guesty_contact_db";
window.getContactSubmissions = () => {
  try {
    return JSON.parse(localStorage.getItem(DB_KEY) || "[]");
  } catch (err) {
    console.warn("Could not read contact database:", err);
    return [];
  }
};

const saveSubmissionToDatabase = (entry) => {
  const currentDB = window.getContactSubmissions();
  currentDB.push(entry);
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(currentDB));
  } catch (err) {
    console.warn("Could not write to contact database:", err);
  }
};

// Guestbook preview: entries stay in memory and are never persisted.
const guestbookForm = document.querySelector("[data-guestbook-form]");
if (guestbookForm) {
  const messageInput = guestbookForm.elements.message;
  const messageCount = document.querySelector("[data-guestbook-count]");
  const notesList = document.querySelector("[data-guestbook-list]");
  const emptyState = document.querySelector("[data-guestbook-empty]");
  const status = document.querySelector("[data-guestbook-status]");

  messageInput.addEventListener("input", () => {
    messageCount.textContent = `${messageInput.value.length} / ${messageInput.maxLength}`;
  });

  guestbookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!guestbookForm.reportValidity()) return;

    const name = guestbookForm.elements.name.value.trim();
    const message = messageInput.value.trim();
    if (!name || !message) return;

    const entry = document.createElement("li");
    entry.className = "guestbook-entry";
    const note = document.createElement("p");
    note.textContent = message;
    const footer = document.createElement("footer");
    const signature = document.createElement("strong");
    signature.textContent = name;
    const date = document.createElement("time");
    date.dateTime = new Date().toISOString();
    date.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date());
    footer.append(signature, date);
    entry.append(note, footer);
    notesList.prepend(entry);
    emptyState.hidden = true;
    status.textContent = "Added to this preview. It will disappear when the page is refreshed.";
    guestbookForm.reset();
    messageCount.textContent = `0 / ${messageInput.maxLength}`;
    guestbookForm.elements.name.focus();
  });
}

// Contact Form & Security Captcha Handling
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const captchaQuestion = document.getElementById("captcha-question");
  const captchaInput = document.getElementById("contact-captcha");
  const statusBanner = document.getElementById("form-status");

  let num1 = Math.floor(Math.random() * 8) + 2;
  let num2 = Math.floor(Math.random() * 8) + 1;
  let expectedAnswer = num1 + num2;

  if (captchaQuestion) {
    captchaQuestion.textContent = `${num1} + ${num2} = ?`;
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const captchaValue = parseInt((formData.get("captcha") || "").toString().trim(), 10);

    if (captchaValue !== expectedAnswer) {
      trackContactError("captcha_mismatch", { event_label: "captcha_invalid", link_text: "contact_form" });
      statusBanner.className = "form-status error";
      statusBanner.textContent = "Security Challenge Incorrect: Please double check your math answer.";
      captchaInput.focus();
      return;
    }

    if (!contactForm.checkValidity()) {
      trackContactError("validation_failed", { event_label: "required_fields" });
      statusBanner.className = "form-status error";
      statusBanner.textContent = "Please fill out all required fields with valid values.";
      return;
    }

    const submissionEntry = {
      id: "sub_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toISOString(),
      name: (formData.get("name") || "").toString().trim(),
      email: (formData.get("email") || "").toString().trim(),
      phone: (formData.get("phone") || "").toString().trim(),
      message: (formData.get("message") || "").toString().trim(),
    };

    saveSubmissionToDatabase(submissionEntry);

    statusBanner.className = "form-status success";
    statusBanner.textContent = "Thank you! Your message has been saved to our database and submitted successfully.";
    trackAnalyticsEvent("contact_form_submit", { event_category: "contact", event_label: "success" });
    contactForm.reset();

    // Generate new captcha for security
    num1 = Math.floor(Math.random() * 8) + 2;
    num2 = Math.floor(Math.random() * 8) + 1;
    expectedAnswer = num1 + num2;
    if (captchaQuestion) captchaQuestion.textContent = `${num1} + ${num2} = ?`;
  });
}
