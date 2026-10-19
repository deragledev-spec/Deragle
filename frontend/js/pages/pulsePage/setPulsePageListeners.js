// articles requests manager function 
import {managerArticlesRequest} from "../../services/apiCallManager.js";

// curosr drag scroll
import {enableHorizontalDragScroll} from "../../utils/cursorPointerEvents.js";

// getting render pulse cards function from pulse page logic file
import {
  renderPulseCards
} from './pulsePageLogic.js'

// getting dom 

import {
  createPulseCard,
} from "./pulsePageDOM.js";

// sets pulse page listeners 
export async function setPulseListeners(pulseScreen,container,pills){
  
  // setting pills listener 
  await setupPulsePillsListeners(pulseScreen,container,pills)
  
  // setting infinite scroll 
  await initInfiniteScrollListener(pulseScreen,container,pills)
  
  // setting pulse refresh btn event 
  setupPulseRefreshButton(pulseScreen,container,pills);
}

async function setupPulseRefreshButton(pulseScreen,container,pills){
  
  const refreshBtn = pulseScreen.querySelector(".pulse-header__refresh");
  
  refreshBtn.addEventListener("click",async ()=> {
    
    const activePill = pills.querySelector(".pill__btn--active");
        
    if(!activePill){
      console.log("No active pill");
      return
    }
    
    const id = activePill.dataset.id;
    const articles = await managerArticlesRequest(id);
    
    const fragment = document.createDocumentFragment();
    
    articles.forEach( article => {
      
      const card = createPulseCard(article)
      
      // adding card listeners 
      addCardListeners(card,article)
      
      fragment.appendChild(card);
      
    })
    
    container.prepend(fragment)
    
  })
  
}

// setting pills listeners 
async function setupPulsePillsListeners(pulseScreen,container,pills){
  const pillsContainer = pulseScreen.querySelector(".pills__container");
  
  if (pillsContainer){
    enableHorizontalDragScroll(pillsContainer);
  } else{
    console.log("Pills Container not found || pills container : ",pillsContainer)
  }
  
  pills.addEventListener("click",async(e)=>{
    
    const pill = e.target.closest(".pill__btn");
    
    if (!pill){
      return
    }
    
    pills.querySelectorAll(".pill__btn").forEach(btn =>{
      btn.classList.remove("pill__btn--active")
    })
    
    pill.classList.add("pill__btn--active");
    
    const id = pill.dataset.id;
    
    container.innerHTML = "";
    
    const articles = await managerArticlesRequest(id);
    
    renderPulseCards(container,articles);
  })
}


// MORE BTN ( less - expand)
function addMoreBtnListener(card,article){
  
  const moreButton = card.querySelector(".pulse-card__more-btn");
  
  // variables for event
  const fullDescription =
    String(
      article?.description || ""
    ).trim();
  
  const isLongDescription =
    fullDescription.length > 200;
  
  const shortDescription =
    isLongDescription
      ? fullDescription
          .slice(0, 200)
          .trimEnd() + "..."
      : fullDescription;

  if (moreButton) {

    const descriptionText =
      card.querySelector(
        ".pulse-card__description-text"
      );


    const buttonText = moreButton.querySelector("span");


    let expanded = false;


    moreButton.addEventListener(
      "click",
      (event) => {

        event.stopPropagation();


        expanded =
          !expanded;


        if (expanded) {

          descriptionText.textContent =
            fullDescription;


          buttonText.textContent =
            "Show less";


          moreButton.classList.add(
            "is-expanded"
          );

        } else {

          descriptionText.textContent =
            shortDescription;


          buttonText.textContent =
            "Read more";


          moreButton.classList.remove(
            "is-expanded"
          );

        }

      }
    );

  }
}

function openArticle(card,article){
  
  const sourceButton =
    card.querySelector(
      ".source_link--btn"
    );
  
  const articleUrl = article?.article_url;

  if (
    sourceButton &&
    articleUrl
  ) {

    sourceButton.addEventListener(
      "click",
      (event) => {

        event.stopPropagation();


        window.open(
          articleUrl,
          "_blank",
          "noopener,noreferrer"
        );

      }
    );

  }
}

export function addCardListeners(card,article){
  
  // CARD MORE/EXPAND BTN LISTENER
  addMoreBtnListener(card,article);
  
  // OPENS ARTICLES WHILE TAPPING SOURCE BTN 
  openArticle(card,article)
  
}

// Infinite scroll logic 
function initInfiniteScrollListener(pulseScreen,container,pills){
  /* sets infinite scroll listener */
  
  let isLoading = false;
  
  console.log("Setting Infinite Scroll...")
  
  pulseScreen.addEventListener("scroll", async ()=>{
    
    // calculating values 
    const scrollTop = pulseScreen.scrollTop;
    const viewportHeight = pulseScreen.clientHeight;
    const pageHeight = pulseScreen.scrollHeight;
    
    // calculating scroll amount
    const nearBottom = scrollTop + viewportHeight >= pageHeight - 800;
    
    if(nearBottom){
      if(isLoading){
        return
      }
      isLoading = true;
      try{
        
        const activePill = pills.querySelector(".pill__btn--active");
        
        if(!activePill){
          console.log("No active pill");
          return
        }
        
        const id = activePill.dataset.id;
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