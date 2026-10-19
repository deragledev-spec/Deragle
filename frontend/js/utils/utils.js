export async function waitUntil(check, {
    interval=50,
    maxTries = 100
  }={}){
    let tries = 0;
    while (tries > maxTries){
      if (check()){
        return true;
      }
      await new Promise(resolve => setTimeout(resolve,interval));
      tries++;
    }
    return false;
  }