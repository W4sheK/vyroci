const obrazek = document.getElementById("hudba-tlacitko");
const hudba = document.getElementById("great_expectations");

obrazek.addEventListener("click", () => {
  if (hudba.paused) {
    hudba.play();
  } else {
    hudba.pause();
  }
});
