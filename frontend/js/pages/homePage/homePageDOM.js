import {formatRelativeTime} from "../pulsePage/pulsePageLogic.js";

export function createHomeScreen(){
  const div = document.createElement("div");
  div.className = "home__screen";
  return div
}

export function createHeader(){
  const div = document.createElement("div");
  div.className = "home-header";
  div.innerHTML= `
    <h2 class="app-header__name">Deragle</h2>
    <div class="home-header__btn header__more-btn">
      <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="black"><path d="M479.79-192Q450-192 429-213.21t-21-51Q408-294 429.21-315t51-21Q510-336 531-314.79t21 51Q552-234 530.79-213t-51 21Zm0-216Q450-408 429-429.21t-21-51Q408-510 429.21-531t51-21Q510-552 531-530.79t21 51Q552-450 530.79-429t-51 21Zm0-216Q450-624 429-645.21t-21-51Q408-726 429.21-747t51-21Q510-768 531-746.79t21 51Q552-666 530.79-645t-51 21Z"/></svg>
    </div>
  `;
  return div;
}


export function createDeragleIdeaBar(){
  const section = document.createElement("section");
  section.classList.add("deragleIdeaBarSection");

  const content = document.createElement("div");
  content.className = "deragleIdeaBar";

  content.innerHTML = `
    <div class="ideaBar-backBar">
      <div class="ideaBar-backBtn">
        <svg xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          height="20px"
          width="20px"
          fill="#e3e3e3">
          <path d="M6.06,15L5,13.94L8.94,10L5,6.06L6.06,5L10,8.94L13.94,5L15,6.06L11.06,10L15,13.94L13.94,15L10,11.06L6.06,15Z"/>
        </svg>
      </div>
    </div>

    <div class="ideaBar-eyebrow">
      DISCOVER · EXPLORE · FOLLOW · TRACK
    </div>

    <h2 class="ideaBar-title">
      Everything you care about, in one place.
    </h2>

    <div class="ideaBar-description">

      <p>
        Deragle is a discovery and tracking platform that helps you
        keep up with the things you're interested in.
      </p>

      <p>
        Explore artists, music groups, games, companies, personalities
        and more. Discover entities you're interested in, open their
        profiles to learn more, and follow the ones that matter to you.
      </p>

      <p>
        Once you follow an entity, you can keep track of its available
        updates in one place instead of searching across multiple
        websites. Can't find something you're looking for?
        You can also request an entity to be added to Deragle.
      </p>

    </div>
  `;

  section.appendChild(content);

  return section;
}


export function createTrendingEntitiesList(){
  const container = document.createElement("div");
  container.classList.add("trendingEntities__container");
  container.innerHTML = `
  <div class="trendEnt__cont_header">
    <div class="trentEnt__header_name_cont">
      <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=black><path d="m147-209-51-51 281-281 152 152 212-211H624v-72h240v240h-72v-117L529-287 377-439 147-209Z"/></svg>
      <p class="trentEnt__header_name">
        Trending Entities
      </p>
    </div>
    <button class="trendEnt__expand_btn" >
      View All
    </button>
  </div>
  <div class="trendEnt__cards_cont">
  </div>
  `;
  return container;
}

export function createTrendingEntity(data){
  const card = document.createElement("div");
  card.className = "trendEntity__card";
  card.innerHTML = `
    <div class="trendEntity__image_cont">
      <img
        class="trendEntity__image"
        loading="lazy"
        decoding="async"
        src="${data.image_url}"
        alt="${data.title}"
      />
    </div>

    <div class="trendEntity__name">
      ${data.title}
    </div>

    <div class="trendEntity__type">
      ${data.type}
    </div>
  `;

  return card;
}

// -----------------------------------------------
// HOME TRENDING CARDS
// -----------------------------------------------


export function createTrendingCards(){
  const container = document.createElement("div");
  container.classList.add("home-trending-cards-container");
  container.innerHTML = `
  <div class="home-trending-carousel">
    <div class="home-trending-cards">
      </div>
  </div>
  `;
  return container;
}

