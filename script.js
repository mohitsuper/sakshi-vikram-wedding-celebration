/* ==========================================================================
   VIKRAM & SAKSHI — EASY EDIT CONFIGURATION
   Update month/year, phone number, Google Form RSVP URL, or music here!
   ========================================================================== */
const WEDDING_CONFIG = {
  monthLabel: "SAVE THE DATES",
  monthYearOnPosters: "UDAIPUR", // Replace with e.g. "FEBRUARY 2027" once finalized
  dayOne: "9",
  dayOneSup: "th",
  dayTwo: "10",
  dayTwoSup: "th",
  yearLabel: "",
  eventsSubtitle: "9TH & 10TH · UDAIPUR MARRIOTT HOTEL",

  // ISO timestamp for live countdown (set once month & year are confirmed)
  countdownTargetISO: null, // Example: "2027-02-09T13:00:00+05:30"

  weather: {
    heading: "Udaipur Weather",
    intro: "Pleasant sunny afternoons over the Aravalli hills, golden lake sunsets and crisp, breezy evenings.",
    day1: { label: "DAY 1 · 9TH", high: 25, low: 11 },
    day2: { label: "DAY 2 · 10TH", high: 24, low: 10 },
  },

  venue: {
    name: "UDAIPUR MARRIOTT HOTEL",
    location: "Tiger Hills, Badi Road · Udaipur, Rajasthan",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Udaipur+Marriott+Hotel+Tiger+Hills+Udaipur+Rajasthan",
  },

  hospitalityPhone: "+91 6377 176 443",

  // Optional Google Form endpoint for RSVP
  googleFormAction: "",
  googleFormFields: {
    name: "entry.000000001",
    phone: "entry.000000002",
    message: "entry.000000003",
  },

  // Optional opening video candidates (drop file into assets/ to activate automatically)
  openingVideos: ["assets/opening-video.webm", "assets/opening-video.mp4"],

  // Drop custom wedding music at assets/music.mp3
  musicFilePath: "assets/kesariya-flute-cover.mp3",

  // Wardrobe lookbook Polaroids (all 5 events)
  wardrobe: [
    {
      image: "assets/WhatsApp Image 2026-12-28 at 23.37.44.jpeg",
      hasBuiltInFrame: true,
      date: "9th · 1:00 PM",
      event: "Welcome Lunch & Mayra",
      dressCode: "Festive Mayra",
      women: "Women – Light Indowesterns, Kaftans, Smart Co-ords",
      men: "Men – Pastel Kurtas & Nehru Jackets",
      swatches: ["#f2d0d4", "#d8b46d", "#fdfaf3", "#a8c5bc"],
    },
    {
      image: "assets/WhatsApp Image 2026-12-28 at 23.33.24.jpeg",
      hasBuiltInFrame: true,
      date: "9th · 8:00 PM",
      event: "Sangeet Soirée",
      dressCode: "Noir & Shimmer",
      women: "Women – Sequined Sarees, Velvet Lehengas, Gowns",
      men: "Men – Tuxedos & Embroidered Bandhgalas",
      swatches: ["#1c1e1f", "#5e2430", "#c99d4d", "#d4cbc0"],
    },
    {
      image: "assets/WhatsApp Image 2026-12-28 at 23.34.16.jpeg",
      hasBuiltInFrame: true,
      date: "10th · 11:30 AM",
      event: "Carnival by the Pool",
      dressCode: "Bright Resort Chic",
      women: "Women – Breezy Dresses, Organza Co-ords, Kaftans",
      men: "Men – Linen Shirts & Light Resort Kurtas",
      swatches: ["#f2c14e", "#e88b76", "#7ec4cf", "#faf4e6"],
    },
    // {
    //   image: "assets/hero-floral.jpg",
    //   hasBuiltInFrame: false,
    //   date: "10th · 6:00 PM",
    //   event: "Baraat Procession",
    //   dressCode: "Royal Festive",
    //   women: "Women – Heritage Lehengas, Silk Sarees & Shararas",
    //   men: "Men – Embroidered Kurta Sets & Sherwanis",
    //   swatches: ["#8c3140", "#4b6043", "#c99d4d", "#f3d9ca"],
    // },
    {
      image: "assets/WhatsApp Image 2026-12-28 at 23.34.43.jpeg",
      hasBuiltInFrame: true,
      date: "10th · 9:00 PM",
      event: "The Grand Reception",
      dressCode: "Regal Evening",
      women: "Women – Champagne Lehengas, Sarees & Gowns",
      men: "Men – Classic Bandhgalas & Formal Suits",
      swatches: ["#2d3126", "#b58d46", "#efe5cf", "#5b5548"],
    },
  ],
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderWardrobePolaroids();
  initEnvelopeCover();
  initSoundToggle();
  initScratchCard();
  initWardrobeCabinet();
  initFlyToVenue();
  initRsvpForm();
});

