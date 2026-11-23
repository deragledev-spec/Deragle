// ARTICLES REQUESTS MANAGER FUNCTION 
import {managerArticlesRequest} from "./generalArticlesRequestManager.js";

// CURSORS 
import {resetAllCursors} from "./generalCursors.js";

// getting stored entities
import {getInitialStoredEntities} from "../../entities.js";

import {
  getTrendingArticles
} from "../../api/homeApi.js";

// GETTING SCREEN MANAGER 
import {
  getScreenManager
} from "../../manager/screenManager.js";

// OVERLAYS MANAGER 
import {getOverlaysManager} from "../../manager/overlaysManager.js";

// ENTITY DETAILS OVERLAY 
import {renderEntityDetailsOverlay} from "../../overlays/entityDetailsOverlay/entityDetailsOverlay.js";

// VIEW ALL ENTITIES OVERLAY
import {renderViewAllEntitiesOverlay} from "../../overlays/viewAllEntitiesOverlay/viewAllEntitiesOverlay.js";

// GETTING LISTENERS 
import {
  addCardListeners,
  setupHomeScreenListeners
} from "./homePageListeners.js";

import {
  // GETTING HOME SCREEN 
  createHomeScreen,

  //IDEA BAR 
  createDeragleIdeaBar,
  
  // HEADER
  createHeader,
  
  // TRENDING ENTITIES
  createTrendingEntitiesList,
  createTrendingEntity,
  
  // TRENDING ENTITIES CARDS
  createTrendingCards,
  homeTrendingCard,
  
  // TRENDING ENTITIES CARDS DOTS
  createNowCardsDotsCont,
  createNowCardsDot,
  
  // EXPLORE OR PULSE CONATINER
  createExploreContainer,
  createExploreCard
  
} from './homePageDOM.js';

export async function setupHomePageScreen(){
  
  // resetting all the cursors 
  resetAllCursors();
  
  const overlaysManager = getOverlaysManager();
  
  // BASE SCREEN 
  const screen = createHomeScreen();
  
  // LAYOUT WRAPPER
  const wrapper = document.createElement("div");
  wrapper.classList.add("home_screen_layout--wrapper")

  const ideaBar = createDeragleIdeaBar();
  
  // getting layout parts
  const header  = createHeader();
  
  // Getting trending entities
  const entities = getSortedEntities();
  
  // Rendering trending entities
  const trendingEntitiesCont = renderTrendingEntities(entities,overlaysManager,screen,wrapper);
  
  // Rendering trending cards
  const [trendingCardsCont,dotsContainer] = await renderTrendingNowCards();
  
  
  // creating explore cards
  
  const exploreArticles = await managerArticlesRequest();
  
  const exploreCardsCont = createExploreContainer();
  
  exploreArticles.forEach(article => {
    const exploreCard = createExploreCard(article);
    addCardListeners(exploreCard,article)
    exploreCardsCont.appendChild(exploreCard)
    
  })

  
  
  
  // appending layouts 
  wrapper.append(
    header,
    ideaBar,
    trendingEntitiesCont,
    trendingCardsCont,
    dotsContainer,
    exploreCardsCont
  );
  
  // APPENDING WRAPPER INTO BASE SCREEN 
  screen.appendChild(wrapper);
  // INITILIZING DOTS FUNCTIONALITY
  startDots(screen);
  
  // INIT APP LISTENERS 
  setupHomeScreenListeners(screen,wrapper,overlaysManager);
  
  return screen;
}


function getSortedEntities() {
  const entities = getInitialStoredEntities();

  return entities.sort(
    (a, b) => b.initial_trend_score - a.initial_trend_score
  );
}


