
/* DERAGLE REVIEW PAGE — all DOM is dynamically injected */

const MAX_LENGTH = 500;

const icon = (name) => ({
  back:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"></path><path d="M12 19l-7-7 7-7"></path></svg>`,
  send:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13"></path><path d="M22 2l-7 20-4-9-9-4z"></path></svg>`
}[name] || "");

function createPage(){
  const page=document.createElement("main");
  page.className="review-page";

  const header=document.createElement("header");
  header.className="review-page__header";

  const back=document.createElement("button");
  back.type="button";
  back.className="review-page__back";
  back.setAttribute("aria-label","Go back");
  back.innerHTML=icon("back");

  const headerTitle=document.createElement("h1");
  headerTitle.className="review-page__header-title";
  headerTitle.textContent="Feedback & Review";

  const spacer=document.createElement("div");
  spacer.className="review-page__header-spacer";

  header.append(back,headerTitle,spacer);

  const content=document.createElement("div");
  content.className="review-page__content";

  const intro=document.createElement("section");
  intro.className="review-page__intro";

  const eyebrow=document.createElement("p");
  eyebrow.className="review-page__eyebrow";
  eyebrow.textContent="Your voice matters";

  const title=document.createElement("h2");
  title.className="review-page__title";
  title.textContent="Help us make Deragle better.";

  const description=document.createElement("p");
  description.className="review-page__description";
  description.textContent="Tell us about a problem, request, idea, or anything you want Deragle to improve.";

  intro.append(eyebrow,title,description);

  const card=document.createElement("section");
  card.className="review-card";

  const heading=document.createElement("h2");
  heading.className="review-card__heading";
  heading.textContent="Share your feedback";

  const hint=document.createElement("p");
  hint.className="review-card__hint";
  hint.textContent="Write it in your own words. We only need your description.";

  const wrap=document.createElement("div");
  wrap.className="review-input-wrap";

  const textarea=document.createElement("textarea");
  textarea.className="review-input";
  textarea.maxLength=MAX_LENGTH;
  textarea.placeholder="Describe your problem, request, suggestion, or feedback...";
  textarea.setAttribute("aria-label","Your feedback");

  const counter=document.createElement("span");
  counter.className="review-input__counter";
  counter.textContent=`0/${MAX_LENGTH}`;

  wrap.append(textarea,counter);

  const submit=document.createElement("button");
  submit.type="button";
  submit.className="review-submit";
  submit.innerHTML=`${icon("send")}<span>Submit Feedback</span>`;

  card.append(heading,hint,wrap,submit);

  const status=document.createElement("div");
  status.className="review-status";
  status.setAttribute("role","status");
  status.setAttribute("aria-live","polite");

  const note=document.createElement("p");
  note.className="review-page__note";
  note.textContent="We read every message carefully and use your feedback to improve Deragle.";

  content.append(intro,card,status,note);
  page.append(header,content);

  return {page,back,textarea,counter,submit,status};
}

function setStatus(status,message,type){
  status.textContent=message;
  status.className=`review-status review-status--${type} is-visible`;
}

function clearStatus(status){
  status.textContent="";
  status.className="review-status";
}

function setupListeners(data){
  const {back,textarea,counter,submit,status}=data;

  textarea.addEventListener("input",()=>{
    counter.textContent=`${textarea.value.length}/${MAX_LENGTH}`;
    if(status.classList.contains("is-visible")) clearStatus(status);
  });

  submit.addEventListener("click",()=>{
    const message=textarea.value.trim();

    if(!message){
      setStatus(status,"Please write your feedback before submitting.","error");
      textarea.focus();
      return;
    }

    /*
      SERVER TODO:
      Replace this mock block with the real review API later.
    */
    console.log("DERAGLE REVIEW — MOCK:",{
      message,
      createdAt:new Date().toISOString()
    });

    setStatus(
      status,
      "Thanks! Your feedback has been received in this frontend demo.",
      "success"
    );

    textarea.value="";
    counter.textContent=`0/${MAX_LENGTH}`;
  });

  back.addEventListener("click",()=>{
    window.dispatchEvent(new CustomEvent("deragle:review-back"));

    if(window.history.length>1){
      window.history.back();
    }
  });
}

export function setupReviewPage(){
  const app=document.querySelector("#app");

  if(!app){
    console.error("DERAGLE REVIEW: #app not found.");
    return null;
  }

  app.innerHTML="";

  const data=createPage();
  app.appendChild(data.page);
  setupListeners(data);

  return data.page;
}

export function renderReviewScreen(){
  return setupReviewPage();
}

renderReviewScreen();