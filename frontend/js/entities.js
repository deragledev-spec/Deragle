import { 
  getInitialEntities,
  getEntities
 } from "./api/pulseApi.js";

let initialEntities = [];
let entities = [];

export async function initInitialEntities() {
  // Fetch entities only once during app startup
  if (entities.length > 0) {
    console.log(`Entities not found ${entities}`)
    return entities;
  }

  initialEntities = await getInitialEntities();
  return initialEntities;
}

export async function initEntities(){
  if (entities.length > 0){
    console.log(`Entities not found ${entities}`)
    return entities;
  }

  entities = await getEntities();
  return entities
}

export function getInitialStoredEntities() {
  return initialEntities;
}

export function getStoredEntities() {
  return entities;
}