function renderTrendingEntities(entities,overlaysManager,screen,wrapper){
  const trendingEntitiesCont = createTrendingEntitiesList();
  
  const entitiesCont = trendingEntitiesCont.querySelector(".trendEnt__cards_cont");
  
  
  entities.forEach((entity)=>{
    const entityCard = createTrendingEntity(extractDetails(entity));
    
    // ADD MORE ABOUT OVERLAY LISTENER
    entityCard.addEventListener("click",()=>{
      overlaysManager.open(entity,renderEntityDetailsOverlay,screen,wrapper)
    })
    
    entitiesCont.appendChild(entityCard)
    
  })
  
  //ADDING VIEW ALL ENTITIES LISTENER
  const viewAllBtn = trendingEntitiesCont.querySelector(".trendEnt__expand_btn")
  
  if (viewAllBtn){
    viewAllBtn.addEventListener("click",() => {
      overlaysManager.open(null,renderViewAllEntitiesOverlay,screen,wrapper)
    })
  }
  
  return trendingEntitiesCont;
}

async function renderTrendingNowCards(){
  
  const trendingCardsCont = createTrendingCards();
  const cardsCont = trendingCardsCont.querySelector(".home-trending-cards");
  
  const trendingArticles = await getTrendingArticles();
  
  trendingArticles.forEach((article) => {
    
    const description = article.description;
    
    if (description?.length > 100){
      
      const slicedDescription = description.slice(0,100);
      
      // expand description work needed 
      cardsCont.appendChild(homeTrendingCard(article,slicedDescription))
      
    } else{
      
      cardsCont.appendChild(homeTrendingCard(article))
      
    }
  })

  
  // creating trending entities dots 
  const dotsContainer = createNowCardsDotsCont();
  const length = trendingCardsCont.querySelectorAll(".home-trending-card").length;
  for (let j=0; j<length;j++){
    dotsContainer.appendChild(createNowCardsDot(j))
  }
  
  return [trendingCardsCont,dotsContainer];
  
}

function extractDetails(entity){
  
  const title = entity?.knowledge_graph?.title ??
    entity?.organic_results?.[0]?.source ?? 
    entity?.organic_results?.[0]?.title ?? 
    entity?.organic_results?.[1]?.source ?? 
    entity?.organic_results?.[1]?.title ?? 
    entity?.entity_name;
  
  
  // getting image url 
  
  const raw_urls_obj =  entity?.["entity_image"];
  
  let imageUrl = null;
  
  imageUrl = entity?.["image_enrichment"]?.["entity_images"]?.["main_image"]?.["image_url"] 
  
  if (!imageUrl || imageUrl.length === 0){
    if(raw_urls_obj){
      if ( typeof raw_urls_obj == "string" || raw_urls_obj instanceof String){
        imageUrl = raw_urls_obj;
      } else{
        raw_urls_obj.forEach(obj=>{
          if(obj.image){
            imageUrl = obj.image;
          }
        })
        
      }
    }
  }
  
  if(!imageUrl){
    console.log("custom image needed, image not available");
  }
  
  const kg = entity?.knowledge_graph;
  
  let type = kg ? kg.type ? kg.type : kg.entity_type : "";
  
  if (type.length > 15){
    type = type.slice(0,15);
    type = type + "...";
  }
  
  return {
    "title":title,
    "image_url":imageUrl,
    "type":type,
  }
}


function startDots(screen){
  const trendingCarousel =
  screen.querySelector(".home-trending-cards");

  const trendingCards =
    screen.querySelectorAll(".home-trending-card");
  
  const trendingDots =
    screen.querySelectorAll(".home-trending-dot");
  
  
  if (trendingCarousel && trendingCards.length) {
  
    trendingCarousel.addEventListener("scroll", () => {
  
      const cardWidth =
        trendingCards[0].offsetWidth +
        parseFloat(
          getComputedStyle(trendingCards[0]).marginLeft
        ) +
        parseFloat(
          getComputedStyle(trendingCards[0]).marginRight
        );
  
      const index = Math.round(
        trendingCarousel.scrollLeft / cardWidth
      );
  
      trendingDots.forEach((dot, i) => {
  
        dot.classList.toggle(
          "home-trending-dot--active",
          i === index
        );
  
      });
  
    });
  
  }
}