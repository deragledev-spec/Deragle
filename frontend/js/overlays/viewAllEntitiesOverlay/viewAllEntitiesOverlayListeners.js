// ENTITY DETAILS OVERLAY 
import {renderEntityDetailsOverlay} from "../entityDetailsOverlay/entityDetailsOverlay.js";

// OVERLAYS MANAGER 
import {getOverlaysManager} from "../../manager/overlaysManager.js";

const overlaysManager = getOverlaysManager();

export function setupEntitiesViewListeners(container){
  backEvent(container);
  entityDetailsEvent(container);
}

function backEvent(container){
  const backBtn = container.querySelector(".trendingEntitiesViewAll__back");
  
  backBtn.addEventListener("click",() => {
    overlaysManager.close()
  })
  
}

function entityDetailsEvent(container){
  
  const screen = document.querySelector(".home__screen");
  
  const wrapper = screen.querySelector(".home_screen_layout--wrapper");
  
  const entitiesListItem = container.querySelectorAll(".trendingEntitiesViewAll__item")
  
  entitiesListItem.forEach( item => {
    const itemBtn = item.querySelector(".trendingEntitiesViewAll__tap")
    
    itemBtn.addEventListener("click",()=>{
      const entityObj = item.entityObj;
      
      overlaysManager.open(entityObj,renderEntityDetailsOverlay,screen,wrapper)
      
    });
    
  })
  
}