function applyConfig() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  };

  setText("events-subtitle", WEDDING_CONFIG.eventsSubtitle);
  setText("date-month-label", WEDDING_CONFIG.monthLabel);
  setText("date-year-label", WEDDING_CONFIG.yearLabel);
  document.querySelectorAll(".js-month-year").forEach((el) => {
    el.textContent = WEDDING_CONFIG.monthYearOnPosters;
  });

  const day1El = document.getElementById("date-day-one");
  const day2El = document.getElementById("date-day-two");
  if (day1El) day1El.innerHTML = `${WEDDING_CONFIG.dayOne}<sup>${WEDDING_CONFIG.dayOneSup}</sup>`;
  if (day2El) day2El.innerHTML = `${WEDDING_CONFIG.dayTwo}<sup>${WEDDING_CONFIG.dayTwoSup}</sup>`;

  setText("weather-heading", WEDDING_CONFIG.weather.heading);
  setText("weather-intro", WEDDING_CONFIG.weather.intro);
  setText("weather-day1-date", WEDDING_CONFIG.weather.day1.label);
  setText("weather-day1-high", WEDDING_CONFIG.weather.day1.high);
  setText("weather-day1-low", WEDDING_CONFIG.weather.day1.low);
  setText("weather-day2-date", WEDDING_CONFIG.weather.day2.label);
  setText("weather-day2-high", WEDDING_CONFIG.weather.day2.high);
  setText("weather-day2-low", WEDDING_CONFIG.weather.day2.low);

  setText("venue-name", WEDDING_CONFIG.venue.name);
  setText("venue-location", WEDDING_CONFIG.venue.location);

  const phoneLink = document.getElementById("rsvp-phone-link");
  if (phoneLink) {
    phoneLink.textContent = WEDDING_CONFIG.hospitalityPhone;
    phoneLink.href = `tel:${WEDDING_CONFIG.hospitalityPhone.replace(/\s+/g, "")}`;
  }
}

/* ==========================================================================
   AMBIENT SOUND ENGINE (assets/music.mp3 with soft Raag-inspired fallback)
   ========================================================================== */
let audioCtx = null;
let chimeTimer = null;
let isMuted = false;
let usingMp3 = false;

function startAmbientAudio() {
  const audioEl = document.getElementById("bg-audio");
  if (audioEl && WEDDING_CONFIG.musicFilePath) {
    audioEl.src = WEDDING_CONFIG.musicFilePath;
    audioEl.volume = 0;
    audioEl
      .play()
      .then(() => {
        usingMp3 = true;
        fadeInAudio(audioEl, 0.85, 3000);
      })
      .catch(() => {
        usingMp3 = false;
        startSoftChimeSynth();
      });
  } else {
    startSoftChimeSynth();
  }
}

function fadeInAudio(el, targetVol, duration) {
  const start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    el.volume = targetVol * p;
    if (p < 1 && !el.muted) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function startSoftChimeSynth() {
  if (chimeTimer || isMuted) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {
    return;
  }

  const notes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
  const pattern = [0, 2, 4, 6, 4, 2, 1, 3, 5, 7, 4, 2];
  let idx = 0;

  const playNote = () => {
    if (isMuted || !audioCtx || audioCtx.state !== "running") return;
    const freq = notes[pattern[idx % pattern.length]];
    idx += 1;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 2.5);
  };

  playNote();
  chimeTimer = window.setInterval(playNote, 1750);
}

