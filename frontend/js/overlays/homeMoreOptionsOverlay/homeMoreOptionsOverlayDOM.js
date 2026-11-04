export function createMoreOptionsScreen(){
  const screen = document.createElement("div");
  screen.classList.add("options-overlay");
  return screen;
}

export function createOptionsHeader(){
  const header = document.createElement("div");
  header.className = "options-header";
  
  const button = document.createElement("button");
  button.className = "option-back-button";
  button.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="1f1f1f"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
  `;
  
  const headerText = document.createElement("div");
  headerText.className = "header-copy";
  headerText.innerHTML = `
    <h1>More Options</h1>
    <p>Everything else, in one place.</p>
  `;
  
  header.append(
    button,
    headerText
  );
  
  return header;
}

export function createHeroSection(){
  const section = document.createElement("div");
  section.className = "options-intro";
  section.innerHTML = `
    <div class="eyebrow">
      <span class="eyebrow-dot"></span>
      YOUR DERAGLE SPACE
    </div>
  `;
  return section;
}

const THEMES = [
  {
    name: "Lavender",
    icon: "🌸",
    className: ""
  },
  {
    name: "Black",
    icon: "🌙",
    className: "theme-black"
  }
];

const THEME_STORAGE_KEY = "deragle-theme";


export function createOptionsSection() {
  const section = document.createElement("div");

  section.innerHTML = `
    <div class="section-heading">
      <h3 id="options-title">Explore options</h3>
    </div>

    <div class="options-list">

      <a class="option-card" href="/about.html">
        <div class="option-icon">
          <svg viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 11v5"></path>
            <path d="M12 8h.01"></path>
          </svg>
        </div>

        <div class="option-copy">
          <h4>About Deragle</h4>
          <p>Discover our purpose, vision and story.</p>
        </div>

        <span class="option-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </span>
      </a>

      <div class="option-card theme-toggle" role="button" tabindex="0">
        <div class="option-icon" id="themeIcon">🌸</div>

        <div class="option-copy">
          <h4 id="themeName">Lavender</h4>
        </div>
      </div>

    </div>
  `;

  const themeToggle = section.querySelector(".theme-toggle");
  const themeIcon = section.querySelector("#themeIcon");
  const themeName = section.querySelector("#themeName");

  // Apply theme and update toggle UI
  function applyTheme(theme) {
    document.body.classList.remove("theme-black", "theme-white");

    if (theme.className) {
      document.body.classList.add(theme.className);
    }

    themeIcon.textContent = theme.icon;
    themeName.textContent = theme.name;
  }

  // Load saved theme
  let savedTheme;

  try {
    savedTheme = JSON.parse(
      localStorage.getItem(THEME_STORAGE_KEY)
    );
  } catch (error) {
    savedTheme = null;
  }

  const initialTheme =
    THEMES.find(theme => theme.name === savedTheme?.name) ||
    THEMES[0];

  applyTheme(initialTheme);

  // Save and switch theme
  function switchTheme() {
    const currentIndex = THEMES.findIndex(
      theme => theme.name === themeName.textContent
    );

    const nextTheme = THEMES[
      (currentIndex + 1) % THEMES.length
    ];

    applyTheme(nextTheme);

    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify(nextTheme)
    );
  }

  themeToggle.addEventListener("click", switchTheme);

  themeToggle.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      switchTheme();
    }
  });

  return section;
}


export function createMoreOptionFooter(){
  const div = document.createElement("div");
  div.innerHTML = `
    <section class="about-card" aria-labelledby="about-heading">
  
      <div class="about-brand">
  
        <div class="brand-mark" aria-hidden="true">D</div>
  
        <div>
          <h2 class="brand-name" id="about-heading">Deragle</h2>
          <p class="brand-tagline">Track what matters to you!</p>
        </div>
  
      </div>
  
      <p class="about-description">
        Deragle is a discovery and tracking platform built around
        the things people care about. Explore artists, music groups,
        games, companies and other interests, then keep up with
        the updates available for the entities you follow.
        <br><br>
        Can't find something you're looking for? Send a request
        through feedback and help us discover what to add next.
      </p>
  
      <a class="about-link" href="/about.html">
        Get to know Deragle
  
        <svg viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </a>
  
    </section>
  
  
    <!-- FOOTER -->
  
    <footer class="options-footer">
  
      <div class="footer-brand">
        DERAGLE
      </div>
  
      <p class="footer-note">
        Discover what matters.<br>
        Keep up with what interests you.
      </p>
  
    </footer>
  `;
  
  return div;
}