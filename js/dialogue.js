export function getDialogueMessage(dataset, property) {
  const pages = dataset[`${property}Pages`];

  return pages
    ? JSON.parse(pages)
    : dataset[property];
}


export function createDialoguePlayer({
  dialogue,
  dialogueText,
  transitionDelay,
  hideDelay
}) {
  if (!dialogue || !dialogueText) {
    return {
      show() {}
    };
  }

  const nextButton =
    document.createElement("button");

  nextButton.className =
    "dialogue-next";

  nextButton.type = "button";
  nextButton.textContent = "›";
  nextButton.setAttribute(
    "aria-label",
    "Следующая часть реплики"
  );

  nextButton.hidden = true;

  dialogue.appendChild(nextButton);

  let pages = [];
  let pageIndex = 0;
  let renderTimer = null;
  let hideTimer = null;

  function hideDialogue() {
    dialogue.classList.remove(
      "is-visible",
      "has-pages"
    );

    nextButton.hidden = true;
  }

  function scheduleHide(delay) {
    clearTimeout(hideTimer);

    hideTimer = setTimeout(
      hideDialogue,
      delay
    );
  }

  function show(message) {
    if (
      !message ||
      (
        Array.isArray(message) &&
        message.length === 0
      )
    ) {
      return;
    }

    pages = Array.isArray(message)
      ? message
      : [message];

    pageIndex = 0;

    clearTimeout(renderTimer);
    clearTimeout(hideTimer);

    dialogue.classList.remove(
      "is-visible",
      "has-pages"
    );

    nextButton.hidden = true;

    renderTimer = setTimeout(() => {
      dialogueText.textContent =
        pages[pageIndex];

      if (pages.length > 1) {
        dialogue.classList.add("has-pages");
        nextButton.hidden = false;
      }

      dialogue.classList.add("is-visible");
    }, transitionDelay);

    scheduleHide(
      transitionDelay + hideDelay
    );
  }

  nextButton.addEventListener(
    "click",
    (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (pageIndex >= pages.length - 1) {
        return;
      }

      pageIndex += 1;
      dialogueText.textContent =
        pages[pageIndex];

      if (pageIndex >= pages.length - 1) {
        nextButton.hidden = true;
      }

      scheduleHide(hideDelay);
    }
  );

  return { show };
}
