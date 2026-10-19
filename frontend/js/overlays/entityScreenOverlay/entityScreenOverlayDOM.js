export function createEntityScreen(){
  const screen = document.createElement("div");
  screen.classList.add("entity__screen");
  return screen;
}

export function createEntityScreenHeader(name){
  const header = document.createElement("div");
  header.className = "entity__screen_header";
  header.innerHTML = `
  <div class= "entity__backscreen_btn" >
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="1f1f1f"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>
  </div>
  <p class="screen__header_name">
    ${name}
  </p>
  <p class="screen__header_name">
  </p>`;
  return header;
}

export function createEntityCardsCont(){
  const cont = document.createElement("div");
  cont.classList.add("entity__cards_cont");
  return cont;
}