import {
  getExploreArticles
} from "../../api/homeApi.js";

import {
  getCursors,
  setCursors
} from "./generalCursors.js";


export async function managerArticlesRequest() {
  
  const {
    start_cursor,
    last_cursor
  } = getCursors();
  
  if(start_cursor && last_cursor){
    console.log(`
    Manager articles worker - check 
    { 
    start_cursor : 
      { updated_at : ${start_cursor.updated_at},
      _id :  ${start_cursor._id}},
    last_cursor : 
    { updated_at : ${last_cursor.updated_at},
    _id :  ${last_cursor._id}}
    }`);
  }

  //  API request
  const jsonObj = await getExploreArticles(
    start_cursor,
    last_cursor
  );

  
  if (!jsonObj) {
    console.log("JsonObj is ",jsonObj);
    return null;
  }

  // saving new cursors
  setCursors(
    jsonObj.start_cursor,
    jsonObj.last_cursor
  );
  
  console.log("GENERAL ARICLES MANWGER : ",jsonObj?.articles)
  
  return jsonObj?.articles;
}