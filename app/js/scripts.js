var mapClicker = document.querySelector(".map");
var popOver = document.querySelector(".popover");

mapClicker.addEventListener("click", show);

function show(e) {
  popOver.classList.toggle("showme");
  e.preventDefault();
}
