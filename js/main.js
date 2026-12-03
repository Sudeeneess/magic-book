const game = document.getElementById("game");
const darkness = document.getElementById("sceneDarkness");

let currentScene = null;


/* =========================================
   ЗАГРУЗКА HTML СЦЕНЫ
========================================= */

async function getSceneHTML(sceneName) {

  const response =
    await fetch(
      `./scenes/${sceneName}.html`
    );


  if (!response.ok) {

    throw new Error(
      `Не удалось загрузить сцену: ${sceneName}`
    );

  }


  return await response.text();

}


/* =========================================
   ЗАГРУЗИТЬ СЦЕНУ
========================================= */

export async function loadScene(sceneName) {

  const html =
    await getSceneHTML(
      sceneName
    );


  game.innerHTML =
    html;


  currentScene =
    game.querySelector(
      ".scene"
    );


  await initializeScene(
    sceneName
  );

}


/* =========================================
   ПЕРЕЛИСТНУТЬ СТРАНИЦУ
========================================= */

export async function turnPageTo(sceneName) {

  if (!currentScene) {

    await loadScene(
      sceneName
    );

    return;

  }


  const nextHTML =
    await getSceneHTML(
      sceneName
    );


  const wrapper =
    document.createElement(
      "div"
    );


  wrapper.innerHTML =
    nextHTML.trim();


  const nextScene =
    wrapper.firstElementChild;


  if (!nextScene) {

    throw new Error(
      `Сцена ${sceneName} пустая`
    );

  }


  /*
    Новая сцена лежит под старой.
  */

  nextScene.style.zIndex =
    "1";


  game.insertBefore(
    nextScene,
    currentScene
  );


  /*
    Старая сцена сверху.
  */

  currentScene.style.zIndex =
    "10";


  /*
    Запускаем перелистывание.
  */

  currentScene.classList.add(
    "is-page-turning"
  );


  /*
    Затемнение в середине перехода.
  */

  setTimeout(() => {

    darkness?.classList.add(
      "is-visible"
    );

  }, 600);


  setTimeout(() => {

    darkness?.classList.remove(
      "is-visible"
    );

  }, 1000);


  /*
    Ждём окончания перелистывания.
  */

  await wait(
    1450
  );


  currentScene.remove();


  nextScene.style.zIndex =
    "";


  currentScene =
    nextScene;


  await initializeScene(
    sceneName
  );

}


/* =========================================
   JS ДЛЯ КАЖДОЙ СЦЕНЫ
========================================= */

