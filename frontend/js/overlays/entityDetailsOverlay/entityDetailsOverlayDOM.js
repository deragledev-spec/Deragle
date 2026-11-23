export function createEntityDetailsScreen(){
  const screen =  document.createElement("div");
  screen.classList.add("entity-details-overlay");
  return screen;
}

export function createEntityOverlayHeader() {
  const header = document.createElement("header");

  header.className = "entity-details-overlay__header";
 
  header.innerHTML = `
    <button
      class="entity-details-overlay__action entity-details-overlay--back-btn"
      aria-label="Back"
    >
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="1f1f1f"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
    </button>

    <div class="entity-details-overlay__brand">
      Deragle
    </div>
    <div></div>
  `;

  return header;
}


export function createEntityHeroPart(data) {
  
  const section = document.createElement("section");

  section.className = "entity-details-overlay__hero";

  section.innerHTML = `
    <img
      class="entity-details-overlay__hero-cover"
      src="${data.entity_image}"
      alt="${data.basic_name}"
    />

    <div class="entity-details-overlay__hero-content">
      <div class="entity-details-overlay__hero-title-row">

        <h1 class="entity-details-overlay__hero-title">
          ${data.basic_name}
        </h1>

        <span class="entity-details-overlay__hero-type">
          ${data.type}
        </span>

      </div>

      <p class="entity-details-overlay__hero-subtitle">
        ${data.entityType}
      </p>

      <p class="entity-details-overlay__hero-description">
        ${data.description}
      </p>
    </div>
  `;

  return section;
}


export function createEntityOverlayContentContainer() {
  const contentContainer = document.createElement("main");

  contentContainer.className = "entity-details-overlay__content";

  return contentContainer;
}


export function createEntityOverlayOfficialContent(data) {
  
  const links = data?.profiles;

  // Return null if links don't exist, aren't an array, or are empty
  if (!links || !Array.isArray(links) || links.length === 0) {
    return null;
  }
  
  const section = document.createElement("section");

  section.className = "entity-details-overlay__section";

  section.innerHTML = `
    <div class="entity-details-overlay__section-heading">
      <span class="entity-details-overlay__section-icon">
        ↗
      </span>

      <h2 class="entity-details-overlay__section-title">
        Official Connect
      </h2>
    </div>
  `;
  
  const div = document.createElement("div");
  div.className = "entity-details-overlay__profile-links";
  
  
  links.forEach( link => {
    const profileOption = createEntityProfileLink(link);
    if (profileOption){
      div.appendChild(profileOption)
    }
  })
  
  section.appendChild(div);
  
  return section;
}


function createEntityProfileLink(link) {
  const anchor = document.createElement("a");
  anchor.className = "entity-details-overlay__profile-link";
  anchor.href = link.link; 

  const img = document.createElement("img");
  img.src = link.image;
  img.alt = "";

  const span = document.createElement("span");
  span.textContent = link.name;

  anchor.append(img, span);
  return anchor; // returns an Element
}


export function createEntityOverlayExplore(data) {
  
  const networks = data?.exploreNetwork;

  // Return null if networks don't exist, aren't an array, or are empty
  if (!networks || !Array.isArray(networks) || networks.length === 0) {
    return null;
  }
  
  const section = document.createElement("section");

  section.className = "entity-details-overlay__section";

  section.innerHTML = `
    <div class="entity-details-overlay__section-heading entity-details-overlay__section-heading--split">

      <div class="entity-details-overlay__section-heading-left">

        <span class="entity-details-overlay__section-icon">
          ◎
        </span>

        <h2 class="entity-details-overlay__section-title">
          Explore Network
        </h2>

      </div>

      <button class="entity-details-overlay__view-all">
        View all →
      </button>
    </div>

  `;
  
  const networkCont = document.createElement("div");
  networkCont.className = "entity-details-overlay__network";
  
  ( networks || []).forEach(network => {
    const networkCard = createNetworkCard(network,data);
    if (networkCard){
      networkCont.appendChild(networkCard);
    }
  })
  
  section.appendChild(networkCont);
  
  return section;
}

function createNetworkCard(network, data) {

  const anchor =
    document.createElement("a");

  anchor.className =
    "entity-details-overlay__network-item";

  anchor.href =
    network.link || "#";


  /*
    ----------------------------------------
    GET NETWORK NAME
    ----------------------------------------

    Google KG / people_also_search_for
    object ka exact field different ho
    sakta hai, so handle common cases.
  */

  const networkName =
    network.name ||
    network.title ||
    network.entity_name;


  /*
    ----------------------------------------
    GET NETWORK IMAGE
    ----------------------------------------

    network_images is now an OBJECT:

    {
      "BLACKPINK": {
        main_image: {...},
        alternative_images: [...]
      }
    }
  */

  let networkData = null;


  if (networkName) {

    networkData =
      data.network_images?.[networkName];

  }


  /*
    ----------------------------------------
    FALLBACK SEARCH
    ----------------------------------------

    Agar KG ka network name exact match
    nahi karta, case-insensitive match
    try karenge.
  */

  if (!networkData && networkName) {

    const matchedKey =
      Object.keys(
        data.network_images || {}
      ).find(
        key =>
          key.toLowerCase() ===
          networkName.toLowerCase()
      );

    if (matchedKey) {

      networkData =
        data.network_images[matchedKey];

    }

  }


  /*
    ----------------------------------------
    MAIN IMAGE
    ----------------------------------------
  */

  let networkImage =
    networkData
      ?.main_image
      ?.image_url;


  /*
    ----------------------------------------
    FALLBACK
    ----------------------------------------

    Agar network ki approved main image
    available nahi hai, entity image use karo.
  */

  if (!networkImage) {

    networkImage =
      data.entity_image;

  }


  anchor.innerHTML = `

    <img
      class="entity-details-overlay__network-image"
      src="${networkImage}"
      alt="${networkName || ""}"
    />

    <span class="entity-details-overlay__network-name">
      ${networkName || "Unknown"}
    </span>

  `;


  return anchor;
}


