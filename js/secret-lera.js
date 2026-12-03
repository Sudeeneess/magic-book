import {
  turnPageTo
} from "./main.js";

import {
  unlockCard
} from "./collection.js";


const COMPLETED_KEY =
  "secretLeraCompleted";


const MAIN_DIALOGUE = [
  "Ты всё-таки нашла её.",
  "Странно.",
  "Этой страницы вообще не должно было быть.",
  "Наверное, поэтому я и оставила её здесь.",
  "Есть одна мысль, которая всё это время не давала мне покоя.",
  "Мы столько говорили о памяти.",
  "О людях, которые остаются в других людях.",
  "О вещах, которые исчезают, если их никто больше не помнит.",
  "Но есть кое-что страннее.",
  "Свет некоторых звёзд идёт до нас настолько долго, что самой звезды к этому моменту уже может не существовать.",
  "А мы всё равно её видим.",
  "Смотрим на свет чего-то, чего уже нет.",
  "Иногда мне кажется, что с людьми происходит что-то похожее.",
  "Мы оставляем после себя какие-то маленькие следы.",
  "В чужих привычках. В словах. В музыке. В историях, которые кто-то продолжает рассказывать.",
  "И даже если однажды сам момент исчезнет из памяти — его свет может ещё какое-то время идти дальше.",
  "Наверное, поэтому мне и хотелось сделать эту книгу.",
  "Не чтобы сохранить всё.",
  "Это всё равно невозможно.",
  "А просто чтобы кое-что светило немного дольше.",
  "Но есть вопрос, на который я так и не смогла ответить.",
  "Если однажды от нас останутся только чужие воспоминания — кем из всех этих версий будем мы?",
  "Не отвечай.",
  "Я всё равно не знаю."
];


export function initSecretLeraScene() {
  const scene =
    document.getElementById("secretLeraScene");

  if (!scene) {
    return;
  }


  const dialogue =
    document.getElementById("secretLeraDialogue");

  const dialogueText =
    document.getElementById("secretLeraDialogueText");

  const nextButton =
    document.getElementById("secretLeraDialogueNext");

  const exitButton =
    document.getElementById("secretLeraExit");

  const found =
    document.getElementById("secretLeraFound");

  const hotspots =
    scene.querySelectorAll(
      "[data-secret-hotspot]"
    );


  if (
    !dialogue ||
    !dialogueText ||
    !nextButton ||
    !exitButton
  ) {
    return;
  }


  let pages = [];
  let pageIndex = 0;
  let onComplete = null;
  let foundTimer = null;


  /* =========================================
     ДИАЛОГ
  ========================================= */

  function renderDialoguePage() {
    dialogueText.textContent =
      pages[pageIndex] || "";

    const hasNext =
      pageIndex < pages.length - 1;

    nextButton.hidden =
      !hasNext;

    dialogue.classList.toggle(
      "has-next",
      hasNext
    );
  }


  function showDialogue(
    message,
    completionCallback = null
  ) {
    pages =
      Array.isArray(message)
        ? message
        : [message];

    pageIndex = 0;
    onComplete =
      completionCallback;

    renderDialoguePage();

    dialogue.classList.add(
      "is-visible"
    );
  }


  function advanceDialogue() {
    if (
      !pages.length ||
      pageIndex >= pages.length - 1
    ) {
      return;
    }

    pageIndex += 1;

    renderDialoguePage();

    if (
      pageIndex === pages.length - 1 &&
      onComplete
    ) {
      const callback =
        onComplete;

      onComplete = null;

      callback();
    }
  }


  /*
    Можно нажимать не только на маленькую стрелку,
    но и на всю область пергаментной ленты.
  */

  dialogue.addEventListener(
    "click",
    event => {
      event.preventDefault();
      event.stopPropagation();

      advanceDialogue();
    }
  );


  nextButton.addEventListener(
    "click",
    event => {
      event.preventDefault();
      event.stopPropagation();

      advanceDialogue();
    }
  );


  /* =========================================
     АКТИВНАЯ СЦЕНА
  ========================================= */

  function enableScene() {
    hotspots.forEach(
      hotspot => {
        hotspot.disabled = false;
      }
    );

    exitButton.hidden = false;

    scene.classList.add(
      "is-interactive"
    );
  }


  /* =========================================
     ЗАВЕРШЕНИЕ ГЛАВНОГО МОНОЛОГА
  ========================================= */

  function completeMainDialogue() {
    if (
      localStorage.getItem(
        COMPLETED_KEY
      ) === "true"
    ) {
      enableScene();
      return;
    }


    const unlocked =
      unlockCard(
        "characters",
        "lera"
      );


    localStorage.setItem(
      COMPLETED_KEY,
      "true"
    );


    enableScene();


    if (
      unlocked &&
      found
    ) {
      requestAnimationFrame(
        () => {
          found.classList.add(
            "is-visible"
          );
        }
      );


      foundTimer =
        setTimeout(
          () => {
            found.classList.remove(
              "is-visible"
            );
          },
          3000
        );
    }
  }


  /* =========================================
     HOTSPOTS
  ========================================= */

  hotspots.forEach(
    hotspot => {
      hotspot.addEventListener(
        "click",
        event => {
          event.preventDefault();
          event.stopPropagation();


          switch (
            hotspot.dataset.secretHotspot
          ) {

            case "lera":
              showDialogue(
                "Ну вот. Теперь, кажется, книга действительно собрала всех."
              );
              break;


            case "dog":
              showDialogue([
                "Он здесь просто потому, что мне так захотелось.",
                "В тайной комнате мне хотя бы можно немного соврать."
              ]);
              break;


            case "sphere":
              showDialogue([
                "Когда-то люди строили такие вещи, пытаясь понять устройство неба.",
                "Мне нравится сама идея.",
                "Мы очень любим делать вид, будто всё можно разложить по орбитам и назвать.",
                "Хотя большая часть вещей всё равно остаётся совершенно непонятной."
              ]);
              break;


            case "window":
              showDialogue([
                "Интересно, сколько из этих звёзд на самом деле уже нет.",
                "А их свет всё ещё здесь."
              ]);
              break;


            case "books":
              showDialogue(
                "Не переживай. Читать всё это я тебя не заставлю."
              );
              break;
          }
        }
      );
    }
  );


  /* =========================================
     ВЫХОД
  ========================================= */

  exitButton.addEventListener(
    "click",
    async () => {
      if (
        exitButton.disabled
      ) {
        return;
      }


      exitButton.disabled = true;

      clearTimeout(
        foundTimer
      );


      await turnPageTo(
        "collection"
      );
    }
  );


  /* =========================================
     СТАРТ
  ========================================= */

  const completed =
    localStorage.getItem(
      COMPLETED_KEY
    ) === "true";


  if (completed) {
    enableScene();

    showDialogue(
      "Эта страница всё ещё здесь."
    );

    return;
  }


  /*
    Пока идёт первый монолог, предметы специально
    не активны. Продолжение теперь работает кликом
    по всей нижней пергаментной ленте.
  */

  showDialogue(
    MAIN_DIALOGUE,
    completeMainDialogue
  );
}