function initSoundToggle() {
  const btn = document.getElementById("sound-toggle");
  const iconOn = document.getElementById("icon-sound-on");
  const iconOff = document.getElementById("icon-sound-off");
  const audioEl = document.getElementById("bg-audio");
  if (!btn) return;

  btn.addEventListener("click", () => {
    isMuted = !isMuted;
    iconOn.hidden = isMuted;
    iconOff.hidden = !isMuted;
    btn.setAttribute("aria-label", isMuted ? "Unmute music" : "Mute music");
    btn.setAttribute("title", isMuted ? "Unmute music" : "Mute music");

    if (usingMp3 && audioEl) {
      audioEl.muted = isMuted;
      if (!isMuted) audioEl.play().catch(() => {});
    } else if (isMuted && chimeTimer) {
      window.clearInterval(chimeTimer);
      chimeTimer = null;
    } else if (!isMuted) {
      startSoftChimeSynth();
    }
  });
}

/* ==========================================================================
   1. ENVELOPE INVITATION OPENING (exact navsaera.life behavior)
      - Click / tap anywhere on the cover:
        1) Starts ambient wedding music fade-in
        2) Triggers gold light sweep, 3 sparkles, and zoom-brighten fade
        3) After 850ms, reveals the main invitation with an upward fade
   ========================================================================== */
function initEnvelopeCover() {
  const cover = document.getElementById("envelope-screen");
  const flow = document.getElementById("invitation-flow");
  const nav = document.getElementById("section-nav");
  const petals = document.getElementById("petal-shower");
  const soundBtn = document.getElementById("sound-toggle");
  const contactBtns = document.getElementById("floating-contact");

  if (!cover || !flow) return;

  let opening = false;

  const revealInvitation = () => {
    cover.hidden = true;
    flow.classList.add("is-entering");
    flow.hidden = false;
    if (nav) nav.hidden = false;
    if (petals) petals.hidden = false;
    if (soundBtn) soundBtn.hidden = false;
    if (contactBtns) contactBtns.hidden = false;

    initScrollReveal();
    initScrollSpy();
    initSwipeCue();
    window.dispatchEvent(new Event("resize"));

    // Clear transform animation class once complete so position:fixed and blend modes stay exact
    window.setTimeout(() => {
      flow.classList.remove("is-entering");
    }, 1050);
  };

  cover.addEventListener("click", () => {
    if (opening) return;
    opening = true;

    startAmbientAudio();
    cover.classList.add("is-opening");

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(revealInvitation, prefersReduced ? 150 : 850);
  });
}

/* ==========================================================================
   SWIPE CUE AUTO-DISMISS
   ========================================================================== */
function initSwipeCue() {
  const cue = document.getElementById("swipe-cue");
  if (!cue) return;
  const hide = () => cue.classList.add("is-hidden");
  window.addEventListener("scroll", hide, { passive: true, once: true });
  window.addEventListener("touchmove", hide, { passive: true, once: true });
}

/* ==========================================================================
   SCROLL REVEAL OBSERVER
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   FIXED BOTTOM NAVBAR SCROLL-SPY (matches shreynandini.life exactly)
   ========================================================================== */
