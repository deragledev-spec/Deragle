export function createSearchScreen(){
  const screen = document.createElement("div");
  screen.classList.add("search__overlay_screen");
  return screen
}

export function createSearchHeader(){
  const header= document.createElement("div");
  header.classList.add("search-header");
  header.innerHTML= `
  <div class= "backArrowCont" >
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="1f1f1f"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
  </div>
  <form class="header-search__bar">
    <input type= "search" placeholder= "Discover anything" class= "search-input"/>
    <button class= "search-cancel_button hidden">
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
    </button>
    <button class= "voice-input">
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M395-435q-35-35-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35q-50 0-85-35Zm85-205Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm68.5-371.5Q520-503 520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480q17 0 28.5-11.5Z"/></svg>
    </button>
  </form>
  `;
 return header;
}

// create suggested search item
export function createSuggestionContainer(){
  const cont = document.createElement("ul");
  cont.classList.add("suggestionCont");
  return cont;
}

export function createSuggestedItem(entity){
  const li= document.createElement("li");
  li.classList.add("suggestedItem");
  li.dataset.entity_name= entity.id;
  li.entity_obj = entity;
  li.innerHTML= `
  <div class="recentSearchCont">
    <p class= "recentSearch">
      ${entity.name}
    </p>
  </div>`;
  return li;
}