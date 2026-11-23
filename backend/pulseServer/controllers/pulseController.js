import {
  getPulseArticles,
  getMorePulseArticles
} from "../services/pulseArticlesService.js";

import {getCollection} from "../repository.js"

export async function getPulse(req,res){
  const startTimer = performance.now();
  try{
    console.log("pulse controller root hit");
    // getting query params
    const id = req.query.id;
    const startCursor = req.query.start_cursor
      ? JSON.parse(req.query.start_cursor)
      : null;
    
    const lastCursor = req.query.last_cursor
      ? JSON.parse(req.query.last_cursor)
      : null;
    
    console.log("Pulse controller check - ",id)
    if (!id) {
      return res.status(400).json({
        error: "id is required"
      });
    }
    let data = null;
    if (!startCursor && !lastCursor){
      data = await getPulseArticles(id)
    } else{
      data = await getMorePulseArticles(id,startCursor,lastCursor)
    }
    console.log("Article length is ",data.articles.length);
    const duration = (performance.now() - startTimer)/1000;
    console.log(`fetch completed in ${duration.toFixed(3)}s`);
    return res.json(data);
  } catch (err){
    console.log("error occured",err);
    return res.status(500).json({
      err : "failed to fetch pulse"
    });
  }
}

// =============================================
// ADDING MISSING IMAGE 
// =============================================


function extractEntityImage(entity){
  
  let image = null;
  
  const headerImages = entity?.knowledge_graph?.header_images;
  
  if (Array.isArray(headerImages) && headerImages.length === 1){
    image = headerImages?.image
  } else {
    if (Array.isArray(headerImages)){
      headerImages.forEach( imageObj => {
        const rawImage = imageObj.image;
        if (rawImage){
          image = rawImage;
        }
      })
    }
  }
  
  if (!image){
    return null;
  }
  
  return image
}

function addMissingMetadata(entities){
  entities.forEach(entity => {
    entity["entity_image"] = extractEntityImage(entity)
  })
}

// INTIAL ENTITIES SETUP
export async function getInitialEntities(req,res){
  try{
    const coll = await getCollection("entities");
    const entities = await coll.find({}).limit(10).toArray();

    //ADDING MISSING DATA
    addMissingMetadata(entities);

    return res.json(entities);
  } catch (err){
    console.log("error occured", err);
    return res.status(500).json({
      err : "failed to fetch pulse entities"
    });
  }
}

// MAIN FUNC FOR GETTING ENTITIES 
export async function getEntities(req,res){
  try{
    const coll = await getCollection("entities");
    const entities = await coll.find({}).sort({initial_score:-1}).toArray();
    
    // ADDING MISSING IMAGE DATA 
    addMissingMetadata(entities)
    
    return res.json(entities)
  } catch (err){
    console.log("error occured",err);
    return res.status(500).json({
      err : "failed to fetch pulse entities"
    });
 }
}