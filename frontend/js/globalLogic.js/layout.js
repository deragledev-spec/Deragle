import {createAppFooter} from "../globalDOMS.js/layout.js";

import {
  renderSearchOverlay
 } from "../overlays/searchOverlay/searchOverlay.js";


export function renderAppFooter(){
    const footer = createAppFooter();
    addActiveBtnListeners(footer);
    return footer;
}

function addActiveBtnListeners(footer){
  const btns = footer.querySelectorAll(".app-footer__btn_content");
  btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
      btns.forEach((bt) => {bt.classList.remove("app-footer__btn_content--active")});
      btn.classList.add("app-footer__btn_content--active");
    })
  })
}