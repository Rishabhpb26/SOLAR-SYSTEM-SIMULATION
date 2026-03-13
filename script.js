window.addEventListener("load", function () {
  var body = document.body;
  var universe = document.getElementById("universe");
  var solarSystem = document.getElementById("solar-system");

  function toggleClasses(element, classA, classB) {
    element.classList.toggle(classA);
    element.classList.toggle(classB);
  }

  function init() {
    body.classList.remove("view-2D", "opening");
    body.classList.add("view-3D");

    window.setTimeout(function () {
      body.classList.remove("hide-UI");
      body.classList.add("set-speed");
    }, 2000);
  }

  function setView(view) {
    universe.className = view;
  }

  document.getElementById("toggle-data").addEventListener("click", function (event) {
    event.preventDefault();
    toggleClasses(body, "data-open", "data-close");
  });

  document.getElementById("toggle-controls").addEventListener("click", function (event) {
    event.preventDefault();
    toggleClasses(body, "controls-open", "controls-close");
  });

  document.querySelectorAll("#data a").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      solarSystem.className = link.className;

      document.querySelectorAll("#data a").forEach(function (item) {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  document.querySelector(".set-view").addEventListener("click", function () {
    toggleClasses(body, "view-3D", "view-2D");
  });

  document.querySelector(".set-zoom").addEventListener("click", function () {
    toggleClasses(body, "zoom-large", "zoom-close");
  });

  document.querySelector(".set-speed").addEventListener("click", function () {
    setView("scale-stretched set-speed");
  });

  document.querySelector(".set-size").addEventListener("click", function () {
    setView("scale-s set-size");
  });

  document.querySelector(".set-distance").addEventListener("click", function () {
    setView("scale-d set-distance");
  });

  init();
});
