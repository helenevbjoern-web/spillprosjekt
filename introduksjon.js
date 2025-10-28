document.addEventListener('DOMContentLoaded', () => {
  const introduksjonSection = document.querySelector('.introduksjon-side');
  if (introduksjonSection) {
    console.log("introduksjon-seksjonen er lastet inn!");
  }
});

const lyd = document.getElementById("bakgrunnMusikk");
if (lyd && !lyd.paused) {
  lyd.pause();
  }