import {formatRelativeTime} from "./pulsePageLogic.js";

export function createPulseScreen(){
  const pulseScreen = document.createElement("div");
  pulseScreen.classList.add("pulseScreen");
  return pulseScreen;
}

export function createPulseHeader() {

  const div = document.createElement("div");

  div.className = "pulse-header";

  div.innerHTML = `
    
    <button
      class="pulse-header__brand toggle_btn"
      aria-label="Open navigation"
      type="button"
    >

      <span class="pulse-header__icon">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <path
            d="M3 25h7l4-11 7 22 7-27 6 20 4-4h7"
          />
        </svg>

      </span>

      <span class="pulse-header__title">
        Pulse
      </span>

    </button>


    <button
      class="pulse-header__refresh"
      type="button"
      aria-label="Refresh Pulse"
    >

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M17.65 6.35A7.95 7.95 0 0 0 12 4
             c-4.42 0-7.99 3.58-7.99 8
             s3.57 8 7.99 8
             c3.73 0 6.84-2.55 7.73-6h-2.08
             A6 6 0 1 1 12 6
             c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z"
        />
      </svg>

    </button>

  `;

  return div;
}

export function createPulsePills(entities){
  const outerDiv = document.createElement("div");
  outerDiv.className = "pulse-pills";
  const innerDiv = document.createElement("div");
  innerDiv.className = "pills";
  const container = document.createElement("div");
  container.className = "pills__container";
  
  // entities creation
  entities.forEach((entity,index) => {
    if (index > 10){
      return
    }
    const button = document.createElement("button");
    button.className = "pill__btn";
    if (index === 0){
      button.classList.add("pill__btn--active");
    }
    
    button.textContent = entity.name;
    button.dataset.id = entity.id;
    
    container.appendChild(button);
  })
  
  innerDiv.appendChild(container)
  outerDiv.appendChild(innerDiv)
  
  return outerDiv;
}

export function createPulseContainer(){
  const cont = document.createElement("div");
  cont.className = "pulse-container";
  return cont;
}

export function createPulseCard(data) {

  const article = document.createElement("article");

  article.className = "pulse-card";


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

    <div class="pulse-card__image-wrapper">

      <img
        class="pulse-card__image"
        loading="lazy"
        src="${image}"
        decoding="async""
        alt=""
        onerror="this.onerror=null;this.src='../../../assets/article_fallback_image.png';"
      >

      <div
        class="pulse-card__image-overlay"
      ></div>


      <!-- ====================================================
           ENTITY IDENTITY
      ===================================================== -->

      <div
        class="pulse-card__entity"
        title="${entityId || entityName}"
      >

        <span
          class="pulse-card__entity-icon"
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
          class="pulse-card__entity-name"
        >
          ${entityName}
        </span>


        ${
          entityId
            ? `
              <span
                class="pulse-card__entity-id"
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

    <div class="pulse-card__body">


      <!-- ====================================================
           TITLE
      ===================================================== -->

      <div
        class="pulse-card__title-cont"
      >

        <h3
          class="pulse-card__title"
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
              class="pulse-card__description-cont"
            >

              <p
                class="pulse-card__description"
              >

                <span
                  class="pulse-card__description-text"
                >
                  ${shortDescription}
                </span>

              </p>


              ${
                isLongDescription
                  ? `
                    <button
                      type="button"
                      class="pulse-card__more-btn"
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
        class="pulse-card__information"
      >


        <!-- DATE -->

        <div
          class="pulse-card__info-item"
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
            class="pulse-card__info-content"
          >

            <span
              class="pulse-card__info-value"
            >
              ${articleDate}
            </span>

          </div>

        </div>


        <!-- AUTHOR -->

        <div
          class="pulse-card__info-item"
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
            class="pulse-card__info-content"
          >

            <span
              class="pulse-card__info-value"
            >
              ${author}
            </span>

            <span
              class="pulse-card__info-label"
            >
              Author
            </span>

          </div>

        </div>


        <!-- SOURCE -->

        <div
          class="
            pulse-card__info-item
            pulse-card__source-info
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
            class="pulse-card__info-content"
          >

            <span
              class="pulse-card__info-value"
            >
              ${source}
            </span>

            <span
              class="pulse-card__info-label"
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