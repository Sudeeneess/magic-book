import { turnPageTo } from "./main.js";
import { unlockCard } from "./collection.js";
import {
  createDialoguePlayer,
  getDialogueMessage
} from "./dialogue.js";


/* =========================================================
   НОВОСИБИРСК
========================================================= */

export function initNovosibirskScene() {

  initLocation({
    sceneId: "novosibirskScene",
    messageId: "novosibirskUnlocked",
    exitId: "novosibirskExit",
    flag: "novosibirskUnlocked"
  });

  initNovosibirskInteractions();

}


/* =========================================================
   НОВОСИБИРСК — ОБЩЕЖИТИЕ
========================================================= */

export function initNovosibirskDormScene() {

  const firstVisit =
    localStorage.getItem("novosibirskDormVisited") !== "true";

  localStorage.setItem(
    "novosibirskDormVisited",
    "true"
  );

  if (firstVisit) {

    const message =
      document.getElementById("novosibirskDormUnlocked");

    setTimeout(() => {
      message?.classList.add("is-visible");
    }, 650);

    setTimeout(() => {
      message?.classList.remove("is-visible");
    }, 3500);

  }

  initNovosibirskDormInteractions();

}


/* =========================================================
   НОВЫЙ УРЕНГОЙ
========================================================= */

export function initNovyUrengoyScene() {

  initLocation({
    sceneId: "novyUrengoyScene",
    messageId: "novyUrengoyUnlocked",
    exitId: "novyUrengoyExit",
    flag: "novyUrengoyUnlocked"
  });

  initNovyUrengoyInteractions();

}


/* =========================================================
   ТЮМЕНЬ
========================================================= */

export function initTyumenScene() {

  initLocation({
    sceneId: "tyumenScene",
    messageId: "tyumenUnlocked",
    exitId: "tyumenExit",
    flag: "tyumenUnlocked"
  });

  initTyumenInteractions();

}

/* =========================================================
   КРАСНОЯРСК
========================================================= */

export function initKrasnoyarskScene() {

  initLocation({
    sceneId: "krasnoyarskScene",
    messageId: "krasnoyarskUnlocked",
    exitId: "krasnoyarskExit",
    flag: "krasnoyarskUnlocked"
  });

  initKrasnoyarskInteractions();

}


/* =========================================================
   ОБЩАЯ ЛОГИКА ЛОКАЦИЙ
========================================================= */

function initLocation({
  sceneId,
  messageId,
  exitId,
  flag
}) {

  const scene =
    document.getElementById(sceneId);

  const message =
    document.getElementById(messageId);

  const exit =
    document.getElementById(exitId);


  if (!scene) return;


  const alreadyVisited =
    localStorage.getItem(flag) === "true";


  if (!alreadyVisited) {

    localStorage.setItem(
      flag,
      "true"
    );


    setTimeout(() => {

      message?.classList.add(
        "is-visible"
      );

    }, 650);


    setTimeout(() => {

      message?.classList.remove(
        "is-visible"
      );

    }, 3500);

  }


  exit?.addEventListener(
    "click",
    async () => {

      if (exit.disabled) return;


      exit.disabled = true;


      await turnPageTo(
        "map"
      );

    }
  );

}


/* =========================================================
   ОБЩИЕ ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ИНТЕРАКТИВА
========================================================= */

function createInteractionController({
  scene,
  dialogue,
  dialogueText,
  collectionFound,
  collectionFoundTitle
}) {

  let collectionTimer = null;

  const dialoguePlayer =
    createDialoguePlayer({
      dialogue,
      dialogueText,
      transitionDelay: 120,
      hideDelay: 5600
    });


  function showDialogue(text) {
    dialoguePlayer.show(text);
  }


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


  function tryUnlock(
    type,
    id,
    title,
    delay = 550
  ) {

    if (
      !type ||
      !id
    ) {
      return false;
    }


    const wasUnlocked =
      unlockCard(
        type,
        id
      );


    if (wasUnlocked) {

      setTimeout(() => {

        showCollectionFound(
          title ||
          "Новая запись"
        );

      }, delay);

    }


    return wasUnlocked;

  }


  function touchHotspot(hotspot) {

    hotspot.classList.remove(
      "was-touched"
    );


    void hotspot.offsetWidth;


    hotspot.classList.add(
      "was-touched"
    );

  }


  function bindHotspots(selector) {

    const hotspots =
      scene.querySelectorAll(
        selector
      );


    hotspots.forEach(hotspot => {

      /*
        Эти объекты имеют отдельную
        последовательную логику.
      */

      if (
        hotspot.id === "novyLaptop" ||
        hotspot.id === "dormStudy" ||
        hotspot.id === "dormBed"
      ) {
        return;
      }


      hotspot.addEventListener(
        "click",
        () => {

          const reaction =
            getDialogueMessage(
              hotspot.dataset,
              "reaction"
            );


          if (reaction) {

            showDialogue(
              reaction
            );

          }


          const firstUnlocked =
            tryUnlock(
              hotspot.dataset.collectionType,
              hotspot.dataset.collectionId,
              hotspot.dataset.collectionTitle,
              550
            );


          const secondType =
            hotspot.dataset.secondCollectionType;

          const secondId =
            hotspot.dataset.secondCollectionId;

          const secondTitle =
            hotspot.dataset.secondCollectionTitle;


          if (
            secondType &&
            secondId
          ) {

            tryUnlock(
              secondType,
              secondId,
              secondTitle,
              firstUnlocked
                ? 3700
                : 550
            );

          }


          touchHotspot(
            hotspot
          );

        }
      );

    });

  }


  return {
    showDialogue,
    touchHotspot,
    bindHotspots
  };

}


