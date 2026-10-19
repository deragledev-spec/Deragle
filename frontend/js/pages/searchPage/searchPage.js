import {setupSearchPageScreen} from "./searchPageLogic.js";

export async function renderSearchScreen(){
  const screen = setupSearchPageScreen();
  return screen;
}