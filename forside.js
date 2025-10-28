function visSide(filnavn) {
  const innhold = document.getElementById('innhold');

// Fjern sirkusbakgrunn og salaby-bilde
  document.querySelectorAll('.sirkusbakgrunn, .salaby').forEach(el => el.remove());

// Tøm innhold før du legger inn nytt
  innhold.innerHTML = "";

  if (filnavn === 'forside') {
//Legg til sirkus-bilde:
    const bilde = document.createElement('img');
    bilde.src = 'https://cdn.pixabay.com/photo/2025/08/28/07/49/circus-tent-9801408_960_720.png';
    bilde.alt = 'sirkusbildet';
    bilde.classList.add('sirkusbakgrunn'); // 🔗 Koble bildet til CSS-stylingen
    document.body.appendChild(bilde);
 // Legg til salaby-bilde:
    const salabyBilde = document.createElement('img');
    salabyBilde.src = 'salaby.png';
    salabyBilde.alt = 'Salaby';
    salabyBilde.classList.add('salaby');
    document.body.appendChild(salabyBilde);
//legger til innhold 
    innhold.innerHTML = `
      <h1 id="overskrift"> 🎭 KLOVNEJAKTEN 🎭</h1>
        <button id="spillKnapp">Er du klar for å spille? trykk her</button>
    `;

    const spillKnapp = document.getElementById("spillKnapp");
    if (spillKnapp) {
      spillKnapp.addEventListener('click', () => { /*Når man trykker på spillknappen begynner musikken og man kommer til spillsiden*/
        const lyd = document.getElementById("bakgrunnMusikk"); /*spiller musikk*/
        document.addEventListener("click", () => {     /*de fleste nettlesere blokkerer automatisk lyd, dette får lyden til å starte etter at man har klikket*/
          if (lyd.paused) lyd.play();
        }, { once: true });
        visSide('spill');
      });
    }
} else if (filnavn === 'spill') {
  $("#innhold").load("spill.html", function () {
    // Last spill.js
    const eksisterendeScript = document.querySelector(`script[src="spill.js"]`);
    if (!eksisterendeScript) {
      const script = document.createElement("script");
      script.src = "spill.js";
      script.onload = () => {
        if (typeof window.startSpillAutomatisk === "function") {
    window.startSpillAutomatisk(); // Start spillet automatisk
  }
};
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






