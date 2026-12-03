import {
  turnPageTo
} from "./main.js";

import {
  unlockCard
} from "./collection.js";
import {
  createDialoguePlayer,
  getDialogueMessage
} from "./dialogue.js";


export function initFinalMiniScene() {

  const scene =
    document.querySelector(
      "[data-final-scene]"
    );


  const backButton =
    document.querySelector(
      "[data-final-back]"
    );

  const sceneNavigation = {
    family: {
      previous: "final-room",
      next: "final-sisters"
    },
    sisters: {
      previous: "final-family",
      next: "final-shamil"
    },
    shamil: {
      previous: "final-sisters",
      next: "congratulations"
    }
  };

  const navigationButtons =
    scene?.querySelectorAll(
      "[data-final-nav]"
    ) || [];


  /* =========================================
     КНОПКА НАЗАД
  ========================================= */

  if (backButton) {

    backButton.addEventListener(
      "click",
      async () => {

        if (backButton.disabled) {
          return;
        }


        backButton.disabled = true;


        await turnPageTo(
          "final-room"
        );

      }
    );

  }


  navigationButtons.forEach(
    button => {
      button.addEventListener(
        "click",
        async event => {
          event.preventDefault();
          event.stopPropagation();

          if (button.disabled) {
            return;
          }

          const destination =
            sceneNavigation[
              scene.dataset.finalScene
            ]?.[button.dataset.finalNav];

          if (!destination) {
            return;
          }

          navigationButtons.forEach(
            item => {
              item.disabled = true;
            }
          );

          try {
            await turnPageTo(destination);
          } catch (error) {
            console.error(
              "Не удалось переключить финальную сцену:",
              error
            );

            navigationButtons.forEach(
              item => {
                item.disabled = false;
              }
            );
          }
        }
      );
    }
  );


  /* =========================================
     FAMILY
  ========================================= */

  if (
    scene?.dataset.finalScene ===
    "family"
  ) {

    initFamilyScene(
      scene
    );

  }


  /* =========================================
     ЛЕРА + РИТА
  ========================================= */

  if (
    scene?.dataset.finalScene ===
    "sisters"
  ) {

    initSistersScene(
      scene
    );

  }


  /* =========================================
     РИТА + ШАМИЛЬ
  ========================================= */

  if (
    scene?.dataset.finalScene ===
    "shamil"
  ) {

    initShamilScene(
      scene
    );

  }

}


/* =========================================================
   FAMILY
========================================================= */

function initFamilyScene(scene) {

  const dialogue =
    document.getElementById(
      "familyDialogue"
    );


  const dialogueText =
    document.getElementById(
      "familyDialogueText"
    );


  const found =
    document.getElementById(
      "familyFound"
    );


  const foundTitle =
    document.getElementById(
      "familyFoundTitle"
    );


  const hotspots =
    scene.querySelectorAll(
      ".family-hotspot"
    );


  let foundTimer = null;

  const dialoguePlayer =
    createDialoguePlayer({
      dialogue,
      dialogueText,
      transitionDelay: 100,
      hideDelay: 5200
    });


  /* =======================================================
     РЕПЛИКА
  ======================================================= */

  function showDialogue(text) {
    dialoguePlayer.show(text);
  }


  /* =======================================================
     НАЙДЕН ПЕРСОНАЖ
  ======================================================= */

  function showFound(title) {

    if (
      !found ||
      !foundTitle
    ) {
      return;
    }


    clearTimeout(
      foundTimer
    );


    found.classList.remove(
      "is-visible"
    );


    foundTitle.textContent =
      title;


    requestAnimationFrame(() => {

      found.classList.add(
        "is-visible"
      );

    });


    foundTimer =
      setTimeout(() => {

        found.classList.remove(
          "is-visible"
        );

      }, 3000);

  }


  /* =======================================================
     ОБЫЧНЫЕ ХОТСПОТЫ
  ======================================================= */

  hotspots.forEach(
    hotspot => {

      /*
        У дисков отдельная логика,
        потому что там две реплики.
      */

      if (
        hotspot.id ===
        "familyDiscs"
      ) {
        return;
      }


      hotspot.addEventListener(
        "click",
        () => {

          const reaction =
            getDialogueMessage(
              hotspot.dataset,
              "familyReaction"
            );


          showDialogue(
            reaction
          );


          /* ---------------------------------
             ПЕРСОНАЖ
          --------------------------------- */

          const characterId =
            hotspot.dataset.familyCharacter;


          const characterTitle =
            hotspot.dataset.familyCharacterTitle;


          if (characterId) {

            const wasUnlocked =
              unlockCard(
                "characters",
                characterId
              );


            if (wasUnlocked) {

              setTimeout(() => {

                showFound(
                  characterTitle
                );

              }, 550);

            }

          }


          touchHotspot(
            hotspot
          );

        }
      );

    }
  );


  /* =======================================================
     ДИСКИ — ДВЕ РЕПЛИКИ
  ======================================================= */

  const discs =
    document.getElementById(
      "familyDiscs"
    );


  if (discs) {

    const discLines = [

      "Avatar, Barbie, Winx… Вот она — настоящая домашняя медиатека.",

      "Стриминги приходят и уходят. Диски остаются."

    ];


    let discClicks = 0;


    discs.addEventListener(
      "click",
      () => {

        const index =
          Math.min(
            discClicks,
            discLines.length - 1
          );


        showDialogue(
          discLines[index]
        );


        touchHotspot(
          discs
        );


        discClicks += 1;

      }
    );

  }

}


