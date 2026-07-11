/* ============================================================
   Home page behavior:
   - parallax background triangles
   - background grid toggle
   - contact form state machine (idle → sending → sent | error)
   ============================================================ */

/* ---- Configuration -------------------------------------- *
 * Edit these to theme / wire up the site.                   */
const CONFIG = {
  // Background dot/line grid on or off.
  showGrid: true,
  // Contact form-forwarding service endpoint (Formspree / Basin / Web3Forms).
  // Leave "" for demo mode: shows the success card without sending anything.
  formEndpoint: "",
};

/* Accent color is read from CSS (--accent) so there is one source of truth. */
const ACCENT = getComputedStyle(document.documentElement)
  .getPropertyValue("--accent").trim() || "#1e3a8a";

/* ---- Parallax triangles --------------------------------- */
const TRI_CONFIGS = [
  { x: 8,  y: 12, size: 120, speed: 0.28, rot: 12,  fill: false },
  { x: 82, y: 8,  size: 200, speed: 0.5,  rot: -18, fill: true  },
  { x: 68, y: 40, size: 90,  speed: 0.16, rot: 40,  fill: false },
  { x: 20, y: 55, size: 260, speed: 0.42, rot: -8,  fill: true  },
  { x: 90, y: 62, size: 130, speed: 0.22, rot: 24,  fill: false },
  { x: 4,  y: 80, size: 170, speed: 0.34, rot: -30, fill: true  },
  { x: 55, y: 88, size: 100, speed: 0.12, rot: 16,  fill: false },
  { x: 40, y: 22, size: 70,  speed: 0.6,  rot: -46, fill: false },
  { x: 74, y: 92, size: 150, speed: 0.46, rot: 8,   fill: true  },
  { x: 30, y: 4,  size: 110, speed: 0.2,  rot: -22, fill: false },
];

let triEls = [];
let ticking = false;

function buildTriangles() {
  const layer = document.getElementById("triLayer");
  if (!layer) return;
  layer.innerHTML = "";
  triEls = TRI_CONFIGS.map((c, i) => {
    const el = document.createElement("div");
    const useAccent = i % 3 === 0;              // every 3rd triangle is accent-tinted
    const color = useAccent ? ACCENT : "#e9ebf0";
    el.style.cssText = [
      "position:absolute",
      `left:${c.x}%`,
      `top:${c.y}%`,
      `width:${c.size}px`,
      `height:${c.size}px`,
      "clip-path:polygon(50% 0,0 100%,100% 100%)",
      c.fill
        ? `background:${color};opacity:${useAccent ? 0.14 : 0.05}`
        : `background:transparent;border:2px solid ${color};opacity:${useAccent ? 0.22 : 0.1}`,
      "will-change:transform",
      `filter:blur(${c.size > 180 ? 1 : 0}px)`,
    ].join(";");
    layer.appendChild(el);
    return el;
  });
  updateParallax();
}

function updateParallax() {
  const y = window.scrollY || 0;
  triEls.forEach((el, i) => {
    const c = TRI_CONFIGS[i];
    el.style.transform = `translateY(${-y * c.speed}px) rotate(${c.rot}deg)`;
  });
  ticking = false;
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateParallax);
}

/* ---- Contact form --------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  const sentCard = document.getElementById("contactSent");
  const writeAnother = document.getElementById("writeAnother");

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.classList.toggle("is-error", kind === "error");
    statusEl.classList.toggle("is-sending", kind === "sending");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();
    if (!name || !message) return;   // blocked client-side

    setStatus("sending…", "sending");
    submitBtn.disabled = true;
    submitBtn.textContent = "sending…";

    try {
      if (CONFIG.formEndpoint) {
        const res = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name, email, message,
            _subject: "New message from Han's site",
          }),
        });
        if (!res.ok) throw new Error("bad response");
      } else {
        await new Promise((r) => setTimeout(r, 700)); // demo mode
      }
      // success → swap form for the sent card
      form.hidden = true;
      sentCard.hidden = false;
    } catch (err) {
      setStatus("hmm, that didn't send — try again", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "send message →";
    }
  });

  writeAnother.addEventListener("click", () => {
    form.reset();
    setStatus("", null);
    submitBtn.disabled = false;
    submitBtn.textContent = "send message →";
    sentCard.hidden = true;
    form.hidden = false;
  });
}

/* ---- Init ----------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const gridLayer = document.getElementById("gridLayer");
  if (gridLayer) gridLayer.hidden = !CONFIG.showGrid;

  buildTriangles();
  window.addEventListener("scroll", onScroll, { passive: true });

  initContactForm();
});
