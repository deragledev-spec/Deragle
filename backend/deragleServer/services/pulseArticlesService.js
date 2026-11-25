import {getCollection} from "../repository.js"
import { ObjectId } from "mongodb";

export async function getPulseArticles(id){
  console.log(`get pulse func root hit entity id: ${id}`)
  const coll = await getCollection("articles");
  const articles = await coll.find({
    "entity_id":id
  }).sort({
    pub_date: -1,
    updated_at : -1,
    _id : -1
  }).limit(20).toArray();
  
  // if not articles found
  if (articles.length === 0){
    return {
      articles : null,
      start_cursor : null,
      last_cursor : null
    }
  }
  
  const start_cursor = {
    updated_at : articles[0].updated_at,
    _id : articles[0]._id
  }
  const last_cursor = {
    updated_at : articles[articles.length - 1].updated_at,
    _id : articles[articles.length - 1]._id
  }
  
  return {
    articles,
    start_cursor,
    last_cursor
  };
}

export async function getMorePulseArticles(id,start_cursor,last_cursor){
  console.log(`get more pulse func root hit entity id: ${id}`)
  
  
  console.log("START CURSOR:", start_cursor);
  console.log("LAST CURSOR:", last_cursor);
  
  const coll = await getCollection("articles");
  
  //converting start_cursor id and update at string into BSON ObjectId and iso date
  const startObjectId = new ObjectId(start_cursor._id);
  const startUpdatedAt = new Date(start_cursor.updated_at);
  
  const newArticles = await coll.find({
    "entity_id" : id,
    $or : [
      {
        updated_at : {
        $gt : startUpdatedAt
        }
      },
      {
        updated_at : startUpdatedAt,
        _id : {
          $gt : startObjectId
        }
      }
    ]
  })
  .sort({
    pub_date: -1,
    updated_at : -1,
    _id : -1
    })
  .limit(20)
  .toArray();
  
  console.log("NEW ARTICLES:", newArticles.length);
  
  if (newArticles.length >= 20){
    return newArticlesWorker(newArticles,last_cursor)
  }
  
  const remaining = 20 - newArticles.length;
  
  //converting last_cursor id and update at string into BSON ObjectId and iso date
  const lastObjectId = new ObjectId(last_cursor._id);
  const lastUpdatedAt = new Date(last_cursor.updated_at);
  
  const oldArticles = await coll.find({
    "entity_id": id,
    $or : [
      {
        updated_at : {
          $lt : lastUpdatedAt
        }
      },
      {
        updated_at : lastUpdatedAt,
        _id : {
          $lt : lastObjectId
        }
      }
    ]
  })
  .sort({
    updated_at : -1,
    _id : -1
  })
  .limit(remaining)
  .toArray()
  
  console.log("OLD ARTICLES:", oldArticles.length);
  
  if (newArticles.length === 0){
    return oldArticlesWorker(oldArticles,start_cursor)
  }
  
  return mixedArticlesWorker(oldArticles,newArticles)
}

function newArticlesWorker(newArticles,last_cursor){
  const articles = newArticles;
  const start_cursor = {
    updated_at : articles[0].updated_at,
    _id : articles[0]._id
  }
  return {
    articles,
    start_cursor,
    last_cursor
  }
}

function oldArticlesWorker(oldArticles,start_cursor){
  const articles = oldArticles;
  const last_cursor = {
    updated_at : articles[oldArticles.length - 1].updated_at,
    _id : articles[oldArticles.length - 1]._id
  }
  return {
    articles,
    start_cursor,
    last_cursor
  }
}
 
function mixedArticlesWorker(oldArticles,newArticles){
  const articles = [
      ...newArticles,
      ...oldArticles
    ];
  const start_cursor = {
    updated_at : articles[0].updated_at,
    _id : articles[0]._id
  }
  const last_cursor = {
    updated_at : articles[articles.length - 1].updated_at,
    _id : articles[articles.length - 1]._id
  }
  
  return {
    articles,
    start_cursor,
    last_cursor
  }; 
}























// async function getLatestPulseArticles() {
//   const articlePromises = entities.map(async (entity) => {
//     const coll = await getCollection(entity.name);
//     const articles = await coll.find({}).toArray();
//     return articles.slice(0, 4); // get first 4
//   });
//   // Wait for all promises to resolve
//   const results = await Promise.all(articlePromises);
//   // Flatten the array of arrays into a single array
//   const finalArticles = results.flat(); // or .reduce((acc, arr) => acc.concat(arr), [])
//   return shuffle(finalArticles);
// }

// function shuffle(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));

//     [array[i], array[j]] = [array[j], array[i]];
//   }

//   return array;
// }