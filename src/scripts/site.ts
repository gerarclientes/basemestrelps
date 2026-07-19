const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");

function setMenu(open: boolean) {
  if (!menuButton || !menu) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menu.toggleAttribute("data-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.setAttribute("data-visible", "true"));
} else {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-visible", "true");
      currentObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}

document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>("[data-carousel-track]");
  carousel.querySelectorAll<HTMLButtonElement>("[data-carousel-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!track) return;
      const direction = button.dataset.carouselDirection === "next" ? 1 : -1;
      track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.82, 560), behavior: reducedMotion ? "auto" : "smooth" });
    });
  });
});
