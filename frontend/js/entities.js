import { getEntities } from "./api/pulseApi.js";

let entities = [];

export async function initEntities() {
  // Fetch entities only once during app startup
  if (entities.length > 0) {
    console.log(`Entities not found ${entities}`)
    return entities;
  }

  entities = await getEntities();
  return entities;
}

export function getStoredEntities() {
  return entities;
}