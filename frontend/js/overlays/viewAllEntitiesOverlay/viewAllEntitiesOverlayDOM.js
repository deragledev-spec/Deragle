export function createTrendingEntitiesViewAll(){
  const container=document.createElement("div");
  container.className="trendingEntitiesViewAll";
  container.innerHTML=`
    <header class="trendingEntitiesViewAll__header">
      <button class="trendingEntitiesViewAll__back app-header__btn" type="button" aria-label="Go back">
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

export function createTrendingEntityViewAllItem(entityObj,data,rank){
  const item=document.createElement("article");
  item.className="trendingEntitiesViewAll__item";
  item.entityObj = entityObj;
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
    <button class="trendingEntitiesViewAll__tap" type="button">View</button>
  `;
  
  
  return item;
}