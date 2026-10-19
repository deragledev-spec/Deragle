import { 
  getTrendArticles,
  // get articles is directly used by the client means get articles is untouched here 
  getArticles
} from '../services/homeEntitiesService.js';

import {
  getGeneralArticles,
  getMoreGeneralArticles
} from "../services/homeArticlesService.js";


export async function getTrendingArticles(req,res){
  const startTimer = performance.now();

  try {
    console.log("Home controller root hit");

    const data = await getTrendArticles();

    const duration = (performance.now() - startTimer) / 1000;
    console.log(`fetch completed in ${duration.toFixed(3)}s`);

    return res.status(200).json(data);
  } catch (err) {
    console.error("Error occurred while getting latest articles || Error:", err);

    return res.status(500).json({
      message: "Something went wrong!, Error occurred while getting latest articles"
    });
  }
  
}

export async function getExploreArticles(req,res){
  const startTimer = performance.now();

  try {
    console.log("Home controller root hit");
    
    // getting query params
    const startCursor = req.query.start_cursor
      ? JSON.parse(req.query.start_cursor)
      : null;
    
    const lastCursor = req.query.last_cursor
      ? JSON.parse(req.query.last_cursor)
      : null;
    
    let data = null;
    
    if (!startCursor && !lastCursor){
      data = await getGeneralArticles();
    } else {
      data = await getMoreGeneralArticles(startCursor,lastCursor)
    }

    const duration = (performance.now() - startTimer) / 1000;
    console.log(`fetch completed in ${duration.toFixed(3)}s`);

    return res.status(200).json(data);
  } catch (err) {
    console.error("Error occurred while getting latest articles || Error:", err);

    return res.status(500).json({
      message: "Something went wrong!, Error occurred while getting latest articles"
    });
  }
  
}