/* =========================================================
   ЛЕРА + РИТА
========================================================= */
function initSistersScene(scene) {

  const dialogue =
    document.getElementById(
      "sistersDialogue"
    );


  const dialogueText =
    document.getElementById(
      "sistersDialogueText"
    );


  const hotspots =
    scene.querySelectorAll(
      ".sisters-hotspot"
    );


  /*
    Для уведомления используем тот же
    визуальный стиль, что уже есть
    в сцене Риты + Шамиля.

    Создаём его прямо из JS,
    поэтому HTML и CSS дополнительно
    менять не нужно.
  */

  const art =
    scene.querySelector(
      ".final-mini-scene__art"
    );


  const found =
    document.createElement(
      "div"
    );


  found.className =
    "shamil-found";


  found.setAttribute(
    "aria-live",
    "polite"
  );


  found.innerHTML = `
    <div class="shamil-found__small">
      Найдено
    </div>

    <div class="shamil-found__title"></div>
  `;


  art?.appendChild(
    found
  );


  const foundTitle =
    found.querySelector(
      ".shamil-found__title"
    );


  let foundTimer = null;

  const dialoguePlayer =
    createDialoguePlayer({
      dialogue,
      dialogueText,
      transitionDelay: 100,
      hideDelay: 5600
    });


  /* =======================================================
     ПОКАЗАТЬ РЕПЛИКУ
  ======================================================= */

  function showDialogue(text) {
    dialoguePlayer.show(text);
  }


  /* =======================================================
     ПОКАЗАТЬ НАХОДКУ
  ======================================================= */

  function showFound(title) {

    if (
      !found ||
      !foundTitle ||
      !title
    ) {
      return;
    }


    clearTimeout(
      foundTimer
    );


    found.classList.remove(
      "is-visible"
    );


    foundTitle.textContent =
      title;


    requestAnimationFrame(() => {

      found.classList.add(
        "is-visible"
      );

    });


    foundTimer =
      setTimeout(() => {

        found.classList.remove(
          "is-visible"
        );

      }, 3000);

  }


  /* =======================================================
     КЛИКИ СЦЕНЫ
  ======================================================= */

  hotspots.forEach(
    hotspot => {

      hotspot.addEventListener(
        "click",
        () => {

          /*
            Сначала оставляем обычную
            реплику сцены.
          */

          const reaction =
            getDialogueMessage(
              hotspot.dataset,
              "sistersReaction"
            );


          showDialogue(
            reaction
          );


          /*
            Если конкретный предмет
            связан с воспоминанием —
            открываем его.

            У Леры и Риты один ID:
            sister-evening.

            Поэтому кто будет нажат первым,
            тот и откроет карточку.
            Второй человек потом просто
            покажет свою обычную реплику.
          */

          const memoryId =
            hotspot.dataset.sistersMemory;


          const memoryTitle =
            hotspot.dataset.sistersMemoryTitle;


          if (memoryId) {

            const wasUnlocked =
              unlockCard(
                "memories",
                memoryId
              );


            if (wasUnlocked) {

              setTimeout(() => {

                showFound(
                  memoryTitle ||
                  "Воспоминание"
                );

              }, 550);

            }

          }

          const characterId =
            hotspot.dataset.sistersCharacter;


          const characterTitle =
            hotspot.dataset.sistersCharacterTitle;


          if (characterId) {

            const wasUnlocked =
              unlockCard(
                "characters",
                characterId
              );


            if (wasUnlocked) {

              setTimeout(() => {

                showFound(
                  characterTitle ||
                  "Персонаж"
                );

              }, 550);

            }

          }


          touchHotspot(
            hotspot
          );

        }
      );

    }
  );

}


