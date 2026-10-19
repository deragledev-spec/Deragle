import {setupEntityDetailsScreen} from "./entityDetailsOverlayLogic.js";

export function renderEntityDetailsOverlay(entity){
  const screen = setupEntityDetailsScreen(entity);
  return screen;
}