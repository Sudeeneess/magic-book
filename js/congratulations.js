import { turnPageTo } from "./main.js";


/* =========================================================
   ПОЗДРАВЛЕНИЯ
========================================================= */

const congratulationsMessages = {

  lera: {
    name: "Лера",
    message: "С днём рождения, Ритяо ❤️"
  },

  aynur: {
    name: "Айнур",
    message: [
      "С днём рождения, Броо! 🥂💕",
      "Желаю тебе крепкого здоровья, огромного счастья, искренней любви и душевного спокойствия.",
      "Желаю, чтобы все твои мечты становились реальностью, чтобы ты никогда ни в чём не нуждалась, всегда чувствовала себя любимой и ценила каждое мгновение своей жизни.",
      "Пусть судьба балует тебя приятными сюрпризами, а впереди ждёт только самое прекрасное!",
      "Обнимаю! 💕"
    ]
  },

  sasha: {
    name: "Саша",
    message: [
      "Моя любимая , Риточка! Поздравлю тебя с твоим днем рождения ,желаю всего самого наилучшего тебе 💰😁🥳🔥😘😘",
      "Чтобы все мечты , были целями и осуществились ❤️‍🔥",
      "Любви , чтобы она только процветала , так уж и быть на свадьбу  приеду ))))",
      "Самое главное здоровья!!!🫶🏻🫶🏻",
      "Я очень благодарна НГТУ за тебя 🥹🥹🥹",
      "Ты знаешь, как я тебя люблю ,верю наша дружба будет до старости ( надеюсь 😂) 🩷🩷🩷",
      "Остальное я скажу тебе в кружке , ты знаешь это я люблю больше 😹",
      "Жди свой подарок !😘"
    ]
  },

  mom: {
    name: "Мама",
    message: "С днём рождения, дочик ❤️"
  },

  /*
    Рита находится в центре сцены,
    но поздравление самой себе ей,
    конечно, не назначаем.

    Позже здесь можно сделать
    отдельную маленькую реакцию.
  */

  rita: {
    name: "Рита",
    message: null
  },

  shamil: {
    name: "Шамиль",
    message: "С днём рождения ❤️"
  },

  lip: {
    name: "Лип",
    message: "Мяу."
  },

  luna: {
    name: "Луна",
    message: "Мяу. Мяу."
  },

  arey: {
    name: "Арей",
    message: "Мяу! 🖤"
  },

  ksyusha: {
    name: "Ксюша",

    message: [
      "Ритик, с днем рождения 💅🏻\n" +
      "Желаю тебе 1) много денег. Все, все остальное можно докупить.",
      "А друзья, любимый человек, жизнелюбие, красота и другое у тебя уже итак есть. " +
      "Ну и будь счастлива 🐈‍⬛"
    ]
  }

};


export function initCongratulationsScene() {

  const scene =
    document.getElementById(
      "congratulationsScene"
    );

  const hint =
    document.getElementById(
      "congratulationsHint"
    );

  const exit =
    document.getElementById(
      "congratulationsExit"
    );

  const message =
    document.getElementById(
      "congratulationsMessage"
    );

  const messageName =
    document.getElementById(
      "congratulationsMessageName"
    );

  const messageText =
    document.getElementById(
      "congratulationsMessageText"
    );

  const messageNext =
    document.getElementById(
      "congratulationsMessageNext"
    );

  const postgameArrows =
    scene?.querySelectorAll(
      "[data-congratulations-nav]"
    ) || [];


  if (!scene) return;


  const freeRoam =
    localStorage.getItem(
      "freeRoamUnlocked"
    ) === "true";


  localStorage.setItem(
    "congratulationsUnlocked",
    "true"
  );


  /* =====================================================
     ПЕРВАЯ ФРАЗА
  ===================================================== */

  setTimeout(() => {

    hint?.classList.add(
      "is-visible"
    );

  }, 900);


  setTimeout(() => {

    hint?.classList.add(
      "is-gone"
    );

  }, 3800);


  /* =====================================================
     ПОЗДРАВЛЕНИЯ
  ===================================================== */

  const people =
    scene.querySelectorAll(
      ".congratulations-person"
    );

  let currentPages = [];
  let currentPage = 0;


  people.forEach((person) => {

    person.addEventListener(
      "click",
      () => {

        const personId =
          person.dataset.person;


        const data =
          congratulationsMessages[
            personId
          ];


        if (!data) {
          return;
        }


        /*
          Поздравление ещё не получено.

          Ничего не показываем,
          ничего не придумываем.
        */

        if (
          !data.message ||
          (
            Array.isArray(data.message) &&
            data.message.length === 0
          )
        ) {
          return;
        }

        currentPages =
          Array.isArray(data.message)
            ? data.message
            : [data.message];

        currentPage = 0;


        /*
          Убираем вступительную надпись,
          если Рита нажала на человека
          раньше, чем она исчезла сама.
        */

        hint?.classList.add(
          "is-gone"
        );


        if (messageName) {
          messageName.textContent =
            data.name;
        }


        if (messageText) {
          messageText.textContent =
            currentPages[currentPage];
        }

        if (messageNext) {
          messageNext.hidden =
            currentPages.length < 2;
        }


        message?.classList.add(
          "is-visible"
        );

      }
    );

  });


  messageNext?.addEventListener(
    "click",
    (event) => {

      event.preventDefault();
      event.stopPropagation();


      if (
        currentPage >=
        currentPages.length - 1
      ) {
        return;
      }


      currentPage += 1;


      if (messageText) {
        messageText.textContent =
          currentPages[currentPage];
      }


      messageNext.hidden =
        currentPage >=
        currentPages.length - 1;

    }
  );


  /* =====================================================
     КНОПКА ПЕРЕХОДА
  ===================================================== */

  if (freeRoam) {

    /*
      После прохождения игры
      эта сцена становится обычной
      страницей воспоминаний.
    */

    postgameArrows.forEach(arrow => {
      arrow.hidden = false;

      arrow.addEventListener(
        "click",
        async event => {
          event.preventDefault();
          event.stopPropagation();

          if (arrow.disabled) {
            return;
          }

          const destination =
            arrow.dataset.congratulationsNav === "previous"
              ? "final-shamil"
              : "final-room";

          postgameArrows.forEach(button => {
            button.disabled = true;
          });

          try {
            await turnPageTo(destination);
          } catch (error) {
            console.error(
              "Не удалось переключить финальную страницу:",
              error
            );

            postgameArrows.forEach(button => {
              button.disabled = false;
            });
          }
        }
      );
    });

    if (exit) {

      const text =
        exit.querySelector(
          ".congratulations-exit__text"
        );

      const symbol =
        exit.querySelector(
          ".congratulations-exit__symbol"
        );


      if (text) {
        text.textContent =
          "В гостиную";
      }


      if (symbol) {
        symbol.textContent = "←";
      }

    }

  }


  setTimeout(() => {

    exit?.classList.add(
      "is-visible"
    );

  }, 5000);


  /* =====================================================
     ПЕРЕХОД
  ===================================================== */

  exit?.addEventListener(
    "click",
    async () => {

      if (exit.disabled) {
        return;
      }


      exit.disabled = true;


      if (freeRoam) {

        await turnPageTo(
          "final-room"
        );

        return;
      }


      await turnPageTo(
        "final-dialogue"
      );

    }
  );

}