// Makes the card open and the emoji fall.
// You don't need to edit this file (but you're welcome to peek!).

const card = document.getElementById("card");

card.addEventListener("click", () => {
  card.classList.toggle("open");
  const isOpen = card.classList.contains("open");
  card.setAttribute("aria-label", isOpen ? "Close the card" : "Open the card");
});

function startFalling() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const emoji = (document.body.dataset.falling || "").split(" ").filter(Boolean);
  if (emoji.length === 0) return;

  const sky = document.getElementById("sky");
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = emoji[i % emoji.length];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 14 + Math.random() * 22 + "px";
    flake.style.animationDuration = 7 + Math.random() * 9 + "s";
    flake.style.animationDelay = -Math.random() * 16 + "s";
    flake.style.setProperty("--drift", (Math.random() * 80 - 40).toFixed(0) + "px");
    sky.appendChild(flake);
  }
}

startFalling();
