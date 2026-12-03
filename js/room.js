import {
  turnPageTo
}
from "./main.js";


export function initRoomScene() {

  const dialogue =
    document.getElementById(
      "roomDialogue"
    );

  const dialogueText =
    document.getElementById(
      "roomDialogueText"
    );

  const nextButton =
    document.getElementById(
      "roomDialogueNext"
    );

  const magicBook =
    document.getElementById(
      "magicBook"
    );

  const bookHint =
    document.getElementById(
      "bookHint"
    );


  if (
    !dialogue ||
    !dialogueText ||
    !nextButton ||
    !magicBook
  ) {

    console.error(
      "Не найдены элементы гостиной."
    );

    return;

  }


  /* =======================================
     РЕПЛИКИ ЛЕРЫ
  ======================================= */

  const lines = [

    "Ну наконец-то.",

    "Я уже начала думать, что дверь тебя не пропустит.",

    "Хотя…",

    "Нет.",

    "Если ты здесь — значит, всё правильно.",

    "Проходи.",

    "Я ждала тебя.",

    "Только не спрашивай пока, зачем.",

    "Так будет интереснее.",

    "Знаешь…",

    "Есть вещи, которые никуда не исчезают.",

    "Даже если проходят годы.",

    "Они просто остаются где-то очень далеко.",

    "И ждут, пока о них снова вспомнят.",

    "Сегодня я хочу тебе кое-что показать.",

    "Видишь книгу на столе?",

    "Она давно тебя ждёт.",

    "Но есть одна проблема.",

    "Она не откроется просто потому, что ты этого хочешь.",

    "Некоторые вещи должны сначала понять, кто перед ними.",

    "Открой её.",

    "Она услышит.",

    "…",

    "Ну что, Ритяо?",

    "Посмотрим, что она о тебе помнит?"

  ];


  let currentLine = 0;

  let changing = false;

  let finished = false;


  /* =======================================
     ПОКАЗАТЬ РЕПЛИКУ
  ======================================= */

  function showLine() {

    dialogueText.classList.remove(
      "is-changing"
    );


    /*
      Перезапускаем CSS-анимацию.
    */

    void dialogueText.offsetWidth;


    dialogueText.textContent =
      lines[currentLine];


    dialogueText.classList.add(
      "is-changing"
    );

  }


  /* =======================================
     СЛЕДУЮЩАЯ РЕПЛИКА
  ======================================= */

  function nextLine() {

    if (
      changing ||
      finished
    ) {

      return;

    }


    changing = true;


    currentLine++;


    /*
      Если реплики закончились —
      активируем книгу.
    */

    if (
      currentLine >= lines.length
    ) {

      finishDialogue();

      changing = false;

      return;

    }


    showLine();


    setTimeout(() => {

      changing = false;

    }, 250);

  }


  /* =======================================
     КОНЕЦ ДИАЛОГА
  ======================================= */

  function finishDialogue() {

    finished = true;


    dialogue.classList.add(
      "is-finished"
    );


    setTimeout(() => {

      magicBook.classList.add(
        "is-active"
      );


      bookHint.classList.add(
        "is-visible"
      );

    }, 700);

  }


  /* =======================================
     КЛИК ПО ДИАЛОГУ
  ======================================= */

  dialogue.addEventListener(
    "click",
    nextLine
  );


  /* =======================================
     ENTER / ПРОБЕЛ
  ======================================= */

  function keyboardHandler(event) {

    if (finished) {

      return;

    }


    if (
      event.key === "Enter" ||
      event.key === " "
    ) {

      event.preventDefault();

      nextLine();

    }

  }


  document.addEventListener(
    "keydown",
    keyboardHandler
  );


  /* =======================================
     КЛИК ПО КНИГЕ
  ======================================= */

  magicBook.addEventListener(
    "click",
    async () => {

      if (
        !magicBook.classList.contains(
          "is-active"
        )
      ) {

        return;

      }


      /*
        Нельзя нажать дважды.
      */

      magicBook.style.pointerEvents =
        "none";


      bookHint.classList.remove(
        "is-visible"
      );


      /*
        Перелистываем на карту.
      */

      await turnPageTo(
        "book"
      );


      /*
        Удаляем обработчик клавиатуры
        старой сцены.
      */

      document.removeEventListener(
        "keydown",
        keyboardHandler
      );

    }
  );


  /* =======================================
     ПЕРВАЯ РЕПЛИКА
  ======================================= */

  showLine();

}