/* =========================================================
   НОВОСИБИРСК — ИНТЕРАКТИВ
========================================================= */

function initNovosibirskInteractions() {

  const scene =
    document.getElementById(
      "novosibirskScene"
    );


  if (!scene) return;


  const controller =
    createInteractionController({

      scene,

      dialogue:
        document.getElementById(
          "novosibirskDialogue"
        ),

      dialogueText:
        document.getElementById(
          "novosibirskDialogueText"
        ),

      collectionFound:
        document.getElementById(
          "novosibirskCollectionFound"
        ),

      collectionFoundTitle:
        document.getElementById(
          "novosibirskCollectionFoundTitle"
        )

    });


  controller.bindHotspots(
    ".novosibirsk-hotspot"
  );


  /* =======================================================
     ПЕРЕХОД В ОБЩЕЖИТИЕ
  ======================================================= */

  const dormLink =
    document.getElementById(
      "novosibirskDormLink"
    );


  dormLink?.addEventListener(
    "click",
    async () => {

      if (dormLink.disabled) return;


      dormLink.disabled = true;


      await turnPageTo(
        "novosibirsk-dorm"
      );

    }
  );


  /* =======================================================
     В ОСНОВНОМ СЮЖЕТЕ ОБЩЕЖИТИЕ ОБЯЗАТЕЛЬНО
  ======================================================= */

  const exit =
    document.getElementById(
      "novosibirskExit"
    );


  const freeRoam =
    localStorage.getItem(
      "freeRoamUnlocked"
    ) === "true";


  exit?.addEventListener(
    "click",
    (event) => {

      const dormVisited =
        localStorage.getItem(
          "novosibirskDormVisited"
        ) === "true";


      if (
        !freeRoam &&
        !dormVisited
      ) {

        event.preventDefault();

        event.stopImmediatePropagation();


        controller.showDialogue(
          "Подожди. У этой главы есть ещё одна страница — загляни в общежитие."
        );

      }

    },
    true
  );

}


/* =========================================================
   НОВОСИБИРСК — ОБЩЕЖИТИЕ / ИНТЕРАКТИВ
========================================================= */

function initNovosibirskDormInteractions() {

  const scene =
    document.getElementById(
      "novosibirskDormScene"
    );


  if (!scene) return;


  const controller =
    createInteractionController({

      scene,

      dialogue:
        document.getElementById(
          "novosibirskDormDialogue"
        ),

      dialogueText:
        document.getElementById(
          "novosibirskDormDialogueText"
        ),

      collectionFound:
        document.getElementById(
          "novosibirskDormCollectionFound"
        ),

      collectionFoundTitle:
        document.getElementById(
          "novosibirskDormCollectionFoundTitle"
        )

    });


  /*
    Обычные хотспоты комнаты.

    Саша теперь открывается именно
    по клику на саму Сашу через
    data-collection-type="characters"
    data-collection-id="sasha"
    в HTML комнаты.
  */

  controller.bindHotspots(
    ".dorm-hotspot"
  );


  /* =======================================================
     КОНСПЕКТЫ — ДВЕ ПОСЛЕДОВАТЕЛЬНЫЕ РЕПЛИКИ
  ======================================================= */

  const study =
    document.getElementById(
      "dormStudy"
    );


  const studyLines = [

    "Рита постоянно заставляла Сашу учиться. И ещё будила её.",

    "Кто-то же должен был следить, чтобы Саша вообще получила образование."

  ];


  let studyClicks = 0;


  study?.addEventListener(
    "click",
    () => {

      controller.showDialogue(
        studyLines[
          Math.min(
            studyClicks,
            studyLines.length - 1
          )
        ]
      );


      controller.touchHotspot(
        study
      );


      studyClicks += 1;

    }
  );


  /* =======================================================
     КРОВАТЬ РИТЫ — ДВЕ ПОСЛЕДОВАТЕЛЬНЫЕ РЕПЛИКИ
  ======================================================= */

  const bed =
    document.getElementById(
      "dormBed"
    );


  const bedLines = [

    "Она не спит.",

    "Она просто лежит с закрытыми глазами и сопит."

  ];


  let bedClicks = 0;


  bed?.addEventListener(
    "click",
    () => {

      controller.showDialogue(
        bedLines[
          Math.min(
            bedClicks,
            bedLines.length - 1
          )
        ]
      );


      controller.touchHotspot(
        bed
      );


      bedClicks += 1;

    }
  );


  /* =======================================================
     ВОЗВРАТ К НГТУ
  ======================================================= */

  const back =
    document.getElementById(
      "novosibirskDormBack"
    );


  back?.addEventListener(
    "click",
    async () => {

      if (back.disabled) return;


      back.disabled = true;


      await turnPageTo(
        "novosibirsk"
      );

    }
  );

}


