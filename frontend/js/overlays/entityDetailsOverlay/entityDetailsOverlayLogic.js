  
import * as DOM from "./entityDetailsOverlayDOM.js";
import {setListeners} from "./entityDetailsOverlayListeners.js";


export function build_overlay_data(entity){
  const kg = entity.knowledge_graph;
  const data = {
    // extracting all the realted data
    "entity_id": entity.id,
    "basic_name" : entity.name,
    "entity_image" : entity.image_enrichment.entity_images.main_image.image_url,
    "network_images":entity.image_enrichment.network_images,
    
    "kg" : entity.knowledge_graph,
  
    "title" : kg?.title,
    "type" : kg?.type,
    "entityType" : kg?.entity_type,
    "description" : kg?.description,
    "cover" : kg?.header_images?.[0]?.image,
    
    // official content 
    "profiles" : kg?.profiles,
    
    // related questions
    "relatedQuestions":entity?.related_questions,
    
    // explore network 
    "exploreNetwork" : kg?.people_also_search_for,
    
    // around the web 
    "webResults" : kg?.web_results,
    
    // more about entity 
    "moreInfo" : {
      
      "fullName": kg.full_name,
      
      "primarySource":kg.source
    }
  }
  
  return data;
  
}

export function setupEntityDetailsScreen(entity){
  
  if(!entity){
    console.log("Entity not found : ",entity)
    return 
  } 
  
  const screen = DOM.createEntityDetailsScreen();
  
  // BUILDING DATA FOR OVERLAY 
  const data = build_overlay_data(entity);
  
  if (!data){
    console.log("Data not found",data);
  }else{
    console.log("Data found",data)
  }
  
  // DOM Layouts 
  const header = DOM.createEntityOverlayHeader();
  const hero = DOM.createEntityHeroPart(data);
  const contentCont = DOM.createEntityOverlayContentContainer();
  
  const officialContent = DOM.createEntityOverlayOfficialContent(data);
  if (officialContent){
    contentCont.appendChild(officialContent)
  }
  
  const exploreTab = DOM.createEntityOverlayExplore(data);
  if (exploreTab){
    contentCont.appendChild(exploreTab)
  }
  
  const keyInsights = DOM.createEntityOverlayKeyInsights(data);
  if (keyInsights){
    contentCont.appendChild(keyInsights)
  }
  
  const aroundTheWeb = DOM.createEntityOverlayAroundTheWeb(data);
  if (aroundTheWeb){
    contentCont.appendChild(aroundTheWeb)
  }
  
  const contentSource = DOM.createEntityOverlaySource(data);
  if (contentSource){
    contentCont.appendChild(contentSource)
  }
  
  
    
  screen.append(
    header,
    hero,
    contentCont
    )
  
  setListeners(screen)  
  
  return screen
}

