document.addEventListener("DOMContentLoaded", () => {
  const skjema = document.getElementById("kontaktSkjema");
  if (!skjema) return; // forsikring mot tomt innhold

  const takk = document.getElementById("takkMelding");
  const knapp = document.getElementById("sendKnapp");
  const spinner = document.getElementById("spinner");
  const melding = document.getElementById("melding");
  const teller = document.getElementById("teller");

  melding.addEventListener("input", () => {
    teller.textContent = `${melding.value.length} / 500 tegn`;
  });

  skjema.addEventListener("submit", function(e) {
    e.preventDefault();
    spinner.style.display = "inline-block";
    knapp.querySelector("span").textContent = "Sender...";

    setTimeout(() => {
      spinner.style.display = "none";
      knapp.querySelector("span").textContent = "Send inn";
      takk.classList.add("vis");
      skjema.reset();
      teller.textContent = "0 / 500 tegn";

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.9 },
        colors: ['#d62828', '#f77f00', '#fcbf49', '#003049']
      });

      setTimeout(() => takk.classList.remove("vis"), 4000);
    }, 2000);
  });
});