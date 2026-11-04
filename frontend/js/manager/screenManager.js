let screenManager = null;

let loader = null;
let loadingCount = 0;

function setLoading(active) {
if (!loader) {
loader = document.querySelector(".loadingScreen");
}

if (!loader) return;

loadingCount = Math.max(0, loadingCount + (active ? 1 : -1));

loader.classList.toggle("hidden", loadingCount === 0);
}

export function getScreenManager() {
if (screenManager) {
return screenManager;
}

try {
const app = document.querySelector("#app");

if (!app) {
  console.log("App not found || App:", app);
  return;
}

const screenContainer = app.querySelector(".app-screens");

if (!screenContainer) {
  console.error("Screen container not found");
  return;
}

screenManager = {
  screens: new Map(),
  currentScreen: null,
  history: [],

  async show(name, render) {
    setLoading(true);

    try {
      let screen = this.screens.get(name);

      if (!screen) {
        screen = await render();

        screen.dataset.screen = name;
        screen.classList.add("app-screen");

        this.screens.set(name, screen);
        screenContainer.appendChild(screen);
      }

      if (this.currentScreen && this.currentScreen !== screen) {
        this.history.push(this.currentScreen);
        this.history = [...new Set(this.history)];

        this.currentScreen.classList.add("hidden");
      }

      screen.classList.remove("hidden");

      this.currentScreen = screen;

      this.updateActiveButton(name);

      console.log("Current screen history:", this.history);
    } catch (err) {
      console.error("ERROR WHILE DISPLAYING SCREEN:", err);
    } finally {
      setLoading(false);
    }
  },

  updateActiveButton(name) {
    const btns = document.querySelectorAll("[data-screen]");

    btns.forEach((btn) => {
      const div = btn.querySelector(".app-footer__btn_content");

      if (!div) return;

      div.classList.toggle(
        "app-footer__btn_content--active",
        btn.dataset.screen === name
      );
    });
  },

  back() {
    if (this.history.length === 0) {
      console.log("No previous screen");
      return;
    }

    setLoading(true);

    try {
      const previousScreen = this.history.pop();

      this.currentScreen?.classList.add("hidden");

      previousScreen.classList.remove("hidden");

      this.currentScreen = previousScreen;

      this.updateActiveButton(previousScreen.dataset.screen);
    } catch (err) {
      console.error("ERROR WHILE GOING BACK:", err);
    } finally {
      setLoading(false);
    }
  }
};

return screenManager;

} catch (err) {
console.log(
"Error occurred while initializing screen manager:",
err
);
}
}