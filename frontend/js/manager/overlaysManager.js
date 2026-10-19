let overlaysManager = null;

export function getOverlaysManager() {
  if (overlaysManager) {
    return overlaysManager;
  }

  try {
    overlaysManager = {
      footer: null,
      screen: null,
      currentOverlay: null,
      history: [],
      overlaysContainer: null,

      getContainer() {
        const app = document.querySelector("#app");

        if (!app) {
          console.error("APP NOT FOUND");
          return null;
        }

        if (!this.overlaysContainer) {
          this.overlaysContainer = document.createElement("div");
          this.overlaysContainer.className = "app-overlays";
          app.appendChild(this.overlaysContainer);
        }

        return this.overlaysContainer;
      },

      async open(data, render, baseScreen, screen) {
        const app = document.querySelector("#app");

        if (!app) {
          console.error("APP NOT FOUND");
          return;
        }

        if (!this.footer) {
          this.footer = app.querySelector(".app-footer");
        }

        const container = this.getContainer();

        if (!container) {
          return;
        }

        let overlay;

        try {
          overlay = data
            ? await render(data)
            : await render();
        } catch (err) {
          console.error("OVERLAY RENDER FAILED:", err);
          return;
        }

        if (!overlay) {
          console.error("OVERLAY NOT FOUND:", overlay);
          return;
        }

        if (!screen && !this.currentOverlay) {
          console.error("SCREEN NOT FOUND:", screen);
          return;
        }

        // Preserve the underlying screen when opening
        // the first overlay.
        if (!this.currentOverlay) {
          this.screen = screen;

          this.screen?.classList.add("hidden");
          this.footer?.classList.add("hidden");
        } else {
          // Hide current overlay and preserve its history.
          this.currentOverlay.classList.add("hidden");
          this.history.push(this.currentOverlay);
        }

        // Add overlay to its dedicated container.
        container.appendChild(overlay);

        overlay.classList.remove("hidden");

        this.currentOverlay = overlay;
      },

      close() {
        if (!this.currentOverlay) {
          return;
        }

        // Remove the current overlay.
        this.currentOverlay.remove();

        // Restore the previous overlay, if one exists.
        const previousOverlay = this.history.pop();

        if (previousOverlay) {
          previousOverlay.classList.remove("hidden");
          this.currentOverlay = previousOverlay;
          return;
        }

        // No overlays remain: restore the original screen.
        this.currentOverlay = null;

        this.screen?.classList.remove("hidden");
        this.footer?.classList.remove("hidden");

        this.screen = null;
      }
    };

    return overlaysManager;
  } catch (err) {
    console.error(
      "ERROR WHILE INITIALIZING OVERLAYS MANAGER:",
      err
    );
  }
}