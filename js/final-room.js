import {
  turnPageTo
} from "./main.js";

import {
  unlockCard
} from "./collection.js";


export function initFinalRoomScene() {

  const scene =
    document.getElementById(
      "finalRoomScene"
    );

  if (!scene) {
    return;
  }


  const whisper =
    document.getElementById(
      "finalRoomWhisper"
    );

  const book =
    document.getElementById(
      "finalRoomBook"
    );

  const navigationButtons =
    scene.querySelectorAll(
      "[data-final-room-nav]"
    );

  const devMenu =
    scene.querySelector(
      ".final-room-dev-menu"
    );

  const devMode =
    new URLSearchParams(
      window.location.search
    ).get("dev") === "1";

  if (devMode) {
    devMenu?.removeAttribute("hidden");
  } else {
    devMenu?.remove();
  }

  const destinations =
    devMode
      ? scene.querySelectorAll(
          "[data-final-destination]"
        )
      : [];

  const found =
    document.getElementById(
      "finalRoomFound"
    );


  localStorage.setItem(
    "freeRoamUnlocked",
    "true"
  );

  if (
    localStorage.getItem("freeRoamUnlocked") === "true"
  ) {
    book?.classList.add(
      "is-awake"
    );

    book?.addEventListener(
      "click",
      async (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (book.disabled) {
          return;
        }

        book.disabled = true;

        try {
          await turnPageTo(
            "book-hub"
          );
        } catch (error) {
          console.error(
            "Ошибка перехода в книгу:",
            error
          );

          book.disabled = false;
        }
      }
    );
  }

  if (
    localStorage.getItem("freeRoamUnlocked") === "true"
  ) {
    navigationButtons.forEach(button => {
      button.addEventListener(
        "click",
        async event => {
          event.preventDefault();
          event.stopPropagation();

          if (button.disabled) {
            return;
          }

          const destination =
            button.dataset.finalRoomNav === "previous"
              ? "congratulations"
              : "final-family";

          button.disabled = true;

          try {
            await turnPageTo(destination);
          } catch (error) {
            console.error(
              "Не удалось переключить финальную сцену:",
              error
            );

            button.disabled = false;
          }
        }
      );
    });
  }


  if (
    unlockCard(
      "characters",
      "rita"
    )
  ) {
    requestAnimationFrame(() => {
      found?.classList.add(
        "is-visible"
      );
    });

    setTimeout(() => {
      found?.classList.remove(
        "is-visible"
      );
    }, 3000);
  }


  /* =========================
     ТИХАЯ НАДПИСЬ
  ========================= */

  setTimeout(() => {

    whisper?.classList.add(
      "is-visible"
    );

  }, 2200);


  setTimeout(() => {

    whisper?.classList.remove(
      "is-visible"
    );

  }, 5200);


  /* =========================
     ВРЕМЕННЫЕ ПЕРЕХОДЫ
  ========================= */

  destinations.forEach(
    (button) => {

      button.addEventListener(
        "click",
        async (event) => {

          event.preventDefault();
          event.stopPropagation();


          const destination =
            button.dataset.finalDestination;


          console.log(
            "Переход:",
            destination
          );


          if (!destination) {
            return;
          }


          button.disabled = true;


          try {

            await turnPageTo(
              destination
            );

          } catch (error) {

            console.error(
              "Ошибка перехода:",
              error
            );

            button.disabled = false;

          }

        }
      );

    }
  );

}