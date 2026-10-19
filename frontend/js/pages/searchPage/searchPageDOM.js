export function createSearchScreen(){
  const screen = document.createElement("div");
  screen.classList.add("search__screen");
  return screen;
}

export function createSearchPageHeader(){
  const container = document.createElement("div");
  container.className = "searchPage__header";
  container.innerHTML = `
    <form class="searchPage__searchBar">
      <span class="searchPage__searchIcon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
          aria-hidden="true"
        >
          <path d="M765-144 526-383q-30 22-65.79 34.5-35.79 12.5-76.18 12.5Q284-336 214-406t-70-170q0-100 70-170t170-70q100 0 170 70t70 170.03q0 40.39-12.5 76.18Q599-464 577-434l239 239-51 51ZM384-408q70 0 119-49t49-119q0-70-49-119t-119-49q-70 0-119 49t-49 119q0 70 49 119t119 49Z"/>
        </svg>
      </span>
      <input
        type="search"
        class="searchPage__input"
        placeholder="Search for entities, people, exams..."
        readonly
      />
      <button
        type="button"
        class="searchPage__cancel hidden"
        aria-label="Clear search"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
          aria-hidden="true"
        >
          <path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56Z"/>
        </svg>
      </button>
  
    </form>
  `;
  
  return container;
}

export function createCategoriesContainer(){
  const cont = document.createElement("div");
  cont.className = "search-categories";
  return cont;
}

export function createCategory(name){
  const div = document.createElement("div");
  div.className = "search-category";
  div.innerHTML = `
  <div class="search-category__header">
    <div class="search-category__title-cont">
      <h2 class="search-category__name">
        ${name}
      </h2>
      <span class="search-category__line"></span>
    </div>
  </div>
  <div class="category-options__cont">
  </div>
  `;
  
  return div;
}

export function createCategoryOption(image_url,entity_name,entity){
  const button = document.createElement("button");
  button.className = "search-entity-card";
  button.entityObj = entity;
  button.innerHTML = `
  <div class="search-entity-card__image-cont">
    <img
      loading="lazy"
      decoding="async"
      class="search-entity-card__image"
      src="${image_url}"
      alt="Image Not Found"
    >
  </div>
  <span class="search-entity-card__name">
    ${entity_name}
  </span>
  `;
  
  return button;
}