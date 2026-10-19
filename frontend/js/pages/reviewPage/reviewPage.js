/* DERAGLE REVIEW PAGE — Main Controller */

import { createReviewPage } from "./reviewPageDOM.js";
import { setupReviewListeners } from "./reviewPageListeners.js";

export function renderReviewScreen() {
  return setupReviewPage();
}

export function setupReviewPage() {
  const data = createReviewPage();

  setupReviewListeners(data);

  return data.page;
}