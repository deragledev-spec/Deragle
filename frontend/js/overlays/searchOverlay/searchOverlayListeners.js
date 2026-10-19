import {getStoredEntities} from "../../entities.js";
import {
  createSuggestedItem
} from "./searchOverlayDOM.js";

// OVERLAYS MANAGER 
import {getOverlaysManager} from "../../manager/overlaysManager.js";

// ARTICLES MANAGER 
import {managerArticlesRequest} from "../../services/apiCallManager.js";

// ENTITY SCREEN OVERLAY 
import {
  renderEntityScreen
} from "../entityScreenOverlay/entityScreenOverlay.js";

const overlaysManager = getOverlaysManager();

export function setupSearchOverlayListeners(entities,screen){
  
  // INITIAL LISTENERS 
  setBackButtonListener(screen);
  setInitialContainerItemsListner(screen);
  
  
  setInputFieldListener(entities,screen);
  
}

// OVERLAY BACK BTN LISTENER 
function  setBackButtonListener(screen){
  const backBtn = screen.querySelector(".backArrowCont");
  backBtn.addEventListener("click",()=> {
    overlaysManager.close()
  })
}

function setInitialContainerItemsListner(screen){
  const container = screen.querySelector(".suggestionCont");
  
  const items = container.querySelectorAll(".suggestedItem");
  
  items.forEach( item => {
    addSuggestedItemsListener(item,item.entity_obj,screen)
  })
}

function setInputFieldListener(entities,screen){
  const inputField = screen.querySelector(".search-input");
  const container = screen.querySelector(".suggestionCont");
  
  inputField.addEventListener("input",(e)=>{
    
    container.innerHTML = "";
    
    const query = e.target.value.trim().toLowerCase();
    
    if(!entities){
      console.log("Entities not found - Entities : ",entities)
      return 
    }
    
    const matches = entities.filter(entity=>
      entity.name.toLowerCase().includes(query)
    ).slice(0,10);
    
    const fragment = document.createDocumentFragment()
    
    matches.forEach((match)=>{
      const item = createSuggestedItem(match)
      addSuggestedItemsListener(item,match,screen)
      fragment.appendChild(item);
    })
    
    container.appendChild(fragment);
    
  })
}

function addSuggestedItemsListener(item,entity,screen){
  
  const baseScreen = document.querySelector(".search__screen");
  const wrapper = baseScreen.querySelector(".search_screen_layout--wrapper");
  
  if (item){
    item.addEventListener("click",async () => {
      const articles = await managerArticlesRequest(entity.id);
      
      const data = {
        "entity": entity,
        "articles": articles
      }
      
      overlaysManager.open(data,renderEntityScreen,baseScreen,wrapper)
      addPill(entity);
    })
  }
}

export function addPill(entity) {
  
  const app = document.querySelector("#app");
  
  const pill_cont = app.querySelector(".pills__container");
  
  const pills = app.querySelectorAll(".pill__btn");

  const button = document.createElement("button");
  
  // Remove existing pill of the same entity
  pills.forEach((pill) => {
    if (pill.dataset.id === String(entity.id)) {
      if (pill.classList.contains("pill__btn--active")){
        pill.remove();
        button.classList.add("pill__btn--active");
      } else{
        pill.remove();
      }
    }
  });
  
  button.classList.add("pill__btn");
  
  button.textContent = entity.name;
  
  button.dataset.id = entity.id;
  
  pill_cont.prepend(button);
  
  // Keep maximum 15 pills
  const updatedPills = pill_cont.querySelectorAll(".pill__btn");
  
  if (updatedPills.length > 15) {
    updatedPills[updatedPills.length - 1].remove();
  }
}
