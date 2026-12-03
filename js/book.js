import {
  turnPageTo
}
from "./main.js";


export function initBookScene() {

  const scene =
    document.getElementById(
      "bookScene"
    );

  const dialogue =
    document.getElementById(
      "bookDialogue"
    );

  const dialogueText =
    document.getElementById(
      "bookDialogueText"
    );

  const form =
    document.getElementById(
      "bookOathForm"
    );

  const input =
    document.getElementById(
      "bookOathInput"
    );

  const message =
    document.getElementById(
      "bookOathMessage"
    );

  const transitionLight =
    document.getElementById(
      "bookTransitionLight"
    );


  if (
    !scene ||
    !dialogue ||
    !dialogueText ||
    !form ||
    !input ||
    !message ||
    !transitionLight
  ) {

    console.error(
      "Не найдены элементы сцены книги."
    );

    return;
  }


  /* =======================================
     НАША КЛЯТВА
  ======================================= */

  const SECRET_OATH =
    "я торжественно клянусь что замышляю только шалость";


  /* =======================================
     НОРМАЛИЗАЦИЯ

     Поэтому сработают и:
     Я торжественно...
     я торжественно...
     ...шалость!
     ...шалость.
  ======================================= */

  function normalizeOath(text) {

    return text
      .toLowerCase()
      .replace(
        /[.,!?;:"'«»—–-]/g,
        ""
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim();

  }


  /* =======================================
     КНИГА ПРОСЫПАЕТСЯ
  ======================================= */

  setTimeout(() => {

    scene.classList.add(
      "is-awake"
    );

  }, 600);


  /*
    Фокусируем поле чуть позже,
    чтобы оно не появлялось слишком резко.
  */

  setTimeout(() => {

    input.focus();

  }, 1100);


  /* =======================================
     НЕПРАВИЛЬНАЯ ФРАЗА
  ======================================= */

  function wrongOath() {

    dialogue.classList.remove(
      "is-wrong"
    );


    void dialogue.offsetWidth;


    dialogue.classList.add(
      "is-wrong"
    );


    dialogueText.textContent =
      "Нет… карта ждёт других слов.";


    message.textContent =
      "Попробуй ещё раз.";


    message.classList.add(
      "is-visible"
    );


    setTimeout(() => {

      dialogue.classList.remove(
        "is-wrong"
      );

    }, 500);

  }


  /* =======================================
     ПРАВИЛЬНАЯ ФРАЗА
  ======================================= */

  async function acceptOath() {

    /*
      Запрещаем повторный ввод.
    */

    input.disabled = true;

    input.blur();


    message.classList.remove(
      "is-visible"
    );


    /*
      Книга услышала Риту.
    */

    scene.classList.add(
      "is-accepted"
    );


    /*
      Небольшая пауза:
      сначала реагирует карта.
    */

    await wait(650);


    /*
      Свет начинает заполнять экран.
    */

    transitionLight.classList.add(
      "is-active"
    );


    /*
      Ждём, пока экран почти полностью
      заполнится светом.
    */

    await wait(1750);


    /*
      Теперь переносимся на карту.
    */

    await turnPageTo(
      "map"
    );

  }


  /* =======================================
     ENTER
  ======================================= */

  form.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();


      const oath =
        normalizeOath(
          input.value
        );


      if (
        oath === SECRET_OATH
      ) {

        acceptOath();

      }

      else {

        wrongOath();

      }

    }
  );


  /* =======================================
     КОГДА РИТА СНОВА НАЧАЛА ПЕЧАТАТЬ
  ======================================= */

  input.addEventListener(
    "input",
    () => {

      message.classList.remove(
        "is-visible"
      );


      /*
        После ошибки возвращаем
        исходную загадочную надпись.
      */

      if (
        dialogueText.textContent ===
        "Нет… карта ждёт других слов."
      ) {

        dialogueText.textContent =
          "Карта молчит.";

      }

    }
  );

}


/* =========================================
   ПАУЗА
========================================= */

function wait(ms) {

  return new Promise(
    resolve =>
      setTimeout(resolve, ms)
  );

}