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
      <div style="display:flex; justify-content:center; align-items:center; height:100vh;">
        <button id="spillKnapp" style="padding:20px 40px; font-size:20px; border:none; border-radius:10px; background-color:green; color:white; cursor:pointer;">
          Spill
        </button>
      </div>
    `;
    const bilde = document.createElement('img');
    bilde.src = 'https://cdn.pixabay.com/photo/2025/08/28/07/49/circus-tent-9801408_960_720.png';
    bilde.alt = 'sirkusbildet';
    bilde.classList.add('sirkusbakgrunn'); // 🔗 Koble bildet til CSS-stylingen

  document.body.appendChild(bilde);
  
  // knapp til "spill"
  const spillKnapp = document.getElementById('spillKnapp');
  if (spillKnapp) {
    spillKnapp.addEventListener('click', () => {
      visSide('spill'); // Dette laster spill.html
    });
}
  } else if (filnavn === 'spill') {
  $("#innhold").load("spill.html", function () {
    // Last JS og CSS hvis du har spill.js/spill.css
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

