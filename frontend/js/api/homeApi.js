import {addHomeFallbackImages} from "../fallback_workers/article_image_fallback.js";

export async function getTrendingArticles(){
 try{
  const response = await fetch("https://deragle.onrender.com/home/entities/trendingArticles");
  
  const jsonObj = await response.json();
  
  const finalObj =  addHomeFallbackImages(jsonObj)
  
  return finalObj;
  } catch(err){
    console.log(`Error occured while fetching trending articles | Error : ${err}`);
  }
}

export async function getExploreArticles(
    start_cursor = null,
    last_cursor = null
  ){
 try{
   
  let url = `https://deragle.onrender.com/home/entities/articles`;
  
  // Pagination request
  if (start_cursor && last_cursor) {

    console.log("start_cursor", start_cursor);
    console.log("last_cursor", last_cursor);

    const encodedStartCursor = encodeURIComponent(
      JSON.stringify(start_cursor)
    );

    const encodedLastCursor = encodeURIComponent(
      JSON.stringify(last_cursor)
    );

    url += `?start_cursor=${encodedStartCursor}&last_cursor=${encodedLastCursor}`;
  }
  
  console.log("fetch url : ",url);
  const response = await fetch(url);

  let jsonObj = await response.json();
  console.log(jsonObj);

  console.log(
    `Received ${jsonObj?.articles?.length ?? 0} general articles from Pulse Server`
  );  
  
  const articles =  addHomeFallbackImages(jsonObj?.articles);
  
  jsonObj.articles = articles;
  
  return jsonObj
  
  } catch(err){
    
    console.log(`Error occured while fetching trending articles | Error : ${err}`);
  }
}



// import {addHomeFallbackImages} from "../fallback_workers/article_image_fallback.js";

// export async function getTrendingArticles(){
// try{
//   const response = await fetch("https://deragle.onrender.com/home/entities/trendingArticles");
  
//   const jsonObj = await response.json();
  
//   const finalObj =  addHomeFallbackImages(jsonObj)
  
//   return finalObj;
//   } catch(err){
//     console.log(`Error occured while fetching trending articles | Error : ${err}`);
//   }
// }

// export async function getExploreArticles(
//     start_cursor = null,
//     last_cursor = null
//   ){
// try{
   
//   let url = `https://deragle.onrender.com/home/entities/articles`;
  
//   // Pagination request
//   if (start_cursor && last_cursor) {

//     console.log("start_cursor", start_cursor);
//     console.log("last_cursor", last_cursor);

//     const encodedStartCursor = encodeURIComponent(
//       JSON.stringify(start_cursor)
//     );

//     const encodedLastCursor = encodeURIComponent(
//       JSON.stringify(last_cursor)
//     );

//     url += `?start_cursor=${encodedStartCursor}&last_cursor=${encodedLastCursor}`;
//   }
  
//   console.log("fetch url : ",url);
//   const response = await fetch(url);

//   let jsonObj = await response.json();
//   console.log(jsonObj);

//   console.log(
//     `Received ${jsonObj?.articles?.length ?? 0} general articles from Pulse Server`
//   );  
  
//   const articles =  addHomeFallbackImages(jsonObj?.articles);
  
//   jsonObj.articles = articles;
  
//   return jsonObj
  
//   } catch(err){
    
//     console.log(`Error occured while fetching trending articles | Error : ${err}`);
//   }
// }
