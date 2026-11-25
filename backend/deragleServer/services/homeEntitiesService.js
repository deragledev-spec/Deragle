import {
  getCollection
} from "../repository.js";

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

async function getTrendingEntities(){
  let entities = null;
  // GETTING ENTITIES COLL 
  try{
    const coll = await getCollection("entities");
    
    // SORTING ENTITIES BY TRENDING SCORE
    entities = await coll.find({}).sort("initial_trend_score",-1).toArray();
    
    // ADD MISSING METADATA 
    addMissingMetadata(entities)
  } catch(err){
    console.log("Error occured while getting entities from reposiory || Error : ",err)
  }
  return entities;
  
}

export async function getTrendArticles(){
  const entities = await getTrendingEntities();
  
  // getting articles collection 
  const coll = await getCollection("articles");
  
  // getting ist article of every trending entity
  const trendingEntities = entities.slice(0,10);
  
  const articles = await Promise.all(
    trendingEntities.map( async (entity) => {
      return await coll
      .find({ 
        entity_id: entity.id,
        article_img: {
          $exists:true,
          $nin:["None",null,""," "]
        }
      })
      .sort({ updated_at: -1 })
      .limit(1)
      .toArray();
    })
  )

  return articles.flat();
}

export async function getArticles(){
  
  // getting articles collection 
  const coll = await getCollection("articles");
  
  try{
    const articles = await coll.find({}).sort({updated_at: -1}).limit(20).toArray();
    return articles;
  } catch(err){
    console.log("Error occured while getting articles || Error : ",err)
  }
}