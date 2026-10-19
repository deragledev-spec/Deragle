// OVERLAYS MANAGER 
import {getOverlaysManager} from "../../manager/overlaysManager.js";


const overlaysManager = getOverlaysManager();

export function setListeners(screen){
  const backBtn = screen.querySelector(".entity-details-overlay--back-btn");
  
  if (backBtn){
    backBtn.addEventListener("click",()=>{
      overlaysManager.close();
    })
  }
}