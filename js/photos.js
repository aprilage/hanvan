/* ============================================================
   Photos page — light, friends-and-family access gate.

   NOTE: this is a *light* client-side gate only. The code and
   images are reachable by anyone who inspects the page. That is
   fine for a kid's friends-and-family photos; it is NOT real
   security. If the photos are sensitive, move them behind a real
   server-side auth check / protected storage instead.
   ============================================================ */

const PHOTOS_CONFIG = {
  // Access code Han shares with friends & family. Case-insensitive.
  code: "HAN-FRIENDS",

  // Real photos to show once unlocked. Fill with paths/URLs, e.g.:
  //   { src: "images/photo1.jpg", alt: "at the lake" }
  // While empty, the grid shows 9 striped placeholder cells.
  photos: [],
};

const STORAGE_KEY = "han_photos_unlocked";

function renderGallery() {
  const grid = document.getElementById("photoGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const items = PHOTOS_CONFIG.photos.length
    ? PHOTOS_CONFIG.photos
    : Array.from({ length: 9 }, () => null); // placeholders

  items.forEach((item) => {
    const cell = document.createElement("div");
    cell.className = "photo-cell";
    if (item && item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || "";
      img.loading = "lazy";
      cell.appendChild(img);
    } else {
      const span = document.createElement("span");
      span.textContent = "photo";
      cell.appendChild(span);
    }
    grid.appendChild(cell);
  });
}

function unlock() {
  document.getElementById("gate").hidden = true;
  document.getElementById("gallery").hidden = false;
  renderGallery();
}

document.addEventListener("DOMContentLoaded", () => {
  // Returning visitors skip the gate.
  try {
    if (localStorage.getItem(STORAGE_KEY) === "1") {
      unlock();
      return;
    }
  } catch (_) { /* localStorage may be unavailable */ }

  const form = document.getElementById("gateForm");
  const input = document.getElementById("codeInput");
  const errorEl = document.getElementById("gateError");

  input.addEventListener("input", () => {
    errorEl.textContent = "";
    input.classList.remove("is-error");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const target = PHOTOS_CONFIG.code.trim().toLowerCase();
    if (input.value.trim().toLowerCase() === target) {
      try { localStorage.setItem(STORAGE_KEY, "1"); } catch (_) {}
      unlock();
    } else {
      errorEl.textContent = "that code isn't right — try again";
      input.classList.add("is-error");
    }
  });
});
