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

// 3. Destination slider: moves on its own in an endless loop.
//    It pauses while the visitor hovers or touches it, and the arrows still work.
const slider = document.getElementById("destSlider");
const originals = Array.from(slider.children);
originals.forEach((card) => {                 // copy the cards once, so the loop has no gap
  const copy = card.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  slider.appendChild(copy);
});
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let paused = false;
const SPEED = 0.6;                            // pixels per frame (about 36 px per second)
let pos = 0;

function loopWidth() {                        // width of one full set of cards (including gaps)
  return originals[originals.length - 1].offsetLeft + originals[0].offsetWidth + 20 - originals[0].offsetLeft;
}
function tick() {
  if (!paused && !reduceMotion) {
    pos += SPEED;
    if (pos >= loopWidth()) pos -= loopWidth(); // jump back invisibly to the first set
    slider.scrollLeft = pos;
  }
  requestAnimationFrame(tick);
}
slider.classList.add("auto");
["mouseenter", "touchstart", "focusin"].forEach((e) => slider.addEventListener(e, () => (paused = true), { passive: true }));
["mouseleave", "touchend", "focusout"].forEach((e) => slider.addEventListener(e, () => { pos = slider.scrollLeft; setTimeout(() => (paused = false), 1500); }, { passive: true }));
requestAnimationFrame(tick);

document.querySelectorAll(".round-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const step = originals[0].offsetWidth + 20; // one card + gap
    pos = (pos + step * Number(btn.dataset.dir) + loopWidth()) % loopWidth();
    paused = true;
    slider.scrollTo({ left: pos, behavior: "smooth" });
    setTimeout(() => (paused = false), 2500);  // carry on moving after a short pause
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