/* =========================================================
   РИТА + ШАМИЛЬ
========================================================= */

function initShamilScene(scene) {

  const dialogue =
    document.getElementById(
      "shamilDialogue"
    );


  const dialogueText =
    document.getElementById(
      "shamilDialogueText"
    );


  const found =
    document.getElementById(
      "shamilFound"
    );


  const foundTitle =
    document.getElementById(
      "shamilFoundTitle"
    );


  const hotspots =
    scene.querySelectorAll(
      ".shamil-hotspot"
    );


  let foundTimer = null;

  const dialoguePlayer =
    createDialoguePlayer({
      dialogue,
      dialogueText,
      transitionDelay: 100,
      hideDelay: 5600
    });


  /* =======================================================
     ПОКАЗАТЬ РЕПЛИКУ
  ======================================================= */

  function showDialogue(text) {
    dialoguePlayer.show(text);
  }


  /* =======================================================
     НАЙДЕНО
  ======================================================= */

  function showFound(title) {

    if (
      !found ||
      !foundTitle ||
      !title
    ) {
      return;
    }


    clearTimeout(
      foundTimer
    );


    found.classList.remove(
      "is-visible"
    );


    foundTitle.textContent =
      title;


    requestAnimationFrame(() => {

      found.classList.add(
        "is-visible"
      );

    });


    foundTimer =
      setTimeout(() => {

        found.classList.remove(
          "is-visible"
        );

      }, 3000);

  }


  /* =======================================================
     КЛИКИ
  ======================================================= */

  hotspots.forEach(
    hotspot => {

      hotspot.addEventListener(
        "click",
        () => {

          /* ---------------------------------
             РЕПЛИКА
          --------------------------------- */

          showDialogue(
            getDialogueMessage(
              hotspot.dataset,
              "shamilReaction"
            )
          );


          /* ---------------------------------
             ПЕРСОНАЖ
          --------------------------------- */

          const characterId =
            hotspot.dataset.shamilCharacter;


          const characterTitle =
            hotspot.dataset.shamilCharacterTitle;


          if (characterId) {

            const wasUnlocked =
              unlockCard(
                "characters",
                characterId
              );


            if (wasUnlocked) {

              showFound(
                characterTitle ||
                "Персонаж"
              );

            }

          }


          /* ---------------------------------
             ВОСПОМИНАНИЕ
          --------------------------------- */

          const memoryId =
            hotspot.dataset.shamilMemory;


          const memoryTitle =
            hotspot.dataset.shamilMemoryTitle;


          if (memoryId) {

            const wasUnlocked =
              unlockCard(
                "memories",
                memoryId
              );


            if (wasUnlocked) {

              showFound(
                memoryTitle ||
                "Воспоминание"
              );

            }

          }


          touchHotspot(
            hotspot
          );

        }
      );

    }
  );

}


/* =========================================================
   МАЛЕНЬКАЯ РЕАКЦИЯ ХОТСПОТА
========================================================= */

function touchHotspot(hotspot) {

  hotspot.classList.remove(
    "was-touched"
  );


  void hotspot.offsetWidth;


  hotspot.classList.add(
    "was-touched"
  );

}