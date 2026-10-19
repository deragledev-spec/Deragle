import {
  getCursors,
  setCursors
} from "./cursors.js";

import {
  getPulseArticles
} from "../api/pulseApi.js";


export async function managerArticlesRequest(id) {
  
  const {
    start_cursor,
    last_cursor
  } = getCursors(id);
  
  if(start_cursor && last_cursor){
    console.log(`
    Manager articles worker - check 
    { id : ${id},
    start_cursor : 
      { updated_at : ${start_cursor.updated_at},
      _id :  ${start_cursor._id}},
    last_cursor : 
    { updated_at : ${last_cursor.updated_at},
    _id :  ${last_cursor._id}}
    }`);
  }

  //  API request
  const jsonObj = await getPulseArticles(
    id,
    start_cursor,
    last_cursor
  );

  
  if (!jsonObj) {
    return null;
  }

  // saving new cursors
  setCursors(
    id,
    jsonObj.start_cursor,
    jsonObj.last_cursor
  );
  return jsonObj.articles;
}