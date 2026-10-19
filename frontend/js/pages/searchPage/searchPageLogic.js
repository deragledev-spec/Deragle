// GETTING ENTITIES
import {
  getStoredEntities
} from "../../entities.js";

// LISTENERS 
import {
  setupSearchPageListeners
} from "./searchPageListeners.js"

import * as DOM from "./searchPageDOM.js";


export function setupSearchPageScreen(){
  
  const screen = DOM.createSearchScreen();
  
  const wrapper = document.createElement("div");
  wrapper.className = "search_screen_layout--wrapper";

  // GETTING LAYOUT PARTS
  const header = DOM.createSearchPageHeader();

  // GETTING ENTITIES
  const entities = getStoredEntities() || [];

  console.log("Entities : ", entities);

  // CLASSIFYING ENTITIES
  const classifiedEntities = classifyEntities(entities);

  console.log(
    "Classified entities : ",
    classifiedEntities
  );

  // CATEGORIES INITIALIZATION + RENDER
  const categoriesContainer = renderCategoriesCont(
    classifiedEntities
  );
  
  
  wrapper.append(
    header,
    categoriesContainer
  );
  
  screen.appendChild(wrapper);
  
  setupSearchPageListeners(screen,wrapper);
  
  return screen;
}


/*
 * RENDER CATEGORIES
 */
function renderCategoriesCont(classifiedEntities){

  const container = DOM.createCategoriesContainer();

  if (!Array.isArray(classifiedEntities)) {
    console.log(
      "Invalid classified entities : ",
      classifiedEntities
    );

    return container;
  }

  classifiedEntities.forEach((categoryObj) => {

    if (!categoryObj?.name) {
      return;
    }

    const category = DOM.createCategory(
      categoryObj.name
    );

    if (!Array.isArray(categoryObj.entities)) {
      return;
    }

    categoryObj.entities.forEach((entity) => {

      if (!entity) {
        return;
      }

      const imageUrl = findImageUrl(entity);

      const name =
        entity?.knowledge_graph?.title ||
        entity?.name ||
        "Unknown";

      const option = DOM.createCategoryOption(
        imageUrl,
        name,
        entity
      );

      if (option) {
        category.querySelector(".category-options__cont").appendChild(option);
      }

    });

    container.appendChild(category);
  });

  return container;
}


/*
 * FIND ENTITY IMAGE
 */
function findImageUrl(entity){
  
  // getting image url 
  
  const raw_urls_obj =  entity?.["entity_image"];
  
  let imageUrl = null;
  
  imageUrl = entity?.["image_enrichment"]?.["entity_images"]?.["main_image"]?.["image_url"] 
  
  
  
  
  if (!imageUrl || imageUrl.length === 0){
    if(raw_urls_obj){
      if ( typeof raw_urls_obj == "string" || raw_urls_obj instanceof String){
        imageUrl = raw_urls_obj;
      } else{
        raw_urls_obj.forEach(obj=>{
          if(obj.image){
            imageUrl = obj.image;
          }
        })
        
      }
    } else{
    console.log("Raw image urls not found :",raw_urls_obj);
    }
  }
  
  if(!imageUrl){
    console.log("custom image needed, image not available");
    return null
  }
  
  return imageUrl;
}


/*
 * CLASSIFY ENTITIES
 */
function classifyEntities(entities){

  if (!Array.isArray(entities)) {
    console.log(
      "Invalid entities : ",
      entities
    );

    return [];
  }

  console.log(
    "Total entities : ",
    entities.length
  );

  const categories = new Map();

  entities.forEach((entity) => {
  
    if (!entity) {
      return;
    }
  
    const entityType =
      entity?.knowledge_graph?.entity_type;
  
    let types = [];
  
    /*
     * GET ENTITY TYPES
     */
    if (
      typeof entityType === "string" &&
      entityType.trim() !== ""
    ) {
  
      types = entityType
        .split(",")
        .map((type) => normalizeCategory(type))
        .filter(Boolean);
  
    }
  
    /*
     * NO VALID TYPE
     * ↓
     * OTHERS
     */
    if (types.length === 0) {
  
      if (!categories.has("Others")) {
  
        categories.set(
          "Others",
          []
        );
  
      }
  
      categories
        .get("Others")
        .push(entity);
  
      return;
    }
  
  
    /*
     * DETERMINE CATEGORY
     */
  
    let category;
  
  
    /*
     * 1. COMPANY
     */
    if (types.includes("company")) {
  
      category = "company";
  
    }
  
  
    /*
     * 2. PEOPLE + OTHER TYPE
     */
    else if (types.includes("people")) {
  
      const otherType = types.find(
        (type) => type !== "people"
      );
  
      category =
        otherType || "people";
  
    }
  
  
    /*
     * 3. OTHER VALID TYPE
     */
    else {
  
      category =
        types[0] || "Others";
  
    }
  
  
    /*
     * CREATE CATEGORY
     */
    if (!categories.has(category)) {
  
      categories.set(
        category,
        []
      );
  
    }
  
  
    /*
     * ADD ENTITY
     */
    categories
      .get(category)
      .push(entity);
  
  });

  /*
   * Convert Map → Array
   */
  return Array.from(
    categories,
    ([name, entities]) => ({
      name,
      entities
    })
  );
}


/*
 * NORMALIZE ENTITY TYPES
 */
function normalizeCategory(type){

  if (
    typeof type !== "string" ||
    type.trim() === ""
  ) {
    return null;
  }

  const normalizedType =
    type
      .trim()
      .toLowerCase();

  const aliases = {

    // PEOPLE
    person: "people",
    persons: "people",

    // COMPANY
    company: "company",
    companies: "company",

    // ORGANIZATION
    organisation: "organization",
    organisations: "organization",
    organization: "organization",
    organizations: "organization",

    // ATHLETE
    athlete: "athlete",
    athletes: "athlete",

    // MUSIC
    musician: "musician",
    musicians: "musician",

    // SPORTS
    sportsperson: "sportsman",
    sportsman: "sportsman",
    sportsmen: "sportsman",

    // ACTOR
    actor: "actor",
    actors: "actor",

    // BUSINESS
    businessman: "businessman",
    businessmen: "businessman"

  };

  return (
    aliases[normalizedType] ||
    normalizedType
  );
}