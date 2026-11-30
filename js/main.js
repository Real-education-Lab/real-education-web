// Real Education Consultancy — landing page scripts

// 1. Mobile menu: open/close the side menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after tapping a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// 2. Header shadow when the page is scrolled
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// 3. Destination slider arrows: scroll by one card
const slider = document.getElementById("destSlider");
document.querySelectorAll(".round-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = slider.querySelector(".dest-card");
    const step = card.offsetWidth + 20; // card width + gap
    slider.scrollBy({ left: step * Number(btn.dataset.dir), behavior: "smooth" });
  });
});

// 4. Fade sections in when they scroll into view
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}

// 5. Keep the footer year up to date
document.getElementById("year").textContent = new Date().getFullYear();
