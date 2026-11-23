// initilizing entities
import {
  initInitialEntities,
  initEntities
} from "../entities.js";

// getting app footer
import {renderAppFooter} from "../globalLogic.js/layout.js";

// getting app footer listener
import {
  addAppFooterListeners
} from '../listener/appFooterListeners.js';

// PAGES  
import {renderHomeScreen} from "../pages/homePage/homePage.js";

import {renderSearchScreen} from "../pages/searchPage/searchPage.js";

import {renderReviewScreen} from "../pages/reviewPage/reviewPage.js";

// getting screen manager func 
import {getScreenManager} from "../manager/screenManager.js";



export async function initRouter(app){
  /** It manages all the screen of the page */
  
  // creating screen manager 
  const screenManager = getScreenManager();
  
  if(!screenManager){
    console.log("Router check - Screen manager not found || screenManager : ",screenManager);
  }
  
  // initilizing initial entities for this session
  try{
    await initInitialEntities();
  } catch(err){
    console.log(`Error occured while initilizing entities || Error : ${err}`);
  }
  
  // appending appFooter
  const appFooter = renderAppFooter();
  appFooter.classList.add("hidden");
  
  if(appFooter){
    
    app.append(
      appFooter
      );
      
  }
  // setting app footer listeners 
  addAppFooterListeners()
  
  try{
    
    await screenManager.show("home",renderHomeScreen)
    
    // getting splash screen 
    const splashScreen = document.querySelector(".splashscreen");
    
    // removing splash screen 
    if(splashScreen){
      splashScreen?.classList.add("hidden");
      appFooter.classList.remove("hidden");
    }
    
    console.log("App rendered successfully!");
    
  } catch(err){
    console.log(`Error occured while rendering app : Error - ${err}`);
  }

  // NOW GETTING ALL THE ENTITIES AND STORING THEM IN THE LOCALLY FOR THIS SESSION
  try{
    await initEntities();
  } catch(err){
    console.log(`Error occured while initilizing entities || Error : ${err}`);
  }

}