import {
  createEntityScreen,
  createEntityScreenHeader,
  createEntityCardsCont
} from "./entityScreenOverlayDOM.js";

import {createPulseCard} from "../../pages/pulsePage/pulsePageDOM.js";

import {
  addCardListeners
} from "../../pages/pulsePage/setPulsePageListeners.js";

import {
  setupEntityScreenOverlayListeners
} from "./entityScreenOverlayListeners.js"

export function setupEntityScreen(entity,articles){
  const screen = createEntityScreen();
  screen.appendChild(createEntityScreenHeader(entity.name));
  const cont = renderEntityContainer(articles);
  screen.appendChild(cont);
  setupEntityScreenOverlayListeners(entity,screen)
  return screen
}

function renderEntityContainer(articles){
  const fragment = document.createDocumentFragment();
  const cont = createEntityCardsCont();
  articles.forEach(article => {
    const card = createPulseCard(article);
    addCardListeners(card,article);
    fragment.appendChild(card);
  })
  // pulse card listenres must be added here 
  cont.appendChild(fragment);
  return cont;
}