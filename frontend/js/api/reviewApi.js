export async function postServer(payload){
  try{
    console.log("payload : ",payload);
    const response = await fetch("https://deragle.onrender.com/review",{
      method: "POST",
      headers:{
        'Content-Type':"application/json"
      },
      body: JSON.stringify(payload)
    })
    
    const data = await response.json();
    console.log(data);
  } catch(err){
    console.log(`Error occured while review sending data to server || Error : ${err}`);
  }
}
