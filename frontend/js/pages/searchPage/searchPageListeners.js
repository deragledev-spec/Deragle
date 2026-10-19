import {
  getOverlaysManager
} from "../../manager/overlaysManager.js";

// GETTING SEARCH OVERLAY 
import {
  renderSearchOverlay
} from "../../overlays/searchOverlay/searchOverlay.js";

// ARTICLES MANAGER 
import {managerArticlesRequest} from "../../services/apiCallManager.js";

// ENTITY SCREEN OVERLAY 
import {
  renderEntityScreen
} from "../../overlays/entityScreenOverlay/entityScreenOverlay.js";;

import {
  addPill
} from "../../overlays/searchOverlay/searchOverlayListeners.js";

const overlaysManager = getOverlaysManager();

export function setupSearchPageListeners(screen,wrapper){
  
  // SETTING HEADER LISTENER 
  setHeaderListener(screen,wrapper);
  
  // ENTITIES PILLS LISTENER 
  setCategoriesPillsListener(screen,wrapper)
}

function setHeaderListener(screen,wrapper){
  
  const header = wrapper.querySelector(".searchPage__searchBar");
  
  header.addEventListener("click",()=> {
    overlaysManager.open(null,renderSearchOverlay,screen,wrapper)
  })
}

function setCategoriesPillsListener(screen,wrapper){
  
  const categoryCont = screen.querySelector(".search-categories")
  
  console.log("category container length : ",categoryCont)
  
  const categories =  categoryCont.querySelectorAll(".search-category");
  
  categories.forEach(category => {
    const pills = category.querySelectorAll(".search-entity-card");
    pills.forEach( pill => {
      pill.addEventListener("click", async ()=>{
        const entity = pill.entityObj;
        const articles = await managerArticlesRequest(entity.id);
      
        const data = {
          "entity": entity,
          "articles": articles
        }
      
        overlaysManager.open(data,renderEntityScreen,screen,wrapper);
        addPill(entity);
      })
    })
  })
  
}