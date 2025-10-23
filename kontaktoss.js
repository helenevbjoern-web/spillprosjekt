document.addEventListener("DOMContentLoaded", () => {
  const skjema = document.getElementById("kontaktSkjema");
  const takkMelding = document.getElementById("takkMelding");
  const knapp = document.getElementById("sendKnapp");
  const spinner = document.getElementById("spinner");
  const melding = document.getElementById("melding");
  const teller = document.getElementById("teller");

  if (!skjema || !takkMelding || !melding || !teller) return;

  // Oppdater tegn-teller
  melding.addEventListener("input", () => {
    teller.textContent = `${melding.value.length} / 500 tegn`;
  });

 // === Håndterer innsendingen ===
  skjema.addEventListener("submit", async (e) => {
    e.preventDefault(); // Hindrer at siden lastes inn på nytt

    // Aktiver "sender"-status
    knapp.disabled = true;
    spinner.style.display = "inline-block";
    knapp.querySelector("span").textContent = "Sender...";

     // Simuler ventetid (som et API-kall)
    await new Promise((resolve) => setTimeout(resolve, 1500));


    // Tilbakestill knapp og spinner
    spinner.style.display = "none";
    knapp.querySelector("span").textContent = "Send inn";
    knapp.disabled = false;

    // Vis takkemelding + checkmark
    takk.textContent = "Takk for tilbakemelding!";
    takk.classList.add("vis");

    // Tilbakestill skjema
    skjema.reset();
    teller.textContent = "0 / 500 tegn";

      //  Konfetti ved innsending
    if (typeof confetti === "function") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.9 },
        colors: ["#d62828", "#f77f00", "#fcbf49", "#003049"]
      });
    }

    // Skjul meldingen etter 4 sekunder
    setTimeout(() => {
      takkMelding.classList.remove("vis");
      takkMelding.classList.add("skjult");
    }, 4000);
  });
});