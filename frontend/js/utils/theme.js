const themeToggle = document.querySelector(".theme-toggle");

const themes = [
  {
    name: "Lavender",
    className: "",
    icon: "🌸"
  },
  {
    name: "Black",
    className: "theme-black",
    icon: "🌙"
  },
  {
    name: "White",
    className: "theme-white",
    icon: "☀️"
  }
];

let currentTheme = 0;

themeToggle.addEventListener("click", () => {
  // Remove previous theme classes
  document.body.classList.remove("theme-black", "theme-white");

  // Move to the next theme
  currentTheme = (currentTheme + 1) % themes.length;

  // Apply selected theme
  const selectedTheme = themes[currentTheme];

  if (selectedTheme.className) {
    document.body.classList.add(selectedTheme.className);
  }

  // Update button
  themeToggle.textContent =
    `${selectedTheme.icon} ${selectedTheme.name}`;
});