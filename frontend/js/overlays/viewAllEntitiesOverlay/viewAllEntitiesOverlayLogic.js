import {
  setupEntitiesViewListeners
} from "./viewAllEntitiesOverlayListeners.js"

import * as DOM from "./viewAllEntitiesOverlayDOM.js";


export function setupEntitiesView(entities){
  const container =  DOM.createTrendingEntitiesViewAll();
  
  setupEntitiesList(entities,container)
  
  setupEntitiesViewListeners(container)
  
  return container;
}

function setupEntitiesList(entities,container){

  const entitiesListCont = container.querySelector(".trendingEntitiesViewAll__list")
  
  let rank = 1;
  
  entities.forEach( entity => {
    
    const card = DOM.createTrendingEntityViewAllItem(entity,extractDetails(entity),rank);
    
    entitiesListCont.appendChild(card);
    
    rank += 1
  })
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
  } else{
    console.log("Raw image urls not found :",raw_urls_obj);
  }
  
  
  if (!imageUrl || imageUrl.length === 0){
    imageUrl = entity?.["image_enrichment"]?.["entity_images"]?.["main_image"]?.["image_url"] 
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