/* =========================================================
   НОВЫЙ УРЕНГОЙ — ИНТЕРАКТИВ
========================================================= */


  function initNovyUrengoyInteractions() {

  const scene =
    document.getElementById(
      "novyUrengoyScene"
    );


  if (!scene) return;


  const collectionFound =
    document.getElementById(
      "novyUrengoyCollectionFound"
    );


  const collectionFoundTitle =
    document.getElementById(
      "novyUrengoyCollectionFoundTitle"
    );


  const controller =
    createInteractionController({

      scene,

      dialogue:
        document.getElementById(
          "novyUrengoyDialogue"
        ),

      dialogueText:
        document.getElementById(
          "novyUrengoyDialogueText"
        ),

      collectionFound,

      collectionFoundTitle

    });


  controller.bindHotspots(
    ".novy-hotspot"
  );


  /* =======================================================
     ПОЕЗД ЗА ГРИБАМИ

     Рабочее пространство уже открывает:
     1. Ксюшу
     2. Новое место

     Третьей наградой становится
     совместная поездка за грибами.
  ======================================================= */

  const workplace =
    scene.querySelector(
      ".novy-hotspot-workplace"
    );


  if (workplace) {

    workplace.addEventListener(
      "click",
      () => {

        const mushroomUnlocked =
          unlockCard(
            "memories",
            "mushroom-train"
          );


        /*
          Первые две находки уже показывает
          общий контроллер:

          Ксюша примерно через 0.5 сек.
          Новое место примерно через 3.7 сек.

          Поэтому грибы показываем третьими.
        */

        if (mushroomUnlocked) {

          setTimeout(() => {

            if (
              !collectionFound ||
              !collectionFoundTitle
            ) {
              return;
            }


            collectionFound.classList.remove(
              "is-visible"
            );


            collectionFoundTitle.textContent =
              "Поезд за грибами";


            requestAnimationFrame(() => {

              collectionFound.classList.add(
                "is-visible"
              );

            });


            setTimeout(() => {

              collectionFound.classList.remove(
                "is-visible"
              );

            }, 3200);

          }, 6900);

        }

      }
    );

  }


  /* =======================================================
     НОУТБУК — НЕСКОЛЬКО РЕАКЦИЙ
  ======================================================= */

  const laptop =
    document.getElementById(
      "novyLaptop"
    );


  if (!laptop) return;


  const laptopLines = [

    "Интересно, сколько раз за день ты говоришь: «Я сейчас быстренько доделаю»?",

    "Нет. Она всё ещё доделывает.",

    "Не мешаем специалисту."

  ];


  let laptopClicks = 0;


  laptop.addEventListener(
    "click",
    () => {

      const lineIndex =
        Math.min(
          laptopClicks,
          laptopLines.length - 1
        );


      controller.showDialogue(
        laptopLines[lineIndex]
      );


      controller.touchHotspot(
        laptop
      );


      laptopClicks += 1;

    }
  );

}




/* =========================================================
   ТЮМЕНЬ — ИНТЕРАКТИВ
========================================================= */

function initTyumenInteractions() {

  const scene =
    document.getElementById(
      "tyumenScene"
    );


  if (!scene) return;


  const controller =
    createInteractionController({

      scene,

      dialogue:
        document.getElementById(
          "tyumenDialogue"
        ),

      dialogueText:
        document.getElementById(
          "tyumenDialogueText"
        ),

      collectionFound:
        document.getElementById(
          "tyumenCollectionFound"
        ),

      collectionFoundTitle:
        document.getElementById(
          "tyumenCollectionFoundTitle"
        )

    });


  controller.bindHotspots(
    ".tyumen-hotspot"
  );

}

/* =========================================================
   КРАСНОЯРСК — ИНТЕРАКТИВ
========================================================= */

function initKrasnoyarskInteractions() {

  const scene =
    document.getElementById(
      "krasnoyarskScene"
    );


  if (!scene) return;


  const controller =
    createInteractionController({

      scene,

      dialogue:
        document.getElementById(
          "krasnoyarskDialogue"
        ),

      dialogueText:
        document.getElementById(
          "krasnoyarskDialogueText"
        ),

      collectionFound:
        document.getElementById(
          "krasnoyarskCollectionFound"
        ),

      collectionFoundTitle:
        document.getElementById(
          "krasnoyarskCollectionFoundTitle"
        )

    });


  controller.bindHotspots(
    ".krasnoyarsk-hotspot"
  );

}