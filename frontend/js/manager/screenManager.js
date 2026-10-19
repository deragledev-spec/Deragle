let screenManager = null;

export function getScreenManager(){
  
  if (screenManager){
    return screenManager;
  }
  
  try{
    // getting app
    const app = document.querySelector("#app");
    const screenContainer = app.querySelector(".app-screens");
    
    if (!app){
      console.log("App not found || App : ",app)
      return 
    }
    
    // creating screen manager object
    screenManager = {
      
      screens : new Map(), // Map stores already-created screen DOM elements.
      
      currentScreen : null,
      history : [],
      
      async show(name,render){
        // getting requested screen if existed
        let screen = this.screens.get(name);
        
        
        if (!screen){
          screen = await render();
        
          screen.dataset.screen = name;
          screen.classList.add("app-screen");
        
          this.screens.set(name, screen);
          screenContainer.appendChild(screen);
        }
        
        // If another screen is currently open,
        // save it into navigation history
        if (this.currentScreen && this.currentScreen !== screen){

          this.history.push(this.currentScreen);
          
          this.history = [...new Set(this.history)];
        
          this.currentScreen.classList.add("hidden");
        }
        
        // show requested screen
        screen.classList.remove("hidden");
        
        this.currentScreen = screen;
        
        // Update navigation buttons
        this.updateActiveButton(name);
        
        console.log("Current screen history : ",this.history)
      },
      
      updateActiveButton(name){
        const btns = document.querySelectorAll("[data-screen]");
        btns.forEach((btn)=>{
          const div = btn.querySelector(".app-footer__btn_content");

          if (!div) return;
      
          div.classList.toggle(
            "app-footer__btn_content--active",
            btn.dataset.screen === name
          );
        })
      },
      
      back(){
        if (this.history.length === 0){

          console.log("No previous screen");

          return;
        }


        // Get previous screen
        const previousScreen = this.history.pop();


        // Hide current
        this.currentScreen.classList.add("hidden");


        // Show previous
        previousScreen.classList.remove("hidden");


        // Make previous screen current
        this.currentScreen = previousScreen;


        // Update active button
        this.updateActiveButton(previousScreen.dataset.screen);
      }
    }
    
    return screenManager;
    
  } catch(err){
    
    console.log("Error occured while displaying screen || Error : ",err);
    
  }
}