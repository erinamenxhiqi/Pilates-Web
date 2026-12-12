// ===== DARK MODE =====
// This file is loaded in the <head> of every page, so the right colours
// are used before the page appears (no white flash).
// Everything is inside functions so these names don't clash with
// the other JS files.

// 1. Turn dark mode on right away if the visitor chose it before
function loadSavedTheme() {
  let savedTheme = "";

  // try/catch: some browsers block saving, then we just start in light mode
  try {
    savedTheme = localStorage.getItem("cloud9-theme");
  } catch (error) {
    savedTheme = "";
  }

  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  }
}

// 2. Connect the moon / sun button when the page has loaded
function setupThemeButton() {
  let themeButton = document.getElementById("themeToggle");

  if (!themeButton) {
    return;
  }

  updateButtonLabel(themeButton);

  themeButton.onclick = function () {
    document.documentElement.classList.toggle("dark");

    // Remember the choice for the next page and the next visit
    try {
      if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("cloud9-theme", "dark");
      } else {
        localStorage.setItem("cloud9-theme", "light");
      }
    } catch (error) {
      // saving is blocked: dark mode still works on this page
    }

    updateButtonLabel(themeButton);
  };
}

// 3. Screen readers: say what the button will do
function updateButtonLabel(button) {
  if (document.documentElement.classList.contains("dark")) {
    button.setAttribute("aria-label", "Switch to light mode");
  } else {
    button.setAttribute("aria-label", "Switch to dark mode");
  }
}

loadSavedTheme();
document.addEventListener("DOMContentLoaded", setupThemeButton);
