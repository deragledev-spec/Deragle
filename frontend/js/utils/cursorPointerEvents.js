export function enableVerticalDragScroll(container) {
  let isDragging = false;
  let startY = 0;
  let startScrollTop = 0;

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    startY = e.clientY;
    startScrollTop = container.scrollTop;

    container.setPointerCapture(e.pointerId);
  });

  container.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    const distance = e.clientY - startY;

    container.scrollTop = startScrollTop - distance;
  });

  container.addEventListener("pointerup", () => {
    isDragging = false;
  });

  container.addEventListener("pointercancel", () => {
    isDragging = false;
  });
}

export function enableHorizontalDragScroll(container) {
  let isPointerDown = false;
  let isDragging = false;

  let startX = 0;
  let startScrollLeft = 0;
  let pointerId = null;

  const dragThreshold = 5;

  container.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;

    isPointerDown = true;
    isDragging = false;

    startX = e.clientX;
    startScrollLeft = container.scrollLeft;
    pointerId = e.pointerId;
  });

  container.addEventListener("pointermove", (e) => {
    if (!isPointerDown || e.pointerId !== pointerId) return;

    const distance = e.clientX - startX;

    if (!isDragging && Math.abs(distance) > dragThreshold) {
      isDragging = true;
      container.classList.add("is-dragging");
      container.setPointerCapture(e.pointerId);
    }

    if (!isDragging) return;

    container.scrollLeft = startScrollLeft - distance;
  });

  container.addEventListener("pointerup", (e) => {
    if (e.pointerId !== pointerId) return;

    isPointerDown = false;
    container.classList.remove("is-dragging");

    pointerId = null;
  });

  container.addEventListener("pointercancel", () => {
    isPointerDown = false;
    isDragging = false;
    pointerId = null;

    container.classList.remove("is-dragging");
  });

  container.addEventListener("click", (e) => {
    if (!isDragging) return;

    e.preventDefault();
    e.stopPropagation();

    isDragging = false;
  }, true);
}