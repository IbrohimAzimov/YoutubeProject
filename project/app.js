const toggleBtn = document.getElementById("themeToggle");
const box = document.querySelector(".box");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️";
    box.style.background = "black"
    box.style.color = "white"
} else {
    toggleBtn.textContent = "🌙";
    box.style.background = "white"
    box.style.color = "black"
  }
});