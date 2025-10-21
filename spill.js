(function startSpill() {
  const brett = document.getElementById("spillbrett");
  const scoreEl = document.getElementById("score");
  let score = 0;

  if (!brett || !scoreEl) return; // Sikkerhetssjekk

  // Lag 9 hull
  for (let i = 0; i < 9; i++) {
    const hull = document.createElement("div");
    hull.classList.add("hull");
    brett.appendChild(hull);
  }

  function visKlovn() {
    const hullene = document.querySelectorAll(".hull");
    hullene.forEach(h => h.innerHTML = "");

    const tilfeldigHull = hullene[Math.floor(Math.random() * hullene.length)];
    const klovn = document.createElement("img");
    klovn.src = "klovn.png";
    klovn.alt = "klovn";
    klovn.classList.add("klovn");

    klovn.addEventListener("click", () => {
      score++;
      scoreEl.textContent = `Score: ${score}`;
      klovn.remove();
    });

    tilfeldigHull.appendChild(klovn);
  }

  setInterval(visKlovn, 1000);
})();