function initScrollSpy() {
  const nav = document.getElementById("section-nav");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const ids = links.map((a) => a.getAttribute("href").slice(1));

  let raf = 0;
  let lastActive = "";

  const update = () => {
    window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(() => {
      const marker = window.innerHeight * 0.45;
      let activeId = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) activeId = id;
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
        activeId = ids[ids.length - 1];
      }

      if (activeId === lastActive) return;
      lastActive = activeId;

      links.forEach((a) => {
        const match = a.getAttribute("href") === `#${activeId}`;
        a.classList.toggle("is-active", match);
        if (match) {
          a.setAttribute("aria-current", "location");
          nav.scrollTo({
            left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2,
            behavior: "smooth",
          });
        } else {
          a.removeAttribute("aria-current");
        }
      });
    });
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ==========================================================================
   4. SCRATCH TO REVEAL DATE + 78-PIECE CONFETTI + COUNTDOWN
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById("scratch-canvas");
  const countdownEl = document.getElementById("countdown");
  if (!canvas) return;

  let revealed = false;
  let drawing = false;
  let lastPoint = null;
  let downPoint = null;

  const drawFoil = () => {
    if (revealed) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const cs = getComputedStyle(document.documentElement);
    const dark = cs.getPropertyValue("--scratch-dark").trim() || "#c99d4d";
    const light = cs.getPropertyValue("--scratch-light").trim() || "#f0dfad";
    const ink = cs.getPropertyValue("--scratch-ink").trim() || "#5a3c1f";

    ctx.scale(dpr, dpr);
    const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    grad.addColorStop(0, dark);
    grad.addColorStop(0.45, light);
    grad.addColorStop(1, dark);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '500 12px "Cinzel", Georgia, serif';
    ctx.fillText("SCRATCH TO REVEAL THE DATE", rect.width / 2, rect.height / 2, rect.width - 20);
  };

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    canvas.remove();
    launchConfetti();
    startCountdownIfConfigured(countdownEl);
  };

  const scratchAt = (ev) => {
    if (!drawing || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;
    const pt = { x: (ev.clientX - rect.left) * scale, y: (ev.clientY - rect.top) * scale };

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 48 * scale;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPoint ? lastPoint.x : pt.x, lastPoint ? lastPoint.y : pt.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPoint = pt;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    const step = Math.max(1, Math.round(14 * scale));
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        total += 1;
        if ((data[(y * canvas.width + x) * 4 + 3] ?? 255) < 128) cleared += 1;
      }
    }
    if (total > 0 && cleared / total > 0.33) reveal();
  };

  canvas.addEventListener("pointerdown", (ev) => {
    drawing = true;
    lastPoint = null;
    downPoint = { x: ev.clientX, y: ev.clientY };
    canvas.setPointerCapture(ev.pointerId);
    scratchAt(ev);
  });
  canvas.addEventListener("pointermove", scratchAt);
  canvas.addEventListener("pointerup", (ev) => {
    if (downPoint && Math.hypot(ev.clientX - downPoint.x, ev.clientY - downPoint.y) < 8) reveal();
    drawing = false;
    lastPoint = null;
    downPoint = null;
  });
  canvas.addEventListener("pointercancel", () => {
    drawing = false;
    lastPoint = null;
    downPoint = null;
  });

  drawFoil();
  window.addEventListener("resize", drawFoil);
}

function launchConfetti() {
  const layer = document.getElementById("confetti-layer");
  if (!layer) return;
  layer.innerHTML = "";
  layer.hidden = false;

  for (let i = 0; i < 78; i += 1) {
    const piece = document.createElement("span");
    piece.className = `confetti-piece confetti-${i % 4}`;
    piece.style.left = `${(i * 37 + 11) % 100}%`;
    piece.style.animationDelay = `${(i % 9) * 0.11}s`;
    piece.style.animationDuration = `${2.2 + (i % 5) * 0.28}s`;
    piece.style.rotate = `${(i * 73) % 360}deg`;
    layer.appendChild(piece);
  }

  window.setTimeout(() => {
    layer.hidden = true;
    layer.innerHTML = "";
  }, 4600);
}

function startCountdownIfConfigured(countdownEl) {
  if (!countdownEl || !WEDDING_CONFIG.countdownTargetISO) return;
  const target = new Date(WEDDING_CONFIG.countdownTargetISO).getTime();
  if (Number.isNaN(target)) return;

  const unitsEl = document.getElementById("countdown-units");
  const startedEl = document.getElementById("countdown-started");
  const setPad = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(v).padStart(2, "0");
  };

  countdownEl.hidden = false;
  const update = () => {
    const diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
    if (diff === 0) {
      unitsEl.hidden = true;
      startedEl.hidden = false;
      return;
    }
    setPad("cd-days", Math.floor(diff / 86400));
    setPad("cd-hours", Math.floor((diff % 86400) / 3600));
    setPad("cd-minutes", Math.floor((diff % 3600) / 60));
    setPad("cd-seconds", diff % 60);
  };
  update();
  window.setInterval(update, 1000);
}

/* ==========================================================================
   6. TALL WARDROBE LOOKBOOK POLAROIDS
   ========================================================================== */
