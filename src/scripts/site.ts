/* ==========================================================================
   Second Alarm — Interactive Pub Behavior (TypeScript)
   4608 Williamson Rd, Roanoke, VA 24012 · (540) 366-2391
   ========================================================================== */

const PUB_PHONE_E164 = "+15403662391";

// Daily 12:00 PM (720 mins) to 12:00 AM midnight (1440 mins) in America/New_York
const HOURS: Record<number, [number, number]> = {
  0: [12 * 60, 24 * 60], // Sunday
  1: [12 * 60, 24 * 60], // Monday
  2: [12 * 60, 24 * 60], // Tuesday
  3: [12 * 60, 24 * 60], // Wednesday
  4: [12 * 60, 24 * 60], // Thursday
  5: [12 * 60, 24 * 60], // Friday
  6: [12 * 60, 24 * 60], // Saturday
};

export function initSite(): void {
  function formatMinutes(totalMins: number): string {
    if (totalMins === 24 * 60 || totalMins === 0) return "12:00 AM";
    const h24 = Math.floor(totalMins / 60) % 24;
    const m = totalMins % 60;
    const suffix = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function getRoanokeClock(): { day: number; mins: number } {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);

      const map: Record<string, string> = {};
      parts.forEach((p) => {
        map[p.type] = p.value;
      });

      const dayLookup: Record<string, number> = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
      };

      const day = dayLookup[map.weekday] ?? now.getDay();
      const hour = Number(map.hour) % 24;
      const minute = Number(map.minute);
      return { day, mins: hour * 60 + minute };
    } catch {
      const now = new Date();
      return { day: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function updateOpenStatus(): void {
    const { day, mins } = getRoanokeClock();
    const [openMins, closeMins] = HOURS[day];

    let isOpen = false;
    let label = "";

    if (mins >= openMins && mins < closeMins) {
      isOpen = true;
      label = `Open Now · Until ${formatMinutes(closeMins)}`;
    } else {
      isOpen = false;
      label = `Closed · Opens Today at ${formatMinutes(openMins)}`;
    }

    document.querySelectorAll(".js-open-status").forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const txt = pill.querySelector(".js-status-text");
      if (txt) txt.textContent = label;
    });

    document.querySelectorAll<HTMLElement>("#hours-list .hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  // Sticky Header
  const header = document.getElementById("site-header");
  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  const navToggle = document.getElementById("nav-toggle");

  function setDrawerOpen(open: boolean): void {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  navToggle?.addEventListener("click", () => {
    setDrawerOpen(!drawer?.classList.contains("is-open"));
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  // Menu Category Filtering
  const menuTabs = document.querySelectorAll<HTMLButtonElement>("[data-menu-filter]");
  const menuCards = document.querySelectorAll<HTMLElement>("#menu-grid .menu-card");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.menuFilter ?? "all";
      menuTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      menuCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Gallery Filtering & Lightbox
  const galleryFilters = document.querySelectorAll<HTMLButtonElement>("[data-gallery-filter]");
  const galleryItems = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#gallery-grid .gallery-item")
  );

  galleryFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter ?? "all";
      galleryFilters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      galleryItems.forEach((item) => {
        const show = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img") as HTMLImageElement | null;
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  let activeGalleryIndex = 0;

  function visibleGalleryItems(): HTMLButtonElement[] {
    return galleryItems.filter((item) => !item.classList.contains("is-hidden"));
  }

  function renderLightbox(index: number): void {
    const items = visibleGalleryItems();
    if (!items.length || !lbImg || !lbCaption) return;
    activeGalleryIndex = (index + items.length) % items.length;
    const item = items[activeGalleryIndex];
    lbImg.src = item.dataset.full || "";
    lbImg.alt = item.querySelector("img")?.alt || "";
    lbCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(item: HTMLButtonElement): void {
    const items = visibleGalleryItems();
    const idx = items.indexOf(item);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox(): void {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lbPrev?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  // Plan Your Visit / Call-Ahead Modal
  const modal = document.getElementById("visit-modal");
  const visitForm = document.getElementById("visit-form") as HTMLFormElement | null;
  const formView = document.getElementById("visit-form-view");
  const confirmView = document.getElementById("visit-confirm-view");
  const confirmSummary = document.getElementById("confirm-summary");
  const smsLaunchBtn = document.getElementById("sms-launch-btn") as HTMLAnchorElement | null;
  const resetBtn = document.getElementById("visit-reset-btn");
  const errEl = document.getElementById("visit-error");
  const occasionSelect = document.getElementById("vs-occasion") as HTMLSelectElement | null;

  function openVisitModal(preselectedOccasion?: string): void {
    if (!modal) return;
    if (preselectedOccasion && occasionSelect) {
      const match = Array.from(occasionSelect.options).some(
        (opt) => opt.value === preselectedOccasion
      );
      if (match) occasionSelect.value = preselectedOccasion;
    }
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
    if (errEl) errEl.textContent = "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeVisitModal(): void {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll<HTMLElement>(".js-open-visit-modal").forEach((btn) => {
    btn.addEventListener("click", () => openVisitModal(btn.dataset.occasion));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeVisitModal);
  });

  resetBtn?.addEventListener("click", () => {
    if (formView && confirmView) {
      formView.hidden = false;
      confirmView.hidden = true;
    }
  });

  visitForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(visitForm);
    const occasion = String(data.get("occasion") || "");
    const partySize = String(data.get("partySize") || "");
    const day = String(data.get("day") || "");
    const time = String(data.get("time") || "");
    const name = String(data.get("name") || "").trim();

    if (!name) {
      if (errEl) errEl.textContent = "Please enter your name so the bar knows who is coming in.";
      document.getElementById("vs-name")?.focus();
      return;
    }

    if (errEl) errEl.textContent = "";

    const smsBody = `Hi Second Alarm! This is ${name}. Checking in about ${occasion} for ${partySize} (${day}, ${time}).`;

    if (smsLaunchBtn) {
      smsLaunchBtn.href = `sms:${PUB_PHONE_E164}?body=${encodeURIComponent(smsBody)}`;
    }

    if (confirmSummary) {
      confirmSummary.innerHTML = "";
      const rows: [string, string][] = [
        ["Guest", name],
        ["Plans", occasion],
        ["Party Size", partySize],
        ["When", `${day} · ${time}`],
      ];
      rows.forEach(([label, val]) => {
        const div = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        div.appendChild(strong);
        div.appendChild(document.createTextNode(val));
        confirmSummary.appendChild(div);
      });
    }

    if (formView && confirmView) {
      formView.hidden = true;
      confirmView.hidden = false;
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (modal?.classList.contains("is-open")) closeVisitModal();
      else if (drawer?.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Copyright Year & Live Open Status
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
}
