import {
  turnPageTo
} from "./main.js";

import {
  unlockCard,
  hasCard
} from "./collection.js";
import {
  createDialoguePlayer,
  getDialogueMessage
} from "./dialogue.js";


export function initPolovinnoyeScene() {

  const scene =
    document.getElementById(
      "polovinnoyeScene"
    );

  if (!scene) return;


  const unlockedMessage =
    document.getElementById(
      "memoryUnlocked"
    );

  const exitButton =
    document.getElementById(
      "polovinnoyeExit"
    );

  const dialogue =
    document.getElementById(
      "polovinnoyeDialogue"
    );

  const dialogueText =
    document.getElementById(
      "polovinnoyeDialogueText"
    );

  const collectionFound =
    document.getElementById(
      "collectionFound"
    );

  const collectionFoundTitle =
    document.getElementById(
      "collectionFoundTitle"
    );

  const hotspots =
    scene.querySelectorAll(
      ".polovinnoye-hotspot"
    );


  let collectionTimer = null;

  let bonusUnlockInProgress = false;

  const dialoguePlayer =
    createDialoguePlayer({
      dialogue,
      dialogueText,
      transitionDelay: 120,
      hideDelay: 5200
    });


  /* =========================================
     ПЕРВЫЙ ВХОД
  ========================================== */

  const alreadyVisited =
    localStorage.getItem(
      "polovinnoyeUnlocked"
    ) === "true";


  if (!alreadyVisited) {

    localStorage.setItem(
      "polovinnoyeUnlocked",
      "true"
    );


    setTimeout(() => {

      unlockedMessage?.classList.add(
        "is-visible"
      );

    }, 650);


    setTimeout(() => {

      unlockedMessage?.classList.remove(
        "is-visible"
      );

    }, 3500);

  }


  /* =========================================
     ПОКАЗАТЬ РЕПЛИКУ
  ========================================== */

  function showDialogue(text) {
    dialoguePlayer.show(text);
  }


  /* =========================================
     УВЕДОМЛЕНИЕ О НАХОДКЕ
  ========================================== */

  function showCollectionFound(title) {

    if (
      !collectionFound ||
      !collectionFoundTitle
    ) {
      return;
    }


    clearTimeout(
      collectionTimer
    );


    collectionFound.classList.remove(
      "is-visible"
    );


    collectionFoundTitle.textContent =
      title;


    requestAnimationFrame(() => {

      collectionFound.classList.add(
        "is-visible"
      );

    });


    collectionTimer =
      setTimeout(() => {

        collectionFound.classList.remove(
          "is-visible"
        );

      }, 3200);

  }


  /* =========================================
     БОНУСЫ ПОЛОВИННОГО

     Когда найдены:
     - носки
     - карты

     книга автоматически отдаёт:
     - квадратную пиццу
     - стога сена
  ========================================== */

  function checkPolovinnoyeBonuses() {

    if (bonusUnlockInProgress) {
      return;
    }


    const socksFound =
      hasCard(
        "memories",
        "grandma-socks"
      );


    const cardsFound =
      hasCard(
        "memories",
        "playing-cards"
      );


    if (
      !socksFound ||
      !cardsFound
    ) {
      return;
    }


    const pizzaAlreadyFound =
      hasCard(
        "memories",
        "square-pizza"
      );


    const haystacksAlreadyFound =
      hasCard(
        "memories",
        "haystacks"
      );


    if (
      pizzaAlreadyFound &&
      haystacksAlreadyFound
    ) {
      return;
    }


    bonusUnlockInProgress = true;


    /*
      Сначала даём пиццу.
    */

    setTimeout(() => {

      const pizzaUnlocked =
        unlockCard(
          "memories",
          "square-pizza"
        );


      if (pizzaUnlocked) {

        showCollectionFound(
          "Квадратная пицца"
        );

      }

    }, 3900);


    /*
      Затем — стога.

      Если пицца уже была найдена раньше,
      не заставляем ждать лишнее время.
    */

    const haystackDelay =
      pizzaAlreadyFound
        ? 3900
        : 7400;


    setTimeout(() => {

      const haystacksUnlocked =
        unlockCard(
          "memories",
          "haystacks"
        );


      if (haystacksUnlocked) {

        showCollectionFound(
          "Стога сена"
        );

      }


      bonusUnlockInProgress = false;

    }, haystackDelay);

  }


  /* =========================================
     КЛИК ПО ПРЕДМЕТАМ
  ========================================== */

  hotspots.forEach(hotspot => {

    hotspot.addEventListener(
      "click",
      () => {

        const reaction =
          getDialogueMessage(
            hotspot.dataset,
            "reaction"
          );

        const collectionType =
          hotspot.dataset.collectionType;

        const collectionId =
          hotspot.dataset.collectionId;

        const collectionTitle =
          hotspot.dataset.collectionTitle;


        /*
          Сначала реакция Леры.
        */

        if (reaction) {

          showDialogue(
            reaction
          );

        }


        /*
          Открываем основную карточку
          объекта.
        */

        if (
          collectionType &&
          collectionId
        ) {

          const wasUnlocked =
            unlockCard(
              collectionType,
              collectionId
            );


          if (wasUnlocked) {

            setTimeout(() => {

              showCollectionFound(
                collectionTitle ||
                "Новая запись"
              );

            }, 550);

          }

        }


        /*
          После любого клика проверяем:
          найдены ли уже и носки, и карты.
        */

        checkPolovinnoyeBonuses();


        /*
          Визуальный отклик.
        */

        hotspot.classList.remove(
          "was-touched"
        );

        void hotspot.offsetWidth;

        hotspot.classList.add(
          "was-touched"
        );

      }
    );

  });


  /*
    Дополнительная страховка.

    Например:
    Рита нашла носки и карты,
    закрыла страницу раньше появления
    бонусных карточек, а потом вернулась.

    Книга всё равно отдаст недостающие
    воспоминания.
  */

  setTimeout(() => {

    checkPolovinnoyeBonuses();

  }, 900);


  /* =========================================
     ВЫХОД НА КАРТУ
  ========================================== */

  exitButton?.addEventListener(
    "click",
    async () => {

      if (
        exitButton.disabled
      ) {
        return;
      }


      exitButton.disabled =
        true;


      await turnPageTo(
        "map"
      );

    }
  );

}