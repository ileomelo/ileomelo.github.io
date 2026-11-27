const studySwitch = document.querySelector(".study-switch");
const surfaceView = document.getElementById("estudo-superficie");
const seriesView = document.getElementById("estudo-barras");
const switchLabel = studySwitch.querySelector(".switch-label");

studySwitch.hidden = false;
studySwitch.addEventListener("click", () => {
  const showBars = seriesView.hidden;
  surfaceView.hidden = showBars;
  seriesView.hidden = !showBars;
  switchLabel.textContent = showBars ? "Ver superfície" : "Ver barras";
  studySwitch.classList.toggle("show-surface", showBars);
});