export function createEntityOverlayKeyInsights(data) {
  
  const questions = data?.relatedQuestions;

  // Return null if questions don't exist, aren't an array, or are empty
  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    return null;
  }
  
  const section = document.createElement("section");

  section.className = "entity-details-overlay__section";

  section.innerHTML = `
    <div class="entity-details-overlay__section-heading">

      <span class="entity-details-overlay__section-icon">
        ✦
      </span>

      <h2 class="entity-details-overlay__section-title">
        Key Insights
      </h2>

    </div>

  `;
  
  const questionsListCont = document.createElement("div");
  questionsListCont.className = "entity-details-overlay__question-list";
  
  questions.forEach( result => {
    
    const resultCard = createWebResultItem(result);
    if (resultCard){
      questionsListCont.appendChild(resultCard);
    }
    
  })
  
  section.appendChild(questionsListCont);
  
  return section;
}

function createWebResultItem(result){
  const btn = document.createElement("button");
  btn.className = "entity-details-overlay__question";
  btn.innerHTML = `
    <span class="entity-details-overlay__question-icon">
      +
    </span>

    <strong class="entity-details-overlay__question-text">
      ${result?.question}
    </strong>

    <em class="entity-details-overlay__question-toggle">
      ⌄
    </em>
  
  `;
  
  return btn;
}


export function createEntityOverlayAroundTheWeb(data) {
  
  const webResults = data?.webResults;

  // Return null if webResults don't exist, aren't an array, or are empty
  if (!webResults || !Array.isArray(webResults) || webResults.length === 0) {
    return null;
  }
  
  const section = document.createElement("section");

  section.className = "entity-details-overlay__section";

  section.innerHTML = `
    <div class="entity-details-overlay__section-heading">

      <span class="entity-details-overlay__section-icon">
        ◉
      </span>

      <h2 class="entity-details-overlay__section-title">
        Around the Web
      </h2>

    </div>

  `;
  
  const webListCont = document.createElement("div");
  webListCont.className = "entity-details-overlay__web-list";
  
  webResults.forEach( result => {
    const resultCard = createWebListItem(result)
    if(resultCard){
      webListCont.appendChild(resultCard);
    }
  })
  
  section.appendChild(webListCont);
  
  return section;
}

function createWebListItem(result){
  const anchor = document.createElement("a");
  anchor.classList.add("entity-details-overlay__web-item");
  anchor.href = result.link;
  
  anchor.innerHTML = `
    <img
      class="entity-details-overlay__web-thumbnail"
      src="${result?.thumbnail}"
      alt="${result?.title}"
    />
    <div class="entity-details-overlay__web-copy">
      <h3 class="entity-details-overlay__web-title" >${result?.title}</h3>
      <p class="entity-details-overlay__web-description" >${result?.snippet}</p>
      <small class="entity-details-overlay__web-source" >${result?.source}</small>
    </div>
    <span class="entity-details-overlay__external-link">↗</span>
  `;
  
  return anchor;
}


// export function createEntityOverlayProfileFacts() {
//   const section = document.createElement("section");

//   section.className = "entity-details-overlay__section";

//   section.innerHTML = `
//     <div class="entity-details-overlay__section-heading">

//       <span class="entity-details-overlay__section-icon">
//         ▦
//       </span>

//       <h2 class="entity-details-overlay__section-title">
//         More About Cristiano Ronaldo
//       </h2>

//     </div>

//     <div class="entity-details-overlay__facts">

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Full name
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           Cristiano Ronaldo dos Santos Aveiro
//         </strong>
//       </div>

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Born
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           5 February 1985 · Funchal, Portugal
//         </strong>
//       </div>

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Current teams
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           Portugal national football team · Al-Nassr FC
//         </strong>
//       </div>

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Height
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           1.87 m
//         </strong>
//       </div>

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Net worth
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           120 crores USD (2026) · Forbes
//         </strong>
//       </div>

//       <div class="entity-details-overlay__fact">
//         <span class="entity-details-overlay__fact-label">
//           Salary
//         </span>

//         <strong class="entity-details-overlay__fact-value">
//           20.84 crores EUR (2026)
//         </strong>
//       </div>

//     </div>
//   `;

//   return section;
// }


export function createEntityOverlaySource(data) {
  const section = document.createElement("section");

  section.className = "entity-details-overlay__source";

  section.innerHTML = `
    <span>
      Primary knowledge source
    </span>

    <a
      class="entity-details-overlay__source-link"
      href="${data?.moreInfo?.primarySource?.link}"
    >
      ${data?.moreInfo?.primarySource?.name} ↗
    </a>
  `;

  return section;
}