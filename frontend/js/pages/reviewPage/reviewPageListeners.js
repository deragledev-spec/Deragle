/* DERAGLE REVIEW PAGE — Event Listeners */

import {
  setStatus,
  clearStatus,
  createReviewPayload
} from "./reviewPageLogic.js";

import { postServer } from "../../api/reviewApi.js";

export function setupReviewListeners(data) {
  const {
    form,
    name,
    nameCounter,
    entity,
    entityCounter,
    type,
    message,
    messageCounter,
    submit,
    status
  } = data;

  // Character counter fields

  const counterPairs = [
    [name, nameCounter],
    [entity, entityCounter],
    [message, messageCounter]
  ];

  counterPairs.forEach(([input, counter]) => {
    input.addEventListener("input", () => {
      counter.textContent =
        `${input.value.length}/${input.maxLength}`;

      if (status.classList.contains("is-visible")) {
        clearStatus(status);
      }
    });
  });

  // Feedback type change

  type.addEventListener("change", () => {
    const isEntityRequest =
      type.value === "entity_request";

    entity.required = isEntityRequest;

    entity.closest(".review-field").hidden =
      !isEntityRequest;

    submit.querySelector("span").textContent =
      isEntityRequest
        ? "Submit Request"
        : "Submit Feedback";

    if (isEntityRequest) {
      entity.placeholder =
        "e.g. BTS, a creator, a course...";
    } else {
      entity.value = "";

      entityCounter.textContent =
        `0/${entity.maxLength}`;
    }

    clearStatus(status);
  });

  // Form submission

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = createReviewPayload({
      name,
      entity,
      type,
      message
    });

    // Entity validation

    if (
      type.value === "entity_request" &&
      !payload.entityName
    ) {
      setStatus(
        status,
        "Please enter an entity name.",
        "error"
      );

      entity.focus();

      return;
    }

    // Message validation

    if (!payload.message) {
      setStatus(
        status,
        "Please share your thoughts first.",
        "error"
      );

      message.focus();

      return;
    }

    await postServer(payload);
    console.log("DERAGLE FEEDBACK - Sended Successfully");

    console.log("DERAGLE FEEDBACK — MOCK:", {
      ...payload,
      createdAt: new Date().toISOString()
    });

    setStatus(
      status,
      "Thank you! Your feedback has been recorded in this demo.",
      "success"
    );

    // Reset fields

    name.value = "";
    entity.value = "";
    message.value = "";

    // Reset character counters

    counterPairs.forEach(([input, counter]) => {
      counter.textContent =
        `0/${input.maxLength}`;
    });
  });
}