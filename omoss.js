document.addEventListener('DOMContentLoaded', () => {
  const omossSection = document.querySelector('.omoss-side');
  if (omossSection) {
    console.log("Om oss-seksjonen er lastet inn!");
  }
});

$(document).ready(function() {
  $("img").css("opacity", 0.5);

  $("img").hover(
    function() {
      $(this).stop().animate({opacity: 1}, 300);
    },
    function() {
      $(this).stop().animate({opacity: 0.5}, 300);
    }
  );

  // Vis/skjul tekst ved hover
  $(".member").hover(
    function() {
      $(this).find(".tekst").stop().slideDown(300); // Vis tekst når musen er over
    },
    function() {
      $(this).find(".tekst").stop().slideUp(300);   // Skjul tekst når musen går bort
    }
  );
});

const lyd = document.getElementById("bakgrunnMusikk");
if (lyd && !lyd.paused) {
  lyd.pause();
  }