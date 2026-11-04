import * as DOM from "./homeMoreOptionsOverlayDOM.js";

import {setupListeners} from './homeMoreOptionsOverlayListeners.js';

export function createMoreOptionsScreen(){
  
  const screen = DOM.createMoreOptionsScreen();
  
  const header = DOM.createOptionsHeader();
  
  const heroSection = DOM.createHeroSection();
  
  const optionSection = DOM.createOptionsSection();
  
  const footer = DOM.createMoreOptionFooter();
  
  screen.append(
    header,
    heroSection,
    optionSection,
    footer
  )
  setupListeners(screen)
  
  return screen;
}