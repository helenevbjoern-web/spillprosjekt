document.addEventListener("DOMContentLoaded", () => {
  const skjema = document.getElementById("kontaktSkjema");
  const takkMelding = document.getElementById("takkMelding");
  const spinner = document.getElementById("spinner");
  const sendKnapp = document.getElementById("sendKnapp");
  const melding = document.getElementById("melding");
  const teller = document.getElementById("teller");

  // Skjul takk-melding til å begynne med
  takkMelding.classList.remove("fadeIn");
  takkMelding.style.display = "none";

  // Oppdater tegnteller
  melding.addEventListener("input", () => {
    teller.textContent = `${melding.value.length} / 500 tegn`;
  });

  // Innsending
  skjema.addEventListener("submit", (event) => {
    event.preventDefault();

    spinner.classList.add("vis");
    sendKnapp.disabled = true;

    setTimeout(() => {
      // Ferdig "sendt"
      spinner.classList.remove("vis");
      sendKnapp.disabled = false;
      skjema.reset();

      // VIS takk-meldingen
      takkMelding.style.display = "block"; // <- viktig!
      setTimeout(() => takkMelding.classList.add("fadeIn"), 50); // liten delay

      // 🎊 Konfetti
      slippKonfetti();

      // Skjul etter 4 sek
      setTimeout(() => {
        takkMelding.classList.remove("fadeIn");
        takkMelding.style.display = "none";
      }, 4000);
    }, 1500);
  });
});


// === Konfetti-effekt ===
function slippKonfetti() {
  const antall = 40;
  const body = document.body;

  for (let i = 0; i < antall; i++) {
    const konfetti = document.createElement("div");
    konfetti.classList.add("konfetti");

    konfetti.style.left = Math.random() * 100 + "vw";
    konfetti.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
    konfetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    const size = Math.random() * 8 + 6;
    konfetti.style.width = size + "px";
    konfetti.style.height = size + "px";

    body.appendChild(konfetti);
    setTimeout(() => konfetti.remove(), 5000);
  }
}