function renderWardrobePolaroids() {
  const container = document.getElementById("wardrobe-polaroids");
  if (!container) return;

  container.innerHTML = WEDDING_CONFIG.wardrobe
    .map(
      (item, index) => `
      <div class="polaroid" style="--polaroid-index: ${index}">
        <div class="polaroid-photo-wrap">
          <img class="polaroid-photo" src="${item.image}" alt="${item.dressCode} wardrobe inspiration for ${item.event}" />
          <div class="polaroid-frame-text ${item.hasBuiltInFrame ? "" : "polaroid-frame-text--card"}">

          </div>
        </div>
        <div class="polaroid-detail"><span>DATE</span><span>${item.date}</span></div>
        <div class="polaroid-detail"><span>EVENT</span><strong>${item.event}</strong></div>
        <div class="polaroid-detail"><span>DRESS CODE</span><span>${item.dressCode}</span></div>
      </div>`
    )
    .join("");
}

function initWardrobeCabinet() {
  const btn = document.getElementById("wardrobe-toggle");
  const deck = document.getElementById("wardrobe-polaroids");
  if (!btn || !deck) return;

  btn.addEventListener("click", () => {
    btn.classList.add("is-opening");
    btn.setAttribute("aria-expanded", "true");
    deck.classList.add("is-open");
    deck.setAttribute("aria-hidden", "false");
  });
}

/* ==========================================================================
   8. FLY ME TO THE VENUE
   ========================================================================== */
function initFlyToVenue() {
  const btn = document.getElementById("fly-button");
  const planes = document.getElementById("flying-planes");
  if (!btn || !planes) return;

  if (btn.tagName === "A" && WEDDING_CONFIG.venue.mapsUrl) {
    btn.href = WEDDING_CONFIG.venue.mapsUrl;
  }

  let resetTimer = null;

  btn.addEventListener("click", (ev) => {
    // Let native <a> open directly inside the user tap gesture so iOS Safari
    // and WhatsApp in-app browser never block it as a delayed popup.
    planes.hidden = false;
    btn.classList.add("is-flying");
    if (resetTimer) window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      planes.hidden = true;
      btn.classList.remove("is-flying");
    }, 1600);

    if (btn.tagName !== "A" && WEDDING_CONFIG.venue.mapsUrl) {
      ev.preventDefault();
      window.location.href = WEDDING_CONFIG.venue.mapsUrl;
    }
  });
}

/* ==========================================================================
   10. RSVP FORM
   ========================================================================== */
function initRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const success = document.getElementById("rsvp-success");
  const note = document.getElementById("rsvp-form-note");
  if (!form) return;

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    if (WEDDING_CONFIG.googleFormAction) {
      const fd = new FormData(form);
      const sf = document.createElement("form");
      sf.action = WEDDING_CONFIG.googleFormAction;
      sf.method = "POST";
      sf.target = "_blank";
      sf.rel = "noopener noreferrer";
      Object.entries(WEDDING_CONFIG.googleFormFields).forEach(([k, entryId]) => {
        const inp = document.createElement("input");
        inp.type = "hidden";
        inp.name = entryId;
        inp.value = fd.get(k) || "";
        sf.appendChild(inp);
      });
      document.body.appendChild(sf);
      sf.submit();
      sf.remove();
    }
    if (success) success.hidden = false;
    if (note) note.hidden = true;
    form.reset();
    launchConfetti();
  });
}


// contact us js

emailjs.init({
        publicKey: "D9rAKg3_Wr24aytRp",
    });

    const contactForm = document.getElementById("rsvp-form");

    contactForm.addEventListener("submit", function(event) {
  
      console.log("Form submitted");
        event.preventDefault();

        const btn = document.getElementsByClassName("rsvp-submit")[0];
        btn.disabled = true;
        btn.innerText = "Sending...";

        emailjs.sendForm(
            "service_ram31ha",
            "template_k82ov1f",
            this
        )
        .then(() => {
            alert("Message sent successfully!");
            contactForm.reset();
        })
        .catch((error) => {
            console.log("Email Error:", error);
            alert("Message failed! Please try again.");
        })
        .finally(() => {
            btn.disabled = false;
            btn.innerText = "Send Message";
        });
    });
