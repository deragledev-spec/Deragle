import {
  setupPulseScreen
} from './pulsePageLogic.js'

export async function renderPulsePage(){
  try{
    
    const pulseScreen = await setupPulseScreen();
    
    return pulseScreen;
    
  } catch(err){
    console.log(`Error occured while rendering pulse page | Error : ${err}`);
  }
}