// articles requests manager function 
import {managerArticlesRequest} from "../../services/apiCallManager.js";

// getting stored entities
import {getStoredEntities} from "../../entities.js";

// getting doms
import {
  createPulseScreen,
  createPulseHeader,
  createPulsePills,
  createPulseContainer,
  createPulseCard,
} from "./pulsePageDOM.js";

// getting listeners from set pulse listeners file
import {
  setPulseListeners,
  addCardListeners
} from "./setPulsePageListeners.js"


// setting pulse screen
export async function setupPulseScreen(){
  
  // getting stored entities 
  const entities = getStoredEntities();
  
  if(!entities){
    console.log(`Entities not found ${entities}`)
    return
  }
  
  // getting dom elements 
  const pulseScreen = createPulseScreen();
  const header = createPulseHeader();
  const pills = createPulsePills(entities.slice(0,10));
  const container = createPulseContainer();
  
  
  // appending elems into the screen
  pulseScreen.append(
    header,
    pills,
    container
    );
  
  // getting active pill
  const activePill = pills.querySelector(".pill__btn--active");
  
  if(!activePill){
    console.log("No active pill");
  }
  
  const id = activePill.dataset.id;
  console.log("Active pill id ",id)
  
  // rendering first run cards 
  try{
    await renderFirstPulseCards(container,id);
  } catch(err){
    console.log(`Error occured while rendering pulse cards | Error : ${err}`);
  }
  
  // setting pulse page listeners
  try{
    await setPulseListeners(pulseScreen,container,pills)
  } catch(err){
    console.log(`Error occured while setting pulse page listeners | Error : ${err}`);
  }
  return pulseScreen;
}


// setting first run cards
async function renderFirstPulseCards(container,id){
  try{
    
    const articles = await managerArticlesRequest(id);
    
    if(!Array.isArray(articles)){
      console.log("Invalid articles");
      console.log("articles",articles);
      return;
    }
    
    const fragment = document.createDocumentFragment();
    
    
    articles.forEach((article)=>{
      
      if(!article) return;
      
      const card = createPulseCard(article)
      
      // adding card listeners 
      addCardListeners(card,article)
      
      fragment.appendChild(card);
      
    });
    
    container.appendChild(fragment);
    
  } catch(err){
    console.log(`Error occured while appending cards | Error : ${err}`);
  }
}

// pulse cards render function 
export function renderPulseCards(container,articles){
  
  /* it manages infinite scroll cards addup only */
  
  try{
    
    if(!Array.isArray(articles)){
      console.log("Invalid articles");
      console.log("articles",articles);
      return;
    }
    
    const fragment = document.createDocumentFragment();
    
    articles.forEach((article)=>{
      
      if(!article) return;
      
      const card = createPulseCard(article)
      
      // adding card listeners 
      addCardListeners(card,article)
      
      fragment.appendChild(card);
      
    });
    
    container.appendChild(fragment);
    
  } catch(err){
    console.log(`Error occured while appending cards | Error : ${err}`);
  }
}



// format pub date 
export function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();

  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);

  if (diffSeconds < 60) {
    return `${diffSeconds} seconds ago`;
  }

  const diffMinutes = Math.floor(diffSeconds / 60);

  if (diffMinutes < 60) {
    return `${diffMinutes} minutes ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours} hours ago`;
  }

  const diffDays = Math.floor(diffHours / 24);

  return `${diffDays} days ago`;
}