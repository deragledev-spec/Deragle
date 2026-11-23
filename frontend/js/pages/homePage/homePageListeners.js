// GETTING MORE OPTION OVERLAY DOM 
import {
  renderMoreOptionsOverlay
} from "../../overlays/homeMoreOptionsOverlay/homeMoreOptionsOverlay.js";

// ARTICLES REQUESTS MANAGER FUNCTION 
import {managerArticlesRequest} from "./generalArticlesRequestManager.js";

import {createExploreCard} from "./homePageDOM.js";

export function setupHomeScreenListeners(screen,wrapper,overlaysManager){
  setupMoreBtn(screen,wrapper,overlaysManager);
  initInfiniteScrollListener(screen);
  setupIdeaBarListener(screen);
}

function setupMoreBtn(screen,wrapper,overlaysManager){
  const btn = screen.querySelector(".header__more-btn");
  btn.addEventListener("click",()=> {
    overlaysManager.open(null,renderMoreOptionsOverlay,screen,wrapper)
  })
}

// INFINITE SCROLL LOGIC 
function initInfiniteScrollListener(screen){
  /* sets infinite scroll listener */
  
  const container = screen.querySelector(".home__explore-container");
  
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
        // Its explore feed that's why entity id is general
        const exploreArticles = await managerArticlesRequest();
        
        exploreArticles.forEach(article => {
          const exploreCard = createExploreCard(article);
          addCardListeners(exploreCard,article)
          container.appendChild(exploreCard)
        })
        
      } catch(err){
        console.log("Error occured while fetching more articles : err - ",err);
      } finally{
        isLoading = false;
      }
    }
  })
}

export function addCardListeners(card,article){
  
  // CARD MORE/EXPAND BTN LISTENER
  addMoreBtnListener(card,article);
  
  // OPENS ARTICLES WHILE TAPPING SOURCE BTN 
  openArticle(card,article)
  
}

// MORE BTN ( less - expand)
function addMoreBtnListener(card,article){
  
  const moreButton = card.querySelector(".explore-card__more-btn");
  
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
        ".explore-card__description-text"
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


// IDEA BAR REMOVING LISTENER VIA (X) BUTTON
function setupIdeaBarListener(screen){
  const button = screen.querySelector('.ideaBar-backBtn');

  button.addEventListener("click",()=> {
    screen.querySelector(".deragleIdeaBarSection").remove();
  })
}