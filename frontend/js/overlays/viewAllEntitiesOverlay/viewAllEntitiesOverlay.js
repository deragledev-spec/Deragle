import {setupEntitiesView} from "./viewAllEntitiesOverlayLogic.js";

// GETTING STORED ENTITIES
import {getStoredEntities,getInitialStoredEntities} from "../../entities.js";

export function renderViewAllEntitiesOverlay(){

  let entities = null;
  entities = getStoredEntities();

  if (!entities || entities.length === 0){
    entities = getInitialStoredEntities();
  }

  if (!entities || entities.length === 0){
    console.log("No entities found to render view all overlay");
    return null;
  }

  return setupEntitiesView(entities); 
}