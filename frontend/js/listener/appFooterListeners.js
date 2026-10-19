// SEARCH listeners

// PAGES 
import {renderHomeScreen} from "../pages/homePage/homePage.js";

import {renderPulsePage} from "../pages/pulsePage/pulsePage.js";

import {renderSearchScreen} from "../pages/searchPage/searchPage.js";

import {renderReviewScreen} from "../pages/reviewPage/reviewPage.js";

// OVERLAYS
import {renderSearchOverlay} from "../overlays/searchOverlay/searchOverlay.js";

// getting screen manager func 
import {getScreenManager} from "../manager/screenManager.js";

export function addAppFooterListeners(){
  
  console.log("Initilizing app footer listeners..");
  
  const app = document.querySelector("#app");
  
  if (!app){
    console.log("App not found || App : ",app)
    return 
  }
  
  // getting screenManager
  const screenManager = getScreenManager();
  
  const footer = app.querySelector(".app-footer")
  
  if (!footer){
    console.log("App footer not found || footer : ",footer)
    return 
  } 
  
  setButtonsListeners(footer,screenManager);
  
  console.log("Footer listeners initilized successfully !");
}

function setButtonsListeners(footer,screenManager){
  
  const pulseBtn = footer.querySelector(".pulse__btn");
  const homeBtn = footer.querySelector(".home__btn");
  const searchBtn = footer.querySelector(".search__btn");
  const reviewBtn = footer.querySelector(".review__btn");
  
  if(pulseBtn){
    
    pulseBtn.addEventListener("click", async ()=>{
      await screenManager.show("pulse",renderPulsePage);
      
    })
  } else{
    console.log("pulseBtn not found || pulseBtn : ",pulseBtn);
  }
  
  if(homeBtn){
    
    homeBtn.addEventListener("click", async ()=>{
      await screenManager.show("home",renderHomeScreen);
      
    })
  } else{
    console.log("homeBtn not found || pulseBtn : ",pulseBtn);
  }
  
  if(searchBtn){
    
    searchBtn.addEventListener("click", async ()=>{
      await screenManager.show("search",renderSearchScreen);
    })
  } else{
    console.log("searchBtn not found || searchBtn : ",searchBtn);
  }
  
  if(reviewBtn){
    
    reviewBtn.addEventListener("click", async ()=>{
      await screenManager.show("review",renderReviewScreen);
    })
  } else{
    console.log("reviewBtn not found || reviewBtn : ",reviewBtn);
  }
}