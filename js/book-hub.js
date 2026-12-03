import {
  turnPageTo
} from "./main.js";


export function initBookHubScene() {

  const scene =
    document.getElementById(
      "bookHubScene"
    );

  if (!scene) {
    return;
  }


  const map =
    document.getElementById(
      "bookHubMap"
    );

  const collection =
    document.getElementById(
      "bookHubCollection"
    );

  const back =
    document.getElementById(
      "bookHubBack"
    );

  const caption =
    document.getElementById(
      "bookHubCaption"
    );


  /* =========================================
     ПОДСКАЗКИ
  ========================================= */

  function showCaption(text) {

    if (!caption) {
      return;
    }

    caption.textContent = text;

    caption.classList.add(
      "is-visible"
    );

  }


  function hideCaption() {

    caption?.classList.remove(
      "is-visible"
    );

  }


  map?.addEventListener(
    "mouseenter",
    () => {

      showCaption(
        "Вернуться туда, где всё начиналось."
      );

    }
  );


  map?.addEventListener(
    "mouseleave",
    hideCaption
  );


  collection?.addEventListener(
    "mouseenter",
    () => {

      showCaption(
        "То, что удалось сохранить."
      );

    }
  );


  collection?.addEventListener(
    "mouseleave",
    hideCaption
  );


  /* =========================================
     КАРТА
  ========================================= */

  map?.addEventListener(
    "click",
    async () => {

      map.disabled = true;

      await turnPageTo(
        "map"
      );

    }
  );


  /* =========================================
     КОЛЛЕКЦИЯ
  ========================================= */

  collection?.addEventListener(
    "click",
    async () => {

      collection.disabled = true;

      await turnPageTo(
        "collection"
      );

    }
  );


  /* =========================================
     ГОСТИНАЯ
  ========================================= */

  back?.addEventListener(
    "click",
    async () => {

      back.disabled = true;

      await turnPageTo(
        "final-room"
      );

    }
  );

}