function visSide(filnavn) {
  const innhold = document.getElementById('innhold');

  // Fjern eventuell bakgrunnsbilde
  const eksisterendeBakgrunn = document.querySelector('.sirkusbakgrunn');
  if (eksisterendeBakgrunn) {
    eksisterendeBakgrunn.remove();
  }

  // Tøm innhold før du legger inn nytt
  innhold.innerHTML = "";

  if (filnavn === 'forside') {
    innhold.innerHTML = `
      <h1 id="overskrift">Om å gjøre å <span id="ingress">bare</span> slå klovnene</h1>
        <button id="spillKnapp">Spill</button>
    `;
    const bilde = document.createElement('img');
    bilde.src = 'https://cdn.pixabay.com/photo/2025/08/28/07/49/circus-tent-9801408_960_720.png';
    bilde.alt = 'sirkusbildet';
    bilde.classList.add('sirkusbakgrunn'); // 🔗 Koble bildet til CSS-stylingen

  document.body.appendChild(bilde);
  
  // knapp til "spill"
if (spillKnapp) {
  spillKnapp.addEventListener('click', () => {
    /* Når man trykker på spillknappen begynner musikken og man kommer til spillsiden */
    const lyd = document.getElementById("bakgrunnMusikk");

    // De fleste nettlesere blokkerer lyd før et klikk.
    // Denne gjør at lyden starter etter første brukerklikk.
    document.addEventListener("click", () => {
      if (lyd.paused) lyd.play();
    }, { once: true }); // 'once: true' gjør at det bare skjer én gang

    // Start musikken når spillet åpnes
    lyd.play();

    // Vis spillsiden
    visSide('spill');
  });
}

// Funksjon for å vise en side og håndtere lyd
function visSide(side) {
  const lyd = document.getElementById("bakgrunnMusikk");

  // Hvis du bruker flere seksjoner (f.eks. div’er med klassen .side)
  // kan du skjule alle og vise bare den valgte:
  document.querySelectorAll('.side').forEach(s => s.style.display = 'none');
  document.getElementById(side).style.display = 'block';

  // Når man går bort fra spillsiden → stopp musikken
  if (side !== 'spill' && !lyd.paused) {
    lyd.pause();
    lyd.currentTime = 0; // starter fra begynnelsen neste gang
  }
}


} else if (filnavn === 'spill') {
  $("#innhold").load("spill.html", function () {
    // Last spill.js
    const eksisterendeScript = document.querySelector(`script[src="spill.js"]`);
    if (!eksisterendeScript) {
      const script = document.createElement("script");
      script.src = "spill.js";
      script.defer = true;
      document.body.appendChild(script);
    }

    // Last spill.css hvis du har det
    const eksisterendeCSS = document.querySelector(`link[href="spill.css"]`);
    if (!eksisterendeCSS) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "spill.css";
      document.head.appendChild(css);
    }
  });

  const bilde = document.createElement('img');
  bilde.src = 'https://cdn.pixabay.com/photo/2025/08/28/07/49/circus-tent-9801408_960_720.png';
  bilde.alt = 'sirkusbildet';
  bilde.classList.add('sirkusbakgrunn');
  document.body.appendChild(bilde);


  } else {
  $("#innhold").load(filnavn + ".html", function () {
    // Last JS
    const eksisterendeScript = document.querySelector(`script[src="${filnavn}.js"]`);
    if (eksisterendeScript) eksisterendeScript.remove();

    const script = document.createElement("script");
    script.src = filnavn + ".js";
    script.defer = true;
    document.body.appendChild(script);

    // Last CSS
    const eksisterendeCSS = document.querySelector(`link[href="${filnavn}.css"]`);
    if (!eksisterendeCSS) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = filnavn + ".css";
      document.head.appendChild(css);
    }
  });
}

  document.querySelectorAll('.meny button').forEach(knapp => {
    knapp.classList.remove('aktiv');
  });

  const aktivKnapp = document.querySelector(`#${filnavn}Knapp`);
  if (aktivKnapp) {
    aktivKnapp.classList.add('aktiv');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  visSide('forside');
});


// Lag container for tickets
const container = document.createElement("div");
container.id = "ticket-container";
document.body.appendChild(container);

// Funksjon for å lage en ticket
function createTicket() {
const ticket = document.createElement("div");
ticket.className = "ticket";
ticket.textContent = "🎟️";

// Tilfeldig horisontal posisjon
ticket.style.left = Math.random() * 100 + "vw";

// Tilfeldig varighet mellom 5-10 sekunder
ticket.style.animationDuration = 5 + Math.random() * 5 + "s";

container.appendChild(ticket);

// Fjern når animasjonen er ferdig
ticket.addEventListener("animationend", () => {
ticket.remove();
});
}

// Lag nye tickets jevnlig
setInterval(createTicket, 300);






