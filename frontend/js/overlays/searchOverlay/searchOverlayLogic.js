import {getStoredEntities} from "../../entities.js";

import {
  createSearchScreen,
  createSearchHeader,
  createSuggestionContainer,
  createSuggestedItem
} from "./searchOverlayDOM.js";

// ADDING LISTENERS 
import {
  setupSearchOverlayListeners
} from "./searchOverlayListeners.js";


export function setupSearchOverlay(){
  const screen = createSearchScreen();
  
  const wrapper = document.createElement("div");
  wrapper.classList.add("search_overlay_layout--wrapper");
  
  const header = createSearchHeader()
  
  const container = createSuggestionContainer();
  
  const entities = getStoredEntities();
  
  const fragment = document.createDocumentFragment();
  let itemCount = 0 ;
  while (itemCount < 15 && itemCount < entities.length){
    const item = createSuggestedItem(entities[itemCount]);
    fragment.appendChild(item);
    itemCount += 1;
  }
  
  
  container.appendChild(fragment);
  
  wrapper.append(
    header,
    container
  );
  screen.appendChild(wrapper);
  
  setupSearchOverlayListeners(entities,screen)
  
  return screen;
}

