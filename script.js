// Simple fade-in for sections on scroll
window.addEventListener("scroll", () => {
  document.querySelectorAll(".fade-in-up").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});
