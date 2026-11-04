let overlaysManager = null;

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
        setLoading(true);
    
        try {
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
    
          if (!this.currentOverlay) {
            this.screen = screen;
    
            this.screen?.classList.add("hidden");
            this.footer?.classList.add("hidden");
          } else {
            this.currentOverlay.classList.add("hidden");
            this.history.push(this.currentOverlay);
          }
    
          container.appendChild(overlay);
    
          overlay.classList.remove("hidden");
    
          this.currentOverlay = overlay;
        } catch (err) {
          console.error("ERROR WHILE OPENING OVERLAY:", err);
        } finally {
          setLoading(false);
        }
      },
    
      close() {
        if (!this.currentOverlay) {
          return;
        }
    
        setLoading(true);
    
        try {
          this.currentOverlay.remove();
    
          const previousOverlay = this.history.pop();
    
          if (previousOverlay) {
            previousOverlay.classList.remove("hidden");
            this.currentOverlay = previousOverlay;
            return;
          }
    
          this.currentOverlay = null;
    
          this.screen?.classList.remove("hidden");
          this.footer?.classList.remove("hidden");
    
          this.screen = null;
        } catch (err) {
          console.error("ERROR WHILE CLOSING OVERLAY:", err);
        } finally {
          setLoading(false);
        }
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