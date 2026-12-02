import {addPulseFallbackImages} from "../fallback_workers/article_image_fallback.js";

export async function getInitialEntities(){
  try{
    const response = await fetch("https://deragle.onrender.com/pulse/initial/entities");
    const jsonObj = await response.json();
    console.log(jsonObj[0])
    return jsonObj;
  } catch(err){
    console.log(`Error occured while fetching entities | Error : ${err}`);
  }
}

export async function getEntities(){
  try{
    const response = await fetch("https://deragle.onrender.com/pulse/entities");
    const jsonObj = await response.json();
    console.log(jsonObj[0])
    return jsonObj;
  } catch(err){
    console.log(`Error occured while fetching entities | Error : ${err}`);
  }
}

export async function getPulseArticles(
    id,
    start_cursor = null,
    last_cursor = null
  ) {

  try {

    console.log("Pulse api check - ", id);

    let url = `https://deragle.onrender.com/pulse/articles?id=${encodeURIComponent(id)}`;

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

      url += `&start_cursor=${encodedStartCursor}&last_cursor=${encodedLastCursor}`;
    }

    console.log("fetch url : ",url);
    const response = await fetch(url);

    const jsonObj = await response.json();
    console.log(jsonObj);

    console.log(
      `Received ${jsonObj.articles?.length ?? 0} articles from Pulse Server`
    );  

    return addPulseFallbackImages(jsonObj);

  } catch (err) {

    console.log(
      `Error occured while fetching articles | Error : ${err}`
    );

  }
}

// import {addPulseFallbackImages} from "../fallback_workers/article_image_fallback.js";

// export async function getEntities(){
//   try{
//     const response = await fetch("https://deragle.onrender.com/pulse/entities");
//     const jsonObj = await response.json();
//     console.log(jsonObj[0])
//     return jsonObj;
//   } catch(err){
//     console.log(`Error occured while fetching entities | Error : ${err}`);
//   }
// }

// export async function getPulseArticles(
//     id,
//     start_cursor = null,
//     last_cursor = null
//   ) {

//   try {

//     console.log("Pulse api check - ", id);

//     let url = `https://deragle.onrender.com/pulse/articles?id=${encodeURIComponent(id)}`;

//     // Pagination request
//     if (start_cursor && last_cursor) {

//       console.log("start_cursor", start_cursor);
//       console.log("last_cursor", last_cursor);

//       const encodedStartCursor = encodeURIComponent(
//         JSON.stringify(start_cursor)
//       );

//       const encodedLastCursor = encodeURIComponent(
//         JSON.stringify(last_cursor)
//       );

//       url += `&start_cursor=${encodedStartCursor}&last_cursor=${encodedLastCursor}`;
//     }

//     console.log("fetch url : ",url);
//     const response = await fetch(url);

//     const jsonObj = await response.json();
//     console.log(jsonObj);

//     console.log(
//       `Received ${jsonObj.articles?.length ?? 0} articles from Pulse Server`
//     );  

//     return addPulseFallbackImages(jsonObj);

//   } catch (err) {

//     console.log(
//       `Error occured while fetching articles | Error : ${err}`
//     );

//   }
// }
