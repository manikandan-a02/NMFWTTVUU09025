// ===== Theme Toggle =====
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

// ===== Animate Skill Bars on Scroll =====
const bars = document.querySelectorAll('.bar span');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  bars.forEach(bar => {
    const barTop = bar.getBoundingClientRect().top;
    if (barTop < triggerBottom) {
      bar.style.width = bar.textContent;
    }
  });
});