export function homeTrendingCard(article,slicedDescription=null){
  
  const description = slicedDescription ? slicedDescription : article.description;
  
  const div = document.createElement("div");
  div.className = "home-trending-card";
  div.innerHTML = `
  <div class="home-trending-card__body">
  
    <div class="home-trending-card__content">
  
      <div class="home-trending-card__header">
  
        <div class="home-trending-card__details">
  
          <div class="home-trending-card__type-cont">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -960 960 960"
              width="20px"
              fill="currentColor"
            >
              <path d="M326-171q-15-11-22-28l-92-241H40v-80h228l92 244 184-485q7-17 22-28t34-11q19 0 34 11t22 28l92 241h172v80H692l-92-244-184 485q-7 17-22 28t-34 11Z"/>
            </svg>
  
            <p class="home-trending-card__type">
              Trending Now
            </p>
          </div>
  
          <div class="home-trending-card__title-cont">
            <p class="home-trending-card__title">
              ${article.title}
            </p>
          </div>
  
          <div class="home-trending-card__description-cont">
            <p class="home-trending-card__description">
              ${description}
            </p>
          </div>
  
        </div>
  
        <div class="home-trending-card__image-cont">
          <img
            loading="lazy"
            decoding="async"
            src="${article.article_img}"
            alt="No image"
            class="home-trending-card__image"
          >
        </div>
  
      </div>
  
    </div>
  
    <div class="home-trending-card__footer">
  
      <div class="home-trending-card__source-cont">
  
        <p class="home-trending-card__source">
          ${article?.source?.name}
        </p>
  
        <button class="home-trending-card__source-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="17px"
            viewBox="0 -960 960 960"
            width="17px"
            fill="currentColor"
          >
            <path d="M216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h264v72H216v528h528v-264h72v264q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm171-192-51-51 357-357H576v-72h240v240h-72v-117L387-336Z"/>
          </svg>
        </button>
  
      </div>
  
    </div>
  </div>
  `;
  return div;
}

// creating dots conatiner

export function createNowCardsDotsCont(){
  const div = document.createElement("div");
  div.classList.add("home-trending-dots");
  return div
}

export function createNowCardsDot(index, active = false){
  const span = document.createElement("span");

  span.classList.add("home-trending-dot");
  if (index===0){
    span.classList.add("home-trending-dot--active");
  }

  if (active) {
    span.classList.add("home-trending-dot--active");
  }

  span.dataset.index = index;

  return span;
}


// -----------------------------------------------
// CREATING EXPLORE OR PULSE DOM 
// -----------------------------------------------

export function createExploreContainer(){
 const container = document.createElement("div");
 container.classList.add("home__explore-container");
 container.innerHTML = `
 <div class="explore__cont_header">
    <div class="explore__header_name_cont">
      <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=black><path d="m312-312 264-72 72-264-264 72-72 264Zm168-120q-20 1-34-13.5T432-480q0-20 14-34t34-14q20 0 34 14t14 34q0 20-14 34t-34 14Zm.28 336Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.05-72Q610-168 701-259.23t91-221Q792-610 700.77-701t-221-91Q350-792 259-700.77t-91 221Q168-350 259.23-259t221 91ZM480-480Z"/></svg>
      <p class="explore__header_name">
        Explore More
      </p>
    </div>
  </div>
 `;
 
 return container;
}

