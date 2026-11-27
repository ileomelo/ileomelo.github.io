const root = document.documentElement;
const darkPreference = matchMedia("(prefers-color-scheme: dark)");
const themeKey = "leonardo-melo-theme";
let selectedTheme;

try {
  selectedTheme = localStorage.getItem(themeKey);
} catch {
  // The theme can still be changed when storage is unavailable.
}

if (selectedTheme === "light" || selectedTheme === "dark") {
  root.dataset.theme = selectedTheme;
}

document.addEventListener("DOMContentLoaded", () => {
  const themeButton = document.querySelector(".theme-toggle");

  function updateButton() {
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : darkPreference.matches;
    themeButton.setAttribute("aria-pressed", String(dark));
  }

  updateButton();
  themeButton.hidden = false;

  themeButton.addEventListener("click", () => {
    const dark = themeButton.getAttribute("aria-pressed") === "true";
    root.dataset.theme = dark ? "light" : "dark";
    updateButton();

    try {
      localStorage.setItem(themeKey, root.dataset.theme);
    } catch {
      // The selected theme remains active for this page.
    }
  });

  darkPreference.addEventListener("change", updateButton);
});
