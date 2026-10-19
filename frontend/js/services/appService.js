import {managerArticlesRequest} from "./apiCallManager.js";

//change theme
export function toggleTheme(toggleBtn){
  if (localStorage.getItem("theme") === "theme-black"){
    document.body.classList.add("theme-black");
  }
  toggleBtn.addEventListener("click",()=>{
    console.log("theme btn pressed");
    document.body.classList.toggle("theme-black");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("theme-black") ? "theme-black" : "light"
      );
  });
}

export async function setupInfiniteScroll(id){
  const scrollTop = window.scrollY;
  const viewportHeight = window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  
  const nearBottom = scrollTop + viewportHeight >= pageHeight - 800;
  
  if(nearBottom){
    const articles = await managerArticlesRequest(id);
    return articles;
  }
}