async function initializeScene(sceneName) {


  /* =======================================
     ДВЕРЬ
  ======================================= */

  if (sceneName === "door") {

    const module =
      await import(
        "./door.js"
      );


    module.initDoorScene();


    return;

  }


  /* =======================================
     ГОСТИНАЯ
  ======================================= */

  if (sceneName === "room") {

    const module =
      await import(
        "./room.js"
      );


    if (
      module.initRoomScene
    ) {

      module.initRoomScene();

    }


    return;

  }


  /* =======================================
     ОТКРЫТАЯ КНИГА
  ======================================= */

  if (sceneName === "book") {

    const module =
      await import(
        "./book.js"
      );


    if (
      module.initBookScene
    ) {

      module.initBookScene();

    }


    return;

  }


  /* =======================================
     КАРТА
  ======================================= */

  if (sceneName === "map") {

    const module =
      await import(
        "./map.js"
      );


    if (
      module.initMapScene
    ) {

      module.initMapScene();

    }


    return;

  }


  /* =======================================
     ПОЛОВИННОЕ
  ======================================= */

  if (
    sceneName === "polovinnoye"
  ) {

    const module =
      await import(
        "./polovinnoye.js"
      );


    if (
      module.initPolovinnoyeScene
    ) {

      module.initPolovinnoyeScene();

    }


    return;

  }


  /* =======================================
     НОВОСИБИРСК / НГТУ
  ======================================= */

  if (
    sceneName === "novosibirsk"
  ) {

    const module =
      await import(
        "./locations.js"
      );


    if (
      module.initNovosibirskScene
    ) {

      module.initNovosibirskScene();

    }


    return;

  }


  /* =======================================
     НОВОСИБИРСК / ОБЩЕЖИТИЕ
  ======================================= */

  if (
    sceneName === "novosibirsk-dorm"
  ) {

    const module =
      await import(
        "./locations.js"
      );


    if (
      module.initNovosibirskDormScene
    ) {

      module.initNovosibirskDormScene();

    }


    return;

  }


  /* =======================================
     НОВЫЙ УРЕНГОЙ
  ======================================= */

  if (
    sceneName === "novy-urengoy"
  ) {

    const module =
      await import(
        "./locations.js"
      );


    if (
      module.initNovyUrengoyScene
    ) {

      module.initNovyUrengoyScene();

    }


    return;

  }


  /* =======================================
     ТЮМЕНЬ
  ======================================= */

  if (
    sceneName === "tyumen"
  ) {

    const module =
      await import(
        "./locations.js"
      );


    if (
      module.initTyumenScene
    ) {

      module.initTyumenScene();

    }


    return;

  }

    /* =======================================
     КРАСНОЯРСК
  ======================================= */

  if (
    sceneName === "krasnoyarsk"
  ) {

    const module =
      await import(
        "./locations.js"
      );


    if (
      module.initKrasnoyarskScene
    ) {

      module.initKrasnoyarskScene();

    }


    return;

  }


  /* =======================================
     ПОЗДРАВЛЕНИЯ
  ======================================= */

  if (
    sceneName === "congratulations"
  ) {

    const module =
      await import(
        "./congratulations.js"
      );


    if (
      module.initCongratulationsScene
    ) {

      module.initCongratulationsScene();

    }


    return;

  }


  /* =======================================
     ФИНАЛЬНЫЙ РАЗГОВОР
  ======================================= */

  if (
    sceneName === "final-dialogue"
  ) {

    const module =
      await import(
        "./final-dialogue.js"
      );


    if (
      module.initFinalDialogueScene
    ) {

      module.initFinalDialogueScene();

    }


    return;

  }


  /* =======================================
     ФИНАЛЬНАЯ КОМНАТА / ПОСТГЕЙМ
  ======================================= */

  if (
    sceneName === "final-room"
  ) {

    const module =
      await import(
        "./final-room.js"
      );


    if (
      module.initFinalRoomScene
    ) {

      module.initFinalRoomScene();

    }


    return;

  }


  /* =======================================
     ФИНАЛЬНЫЕ МИНИ-СЦЕНЫ
  ======================================= */

    if (
    sceneName === "final-family" ||
    sceneName === "final-sisters" ||
    sceneName === "final-shamil"
  ) {

    const module =
      await import(
        "./final-scenes.js"
      );


    if (
      module.initFinalMiniScene
    ) {

      module.initFinalMiniScene();

    }


    return;

  }


  /* =======================================
     ПОСТГЕЙМ-КНИГА
  ======================================= */

  if (
    sceneName === "book-hub"
  ) {

    const module =
      await import(
        "./book-hub.js"
      );


    if (
      module.initBookHubScene
    ) {

      module.initBookHubScene();

    }


    return;

  }


  /* =======================================
     КОЛЛЕКЦИЯ
  ======================================= */

  if (
    sceneName === "collection"
  ) {

    const module =
      await import(
        "./collection.js"
      );


    if (
      module.initCollectionScene
    ) {

      module.initCollectionScene();

    }


    return;

  }


  /* =======================================
     ТАЙНАЯ КОМНАТА ЛЕРЫ
  ======================================= */

  if (
    sceneName === "secret-lera"
  ) {

    const module =
      await import(
        "./secret-lera.js"
      );


    if (
      module.initSecretLeraScene
    ) {

      module.initSecretLeraScene();

    }


    return;

  }

}


/* =========================================
   ПАУЗА
========================================= */

function wait(ms) {

  return new Promise(
    resolve => {

      setTimeout(
        resolve,
        ms
      );

    }
  );

}


/* =========================================
   СТАРТ
========================================= */

async function startGame() {

  try {

    const freeRoamUnlocked =
      localStorage.getItem(
        "freeRoamUnlocked"
      ) === "true";


    if (freeRoamUnlocked) {

      await loadScene(
        "final-room"
      );


      return;

    }


    await loadScene(
      "door"
    );

  } catch (error) {

    console.error(
      "Ошибка запуска игры:",
      error
    );

  }

}


startGame();