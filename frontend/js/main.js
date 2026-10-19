import {bootstrap} from "./bootstrap/bootstrap.js";

console.log("Initilizing page configurations..");

const app = document.querySelector("#app");

(async () => {
  try{
    await bootstrap(app);
  } catch(err){
    console.log(`Error occured during bootstrap | Error : ${err}`);
  }
})();