document.addEventListener("DOMContentLoaded", () => {
  const skjema = document.getElementById("kontaktSkjema");
  const takkKnapp = document.getElementById("takkKnapp");

  skjema.addEventListener("submit", (e) => {
    e.preventDefault();

    // Vis takk-knapp
    takkKnapp.classList.remove("skjult");
    takkKnapp.classList.add("vis");

    // Nullstill skjema
    skjema.reset();
  });
});

const lyd = document.getElementById("bakgrunnMusikk");
if (lyd && !lyd.paused) {
  lyd.pause();
  }