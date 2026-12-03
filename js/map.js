import { turnPageTo } from "./main.js";


export function initMapScene() {

  const scene =
    document.getElementById("mapScene");

  const openingText =
    document.getElementById("mapOpeningText");

  const polovinnoye =
    document.getElementById("polovinnoyeLocation");

  const novosibirsk =
    document.getElementById("novosibirskLocation");

  const novyUrengoy =
    document.getElementById("novyUrengoyLocation");

  const tyumen =
    document.getElementById("tyumenLocation");

  const krasnoyarsk =
    document.getElementById("krasnoyarskLocation");

  const mapFinale =
    document.getElementById("mapFinale");

  const mapFinaleExit =
    document.getElementById("mapFinaleExit");

  const freeRoamBack =
    document.getElementById(
      "mapFreeRoamBack"
    );


  const freeRoam =
    localStorage.getItem(
      "freeRoamUnlocked"
    ) === "true";


  if (!scene) return;


  /* =======================================================
     ПОСТГЕЙМ
  ======================================================= */

  if (freeRoam) {

    freeRoamBack?.classList.add(
      "is-visible"
    );


    freeRoamBack?.addEventListener(
      "click",
      async () => {

        if (freeRoamBack.disabled) {
          return;
        }


        freeRoamBack.disabled = true;


        await turnPageTo(
          "book-hub"
        );

      }
    );

  }


  /* =======================================================
     ЧИТАЕМ ПРОГРЕСС
  ======================================================= */

  const polovinnoyeUnlocked =
    localStorage.getItem(
      "polovinnoyeUnlocked"
    ) === "true";


  const novosibirskUnlocked =
    localStorage.getItem(
      "novosibirskUnlocked"
    ) === "true";


  const novyUrengoyUnlocked =
    localStorage.getItem(
      "novyUrengoyUnlocked"
    ) === "true";


  const mapFinaleSeen =
    localStorage.getItem(
      "mapFinaleSeen"
    ) === "true";


  /* =======================================================
     ПРОБУЖДЕНИЕ КАРТЫ
  ======================================================= */

  setTimeout(() => {

    scene.classList.add(
      "is-awake"
    );

  }, 250);


  /*
    Самое первое появление карты.
  */

  if (!polovinnoyeUnlocked) {

    setTimeout(() => {

      openingText?.classList.add(
        "is-visible"
      );

    }, 650);


    setTimeout(() => {

      openingText?.classList.add(
        "is-gone"
      );

    }, 2800);


    setTimeout(() => {

      updateLocations();

    }, 3500);

  } else {

    /*
      Обычный возврат на карту.
    */

    setTimeout(() => {

      updateLocations();

    }, 650);


    /*
      После прохождения Нового Уренгоя
      показываем финальное обращение карты.

      В free roam оно больше не появляется.
    */

    if (
      !freeRoam &&
      novyUrengoyUnlocked &&
      !mapFinaleSeen
    ) {

      setTimeout(() => {

        showMapFinale();

      }, 1700);

    }

  }


  /* =======================================================
     СОСТОЯНИЕ ЛОКАЦИЙ
  ======================================================= */

  function updateLocations() {

    /*
      В FREE ROAM все уже пройденные
      сюжетные города снова доступны.

      Это важно:
      is-visited отвечает за внешний вид,
      is-available — за возможность кликнуть.
    */

    if (freeRoam) {

      polovinnoye?.classList.add(
        "is-visited",
        "is-available"
      );


      novosibirsk?.classList.add(
        "is-visited",
        "is-available"
      );


      novyUrengoy?.classList.add(
        "is-visited",
        "is-available"
      );


      /*
        Дополнительные страницы,
        которые появляются только
        после финала.
      */

      tyumen?.classList.add(
        "is-available"
      );


      krasnoyarsk?.classList.add(
        "is-available"
      );


      return;
    }


    /* =====================================================
       ОСНОВНАЯ ИСТОРИЯ
    ===================================================== */


    /* ПОЛОВИННОЕ */

    if (polovinnoyeUnlocked) {

      polovinnoye?.classList.add(
        "is-visited"
      );

    } else {

      polovinnoye?.classList.add(
        "is-available"
      );

    }


    /* НОВОСИБИРСК */

    if (polovinnoyeUnlocked) {

      if (novosibirskUnlocked) {

        novosibirsk?.classList.add(
          "is-visited"
        );

      } else {

        novosibirsk?.classList.add(
          "is-available"
        );

      }

    }


    /* НОВЫЙ УРЕНГОЙ */

    if (novosibirskUnlocked) {

      if (novyUrengoyUnlocked) {

        novyUrengoy?.classList.add(
          "is-visited"
        );

      } else {

        novyUrengoy?.classList.add(
          "is-available"
        );

      }

    }

  }


  /* =======================================================
     ФИНАЛЬНОЕ ОБРАЩЕНИЕ КАРТЫ
  ======================================================= */

  function showMapFinale() {

    if (!mapFinale) return;


    localStorage.setItem(
      "mapFinaleSeen",
      "true"
    );


    mapFinale.setAttribute(
      "aria-hidden",
      "false"
    );


    mapFinale.classList.add(
      "is-visible"
    );

  }


  /* =======================================================
     КНОПКА "ОГЛЯНУТЬСЯ"
  ======================================================= */

  mapFinaleExit?.addEventListener(
    "click",
    async () => {

      if (
        mapFinaleExit.classList.contains(
          "is-entering"
        )
      ) {
        return;
      }


      mapFinaleExit.classList.add(
        "is-entering"
      );


      mapFinaleExit.disabled = true;


      await turnPageTo(
        "congratulations"
      );

    }
  );


  /* =======================================================
     ПЕРЕХОДЫ ПО КАРТЕ
  ======================================================= */


  /*
    Половинное всегда имеет обработчик.

    До первого прохождения оно доступно
    по сюжету, а после финала —
    для свободного возвращения.
  */

  connectLocation(
    polovinnoye,
    "polovinnoye"
  );


  /*
    Новосибирск подключается после
    Половинного либо всегда в free roam.
  */

  if (
    polovinnoyeUnlocked ||
    freeRoam
  ) {

    connectLocation(
      novosibirsk,
      "novosibirsk"
    );

  }


  /*
    Новый Уренгой подключается после
    Новосибирска либо всегда в free roam.
  */

  if (
    novosibirskUnlocked ||
    freeRoam
  ) {

    connectLocation(
      novyUrengoy,
      "novy-urengoy"
    );

  }


  /* =====================================================
     ПОСТГЕЙМ-ЛОКАЦИИ
  ===================================================== */

  if (freeRoam) {

    connectLocation(
      tyumen,
      "tyumen"
    );


    connectLocation(
      krasnoyarsk,
      "krasnoyarsk"
    );

  }

}


/* =========================================================
   УНИВЕРСАЛЬНЫЙ КЛИК ПО ЛОКАЦИИ
========================================================= */

function connectLocation(
  element,
  sceneName
) {

  if (!element) return;


  element.addEventListener(
    "click",
    async () => {

      /*
        Защита:
        если точка сейчас недоступна,
        перехода не будет.
      */

      if (
        !element.classList.contains(
          "is-available"
        )
      ) {
        return;
      }


      if (
        element.classList.contains(
          "is-entering"
        )
      ) {
        return;
      }


      element.classList.add(
        "is-entering"
      );


      element.disabled = true;


      await wait(650);


      await turnPageTo(
        sceneName
      );

    }
  );

}


/* =========================================================
   WAIT
========================================================= */

function wait(ms) {

  return new Promise(
    (resolve) =>
      setTimeout(resolve, ms)
  );

}