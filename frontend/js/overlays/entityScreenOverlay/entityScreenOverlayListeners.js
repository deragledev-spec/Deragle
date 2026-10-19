import {
  getOverlaysManager
} from "../../manager/overlaysManager.js";

// ARTICLES REQUESTS MANAGER FUNCTION 
import {managerArticlesRequest} from "../../services/apiCallManager.js";

// GETTING RENDER PULSE CARDS FUNCTION FROM PULSE PAGE LOGIC FILE
import {
  renderPulseCards
} from '../../pages/pulsePage/pulsePageLogic.js'

const overlaysManager = getOverlaysManager();

export function setupEntityScreenOverlayListeners(entity,screen){
  setOverlayBackListener(screen);
  initInfiniteScrollListener(entity,screen);
}

// INFINITE SCROLL LOGIC 
function initInfiniteScrollListener(entity,screen){
  /* sets infinite scroll listener */
  
  const container = screen.querySelector(".entity__cards_cont");
  
  let isLoading = false;
  
  console.log("Setting Infinite Scroll...")
  
  screen.addEventListener("scroll", async ()=>{
    
    // calculating values 
    const scrollTop = screen.scrollTop;
    const viewportHeight = screen.clientHeight;
    const pageHeight = screen.scrollHeight;
    
    // calculating scroll amount
    const nearBottom = scrollTop + viewportHeight >= pageHeight - 800;
    
    if(nearBottom){
      if(isLoading){
        return
      }
      isLoading = true;
      try{
        
        const id = entity.id;
        const articles = await managerArticlesRequest(id);
        
        renderPulseCards(container,articles);
        
      } catch(err){
        console.log("Error occured while fetching more articles : err - ",err);
      } finally{
        isLoading = false;
      }
    }
  })
}

function setOverlayBackListener(screen){
  
  const backBtn = screen.querySelector(".entity__backscreen_btn");
  
  backBtn.addEventListener("click",() => {
    overlaysManager.close();
  })
  
}