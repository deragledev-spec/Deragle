export function createAppFooter(){
  const div = document.createElement("div");
  div.className = "app-footer";
  div.innerHTML = `
    <button data-screen="review" class="app-footer__btn review__btn">
      <div class="app-footer__btn_content">
        <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#e3e3e3"><path d="M479.79-360q15.21 0 25.71-10.29t10.5-25.5q0-15.21-10.29-25.71t-25.5-10.5q-15.21 0-25.71 10.29t-10.5 25.5q0 15.21 10.29 25.71t25.5 10.5ZM444-480h72v-264h-72v264ZM96-96v-696q0-29.7 21.15-50.85Q138.3-864 168-864h624q29.7 0 50.85 21.15Q864-821.7 864-792v480q0 29.7-21.15 50.85Q821.7-240 792-240H240L96-96Zm114-216h582v-480H168v522l42-42Zm-42 0v-480 480Z"/></svg>
        Review
      </div>
    </button>
    <button data-screen="home" class="app-footer__btn home__btn">
      <div class="app-footer__btn_content app-footer__btn_content--active">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M264-216h96v-240h240v240h96v-348L480-726 264-564v348Zm-72 72v-456l288-216 288 216v456H528v-240h-96v240H192Zm288-327Z"/></svg>
        Home
      </div>
    </button>
    <button data-screen="pulse" class="pulse__btn app-footer__btn">
      <div class="app-footer__btn_content">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M328-203q-15-11-22-28l-86-213H48v-72h221l93 232 180-446q7-16.56 22-27.28Q579-768 598-768t34 11q15 11 22 28l86 213h172v72H692l-94-232-180 446q-7 16.56-22 27.28Q381-192 362-192t-34-11Z"/></svg>
        Pulse
      </div>
    </button>
    <button data-screen="search" class="app-footer__btn search__btn">
      <div class="app-footer__btn_content">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="M765-144 526-383q-30 22-65.79 34.5-35.79 12.5-76.18 12.5Q284-336 214-406t-70-170q0-100 70-170t170-70q100 0 170 70t70 170.03q0 40.39-12.5 76.18Q599-464 577-434l239 239-51 51ZM384-408q70 0 119-49t49-119q0-70-49-119t-119-49q-70 0-119 49t-49 119q0 70 49 119t119 49Z"/></svg>
        Search
      </div>
    </button>
  `;
  return div;
}