export function createExploreCard(data) {

  const article = document.createElement("article");

  article.className = "explore-card";


  // ============================================================
  // STORE COMPLETE ARTICLE OBJECT
  // ============================================================

  article.dataset.article =
    JSON.stringify(data);


  // ============================================================
  // DATA
  // ============================================================

  const entityName =
    data?.entity_name ||
    "Unknown";


  const entityId =
    data?.entity_id ||
    data?.entity?.entity_id ||
    "";


  const title =
    data?.title ||
    "Untitled article";


  const fullDescription =
    String(
      data?.description || ""
    ).trim();


  const isLongDescription =
    fullDescription.length > 200;


  const shortDescription =
    isLongDescription
      ? fullDescription
          .slice(0, 200)
          .trimEnd() + "..."
      : fullDescription;


  const author =
    data?.author ||
    "Unknown";


  const source =
    data?.source?.name ||
    (
      typeof data?.source === "string"
        ? data.source
        : "Unknown"
    );


  const image =
    data?.article_img ||
    "/assets/images/article-fallback.png";


  const articleUrl =
    data?.article_url ||
    "";


  const articleDate =
    formatRelativeTime(
      data?.pub_date
    );


  // ============================================================
  // IMAGE DATA
  // ============================================================

  const articleImages =
    Array.isArray(
      data?.article_images
    )
      ? data.article_images
      : Array.isArray(
          data?.images
        )
        ? data.images
        : [];


  // ============================================================
  // CARD STRUCTURE
  // ============================================================

  article.innerHTML = `

    <!-- ======================================================
         HERO IMAGE
    ======================================================= -->

    <div class="explore-card__image-wrapper">

      <img
        class="explore-card__image"
        loading="lazy"
        src="${image}"
        decoding="async""
        alt=""
        onerror="this.onerror=null;this.src='../../../assets/article_fallback_image.png';"
      >

      <div
        class="explore-card__image-overlay"
      ></div>


      <!-- ====================================================
           ENTITY IDENTITY
      ===================================================== -->

      <div
        class="explore-card__entity"
        title="${entityId || entityName}"
      >

        <span
          class="explore-card__entity-icon"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            aria-hidden="true"
          >
            <path
              d="M326-171q-15-11-22-28l-92-241H40v-80h228l92 244 184-485q7-17 22-28t34-11q19 0 34 11t22 28l92 241h172v80H692l-92-244-184 485q-7 17-22 28t-34 11Z"
            />
          </svg>

        </span>


        <span
          class="explore-card__entity-name"
        >
          ${entityName}
        </span>


        ${
          entityId
            ? `
              <span
                class="explore-card__entity-id"
              >
                ${entityId}
              </span>
            `
            : ""
        }

      </div>

    </div>


    <!-- ======================================================
         CARD BODY
    ======================================================= -->

    <div class="explore-card__body">


      <!-- ====================================================
           TITLE
      ===================================================== -->

      <div
        class="explore-card__title-cont"
      >

        <h3
          class="explore-card__title"
        >
          ${title}
        </h3>

      </div>


      <!-- ====================================================
           DESCRIPTION
      ===================================================== -->

      ${
        fullDescription
          ? `
            <div
              class="explore-card__description-cont"
            >

              <p
                class="explore-card__description"
              >

                <span
                  class="explore-card__description-text"
                >
                  ${shortDescription}
                </span>

              </p>


              ${
                isLongDescription
                  ? `
                    <button
                      type="button"
                      class="explore-card__more-btn"
                    >

                      <span>
                        Read more
                      </span>

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 -960 960 960"
                        aria-hidden="true"
                      >
                        <path
                          d="m480-320 160-160-160-160-56 56 104 104-104 104 56 56Z"
                        />
                      </svg>

                    </button>
                  `
                  : ""
              }

            </div>
          `
          : ""
      }


      <!-- ====================================================
           FOOTER
      ===================================================== -->

      <div
        class="explore-card__information"
      >


        <!-- DATE -->

        <div
          class="explore-card__info-item"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            aria-hidden="true"
          >
            <path
              d="M216-96q-29 0-50.5-21.5T144-168v-528q0-29 21.5-50.5T216-768h72v-96h72v96h240v-96h72v96h72q29 0 50.5 21.5T816-696v528q0 29-21.5 50.5T744-96H216Zm0-72h528v-360H216v360Zm0-432h528v-96H216v96Zm0 0v-96 96Z"
            />
          </svg>


          <div
            class="explore-card__info-content"
          >

            <span
              class="explore-card__info-value"
            >
              ${articleDate}
            </span>

          </div>

        </div>


        <!-- AUTHOR -->

        <div
          class="explore-card__info-item"
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            aria-hidden="true"
          >
            <path
              d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Z"
            />
          </svg>


          <div
            class="explore-card__info-content"
          >

            <span
              class="explore-card__info-value"
            >
              ${author}
            </span>

            <span
              class="explore-card__info-label"
            >
              Author
            </span>

          </div>

        </div>


        <!-- SOURCE -->

        <div
          class="
            explore-card__info-item
            explore-card__source-info
          "
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            aria-hidden="true"
          >
            <path
              d="M480-80q-82 0-155-31.5T197-197q-55-55-86-128T80-480q0-82 31-155t86-128q55-55 128-86t155-31q82 0 155 31t128 86q55 55 86 128t31 155q0 82-31 155t-86 128q-55 55-128 86T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Z"
            />
          </svg>


          <div
            class="explore-card__info-content"
          >

            <span
              class="explore-card__info-value"
            >
              ${source}
            </span>

            <span
              class="explore-card__info-label"
            >
              Source
            </span>

          </div>

        </div>


        <!-- OPEN ARTICLE -->

        <button
          type="button"
          class="source_link--btn"
          aria-label="Open article"
          ${articleUrl ? "" : "disabled"}
        >

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 -960 960 960"
            aria-hidden="true"
          >
            <path
              d="M216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h264v72H216v528h528v-264h72v264q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm171-192-51-51 357-357H576v-72h240v240h-72v-117L387-336Z"
            />
          </svg>

        </button>

      </div>

    </div>

  `;

  return article;

}