import {
  setupEntityScreen
} from "./entityScreenOverlayLogic.js";

export function renderEntityScreen(data){
  
  const entity = data?.["entity"];
  const articles = data?.["articles"];
  
  const entityOverlay =  setupEntityScreen(entity,articles);
  
  return entityOverlay;
}