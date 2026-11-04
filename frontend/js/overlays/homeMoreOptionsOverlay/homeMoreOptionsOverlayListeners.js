import {
  getOverlaysManager
} from "../../manager/overlaysManager.js";

const overlaysManager = getOverlaysManager();

export function setupListeners(screen){
  setupBackEvent(screen)
}

function setupBackEvent(screen){
  const btn = screen.querySelector(".option-back-button");
  
  btn.addEventListener("click",()=> {
    overlaysManager.close()
  })
}