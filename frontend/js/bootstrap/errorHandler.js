const app = document.querySelector("#app");

export function handleBootError(err){
  app.innerHTML = `<p style = "color:red" >${err} <p>`;
}