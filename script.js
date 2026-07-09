// ===== Config: update this phone number to the real WhatsApp business number =====
const WHATSAPP_NUMBER = "919000000000"; // country code + number, no + or spaces

// ===== Falling blossom petals in hero =====
const petalLayer = document.getElementById("petal-layer");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function petalSVG(color){
  return `<svg viewBox="0 0 32 32"><path d="M16 2c6 4 10 10 10 16 0 6-4 12-10 12S6 24 6 18C6 12 10 6 16 2Z" fill="${color}" opacity="0.9"/></svg>`;
}

function spawnPetal(){
  if (!petalLayer) return;
  const colors = ["#F4B9C6", "#F0C674", "#FFFDF9", "#E88FA3"];
  const petal = document.createElement("div");
  petal.className = "petal";
  const size = 14 + Math.random() * 14;
  const left = Math.random() * 100;
  const drift = (Math.random() * 160 - 80) + "px";
  const duration = 8 + Math.random() * 6;
  petal.style.left = left + "%";
  petal.style.width = size + "px";
  petal.style.height = size + "px";
  petal.style.setProperty("--drift", drift);
  petal.style.animation = `petal-fall ${duration}s linear forwards`;
  petal.innerHTML = petalSVG(colors[Math.floor(Math.random() * colors.length)]);
  petalLayer.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000 + 200);
}

if (petalLayer && !reduceMotion) {
  for (let i = 0; i < 6; i++) setTimeout(spawnPetal, i * 700);
  setInterval(spawnPetal, 1400);
}

// ===== Offer popup: shows once per page load after a short delay =====
const offerOverlay = document.getElementById("offer-overlay");
const offerClose = document.getElementById("offer-close");
const offerDismiss = document.getElementById("offer-dismiss");
const offerCta = document.getElementById("offer-cta");

function openOffer(){ offerOverlay.classList.add("show"); }
function closeOffer(){ offerOverlay.classList.remove("show"); }

setTimeout(openOffer, 10000);
setInterval(openOffer, 60000);
offerClose.addEventListener("click", closeOffer);
offerDismiss.addEventListener("click", closeOffer);
offerOverlay.addEventListener("click", (e) => { if (e.target === offerOverlay) closeOffer(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeOffer(); });

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  mainNav.classList.toggle("open");
});

// Nav links: close mobile menu on click (anchor scrolling handled natively)
const navLinks = document.querySelectorAll('[data-nav]');
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Scroll-spy: highlight the nav tab for the section currently in view
const spySections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = "#" + entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
);
spySections.forEach((section) => spyObserver.observe(section));

// Header + hero WhatsApp buttons (generic booking intent)
const genericMsg = encodeURIComponent(
  "Hi AYORA Wellness Spa, I'd like to book a session. Could you share available slots?"
);
document.getElementById("wa-header").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${genericMsg}`;
document.getElementById("wa-direct").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${genericMsg}`;

const offerMsg = encodeURIComponent(
  "Hi AYORA Wellness Spa, I'd like to claim the 20% OFF offer (AYORA20) — sessions starting at ₹1499. Please share available slots."
);
document.getElementById("offer-cta").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${offerMsg}`;

// Booking form -> WhatsApp handoff
const form = document.getElementById("book-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name") || "";
  const phone = data.get("phone") || "";
  const service = data.get("service") || "";
  const datetime = data.get("datetime") || "";
  const notes = data.get("notes") || "";

  let message = `Hi AYORA Wellness Spa, I'd like to book a session.\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phone}\n`;
  message += `Therapy: ${service}\n`;
  if (datetime) message += `Preferred date/time: ${datetime}\n`;
  if (notes) message += `Notes: ${notes}\n`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});
