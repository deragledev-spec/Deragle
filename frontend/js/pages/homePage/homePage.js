import {
  setupHomePageScreen
} from "./homePageLogic.js"

export function renderHomeScreen(){
  const homePage = setupHomePageScreen();
  return homePage;
}