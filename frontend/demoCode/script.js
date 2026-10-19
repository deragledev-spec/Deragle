
/* Dummy data only — NO API REQUESTS */
const trendingEntities = [
  {title:"BTS",type:"Music Group",image_url:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80",trending_score:98.7,entity_id:"entity_bts",description:"South Korean music group.",networks:[]},
  {title:"BLACKPINK",type:"Music Group",image_url:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",trending_score:94.2,entity_id:"entity_blackpink",description:"South Korean girl group.",networks:[]},
  {title:"Cristiano Ronaldo",type:"Athlete",image_url:"https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=500&q=80",trending_score:91.8,entity_id:"entity_ronaldo",description:"Professional football player.",networks:[]},
  {title:"Netflix",type:"Organization",image_url:"https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=500&q=80",trending_score:87.5,entity_id:"entity_netflix",description:"Entertainment streaming company.",networks:[]},
  {title:"ChatGPT",type:"AI Product",image_url:"https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=500&q=80",trending_score:84.9,entity_id:"entity_chatgpt",description:"AI assistant and language model.",networks:[]},
  {title:"Stray Kids",type:"Music Group",image_url:"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80",trending_score:81.4,entity_id:"entity_straykids",description:"South Korean boy group.",networks:[]},
  {title:"Apple",type:"Company",image_url:"https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=500&q=80",trending_score:78.6,entity_id:"entity_apple",description:"Technology company.",networks:[]},
  {title:"Taylor Swift",type:"Musical Artist",image_url:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=500&q=80",trending_score:74.3,entity_id:"entity_taylor",description:"Singer-songwriter.",networks:[]},
  {title:"Google",type:"Company",image_url:"https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=500&q=80",trending_score:71.8,entity_id:"entity_google",description:"Technology company.",networks:[]},
  {title:"Virat Kohli",type:"Athlete",image_url:"https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=500&q=80",trending_score:68.9,entity_id:"entity_virat",description:"Indian cricketer.",networks:[]}
];

function createTrendingEntitiesViewAll(){
  const container=document.createElement("div");
  container.className="trendingEntitiesViewAll";
  container.innerHTML=`
    <header class="trendingEntitiesViewAll__header">
      <button class="trendingEntitiesViewAll__back" type="button" aria-label="Go back">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
          <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/>
        </svg>
      </button>
      <h1 class="trendingEntitiesViewAll__title">Top Trending Entities</h1>
      <div class="viewAllEntitiesHeaderGap"></div>
    </header>
    <main class="trendingEntitiesViewAll__list"></main>
  `;
  return container;
}

function createTrendingEntityViewAllItem(data,rank){
  const item=document.createElement("article");
  item.className="trendingEntitiesViewAll__item";
  item.innerHTML=`
    <div class="trendingEntitiesViewAll__rank">${rank}</div>
    <div class="trendingEntitiesViewAll__image_cont">
      <img class="trendingEntitiesViewAll__image"
           loading="lazy" decoding="async"
           src="${data.image_url}" alt="${data.title}">
    </div>
    <div class="trendingEntitiesViewAll__info">
      <h2 class="trendingEntitiesViewAll__name">${data.title}</h2>
      <p class="trendingEntitiesViewAll__type">${data.type}</p>
    </div>
    <button class="trendingEntitiesViewAll__tap" type="button">Tap</button>
  `;
  item.querySelector(".trendingEntitiesViewAll__tap").addEventListener("click",e=>{
    e.stopPropagation();
    console.log("FULL ENTITY OBJECT:",data);
    alert(`${data.title}\n\nType: ${data.type}\nTrending score: ${data.trending_score}\n\nFull object is available in the console.`);
  });
  return item;
}

function renderTrendingEntitiesViewAll(container,entities){
  const list=container.querySelector(".trendingEntitiesViewAll__list");
  const sorted=[...entities].sort((a,b)=>Number(b.trending_score??0)-Number(a.trending_score??0));
  sorted.forEach((entity,index)=>list.appendChild(createTrendingEntityViewAllItem(entity,index+1)));
}

const page=createTrendingEntitiesViewAll();
document.querySelector("#app").appendChild(page);
renderTrendingEntitiesViewAll(page,trendingEntities);

page.querySelector(".trendingEntitiesViewAll__back").addEventListener("click",()=>{
  alert("Back button clicked — connect this to your existing navigation.");
});

document.addEventListener("keydown",e=>{
  if(e.key.toLowerCase()==="d") document.body.classList.toggle("theme-black");
});
