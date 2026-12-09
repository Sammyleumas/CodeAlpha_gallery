const grid = document.getElementById("galleryGrid");
const cards = [...grid.querySelectorAll(".gallery-card")];
const filters = [...document.querySelectorAll(".filter-button")];
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDescription = document.getElementById("lightboxDescription");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxLocation = document.getElementById("lightboxLocation");
const lightboxYear = document.getElementById("lightboxYear");
const imageCounter = document.getElementById("imageCounter");
const closeLightboxButton = document.getElementById("closeLightbox");
const prevButton = document.getElementById("prevImage");
const nextButton = document.getElementById("nextImage");
const menuButton = document.getElementById("menuButton");
const nav = document.querySelector(".main-nav");

let activeFilter = "all";
let visibleCards = [...cards];
let currentIndex = 0;
let lastFocusedElement = null;

function updateGallery() {
  const term = searchInput.value.trim().toLowerCase();
  visibleCards = cards.filter(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchable = `${card.dataset.title} ${card.dataset.description} ${card.dataset.category}`.toLowerCase();
    const matchesSearch = searchable.includes(term);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    return visible;
  });
  emptyState.hidden = visibleCards.length !== 0;
  filters.forEach(button => {
    button.classList.toggle("active", button.dataset.filter === activeFilter);
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
  });
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    updateGallery();
  });
});

searchInput.addEventListener("input", updateGallery);

function openLightbox(card) {
  visibleCards = cards.filter(item => !item.hidden);
  currentIndex = visibleCards.indexOf(card);
  if (currentIndex < 0) return;
  lastFocusedElement = document.activeElement;
  renderLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  closeLightboxButton.focus();
}

function renderLightbox() {
  const card = visibleCards[currentIndex];
  const image = card.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = card.dataset.title;
  lightboxDescription.textContent = card.dataset.description;
  lightboxCategory.textContent = card.dataset.category.toUpperCase();
  lightboxLocation.textContent = card.dataset.location;
  lightboxYear.textContent = card.dataset.year;
  imageCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleCards.length).padStart(2, "0")}`;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  lightboxImage.src = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

function showNext(direction) {
  if (!visibleCards.length) return;
  currentIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
  renderLightbox();
}

cards.forEach(card => {
  card.addEventListener("click", () => openLightbox(card));
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open image: ${card.dataset.title}`);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(card);
    }
  });
});

closeLightboxButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => showNext(-1));
nextButton.addEventListener("click", () => showNext(1));

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNext(1);
  if (event.key === "ArrowLeft") showNext(-1);
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

updateGallery();
