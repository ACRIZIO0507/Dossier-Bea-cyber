/* Bea & Cyber — interações principais */
document.addEventListener("DOMContentLoaded", function () {
  // Efeito glitch
  document.querySelectorAll(".glitch").forEach(function (title) {
    var delay = (Math.random() * -5).toFixed(2) + "s";
    title.style.setProperty("--d", delay);
  });

  // Filtros dos projetos
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".card");
  var emptyMessage = document.getElementById("vazio");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.dataset.f;
      var visibleCount = 0;

      chips.forEach(function (item) {
        item.setAttribute("aria-pressed", item === chip ? "true" : "false");
      });

      cards.forEach(function (card) {
        var shouldShow = filter === "all" || card.dataset.c === filter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount++;
      });

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
      }
    });
  });

  // Tema claro e escuro
  var themeButton = document.getElementById("th");

  if (themeButton) {
    var themeIcon = themeButton.querySelector(".theme-icon");

    function isDarkTheme() {
      var selectedTheme = document.documentElement.dataset.theme;
      if (selectedTheme) return selectedTheme === "dark";

      return window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    function updateThemeIcon() {
      if (themeIcon) {
        themeIcon.textContent = isDarkTheme() ? "☀️" : "🌙";
      }
    }

    themeButton.addEventListener("click", function () {
      document.documentElement.dataset.theme =
        isDarkTheme() ? "light" : "dark";
      updateThemeIcon();
    });

    updateThemeIcon();
  }
});
