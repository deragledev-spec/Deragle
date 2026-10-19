import {initRouter} from "../routers/router.js";
import {handleBootError} from "./errorHandler.js";

import {resetAllCursors} from "../services/cursors.js";

export async function bootstrap(app){
  try{
    // removing old cursors
    resetAllCursors()
    await initRouter(app);
  } catch(err){
    console.log(`Error occured while initilizing router : Error - ${err}`);
    handleBootError(err);
  }
}