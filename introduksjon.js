document.addEventListener('DOMContentLoaded', () => {
  const startKnapp = document.getElementById('startSpill');
});
function visSide(filnavn, knappElement) {
      const instruksjoner = document.getElementById('instruksjoner');
      const innhold = document.getElementById('innhold');

      if (filnavn === 'Instruksjoner') {
        instruksjoner.style.display = 'block';
        innhold.style.display = 'none';
        instruksjoner.innerHTML = `
          <h1 id="overskrift">SLIK SPILLER DU!</h1>
          <span class="sirkusbakgrunn">&#127914;</span>
        `;
      } else {
        instruksjoner.style.display = 'none';
        innhold.style.display = 'block';
        $("#innhold").load(filnavn + ".html");
      }

      // Fjern aktiv klasse fra alle knapper
      document.querySelectorAll('.meny button').forEach(knapp => {
      knapp.classList.remove('aktiv');
      });

      const aktivKnapp = document.querySelector(`#${filnavn}Knapp`);
      if (aktivKnapp) {
        aktivKnapp.classList.add('aktiv');
      }
    }
    // Last forsiden automatisk ved oppstart
    document.addEventListener('DOMContentLoaded', () => {
    visSide('Instruksjoner');
  });