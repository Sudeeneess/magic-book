import { turnPageTo } from "./main.js";


export function initDoorScene() {
  const doorScene = document.getElementById("doorScene");
  const doorSpell = document.getElementById("doorSpell");
  const form = document.getElementById("doorSpellForm");
  const input = document.getElementById("doorSpellInput");
  const message = document.getElementById("doorSpellMessage");

  if (!doorScene || !doorSpell || !form || !input || !message) {
    console.error("Не найдены элементы сцены двери.");
    return;
  }

  const SECRET_SPELL = "алохомора";


  function normalizeSpell(text) {
    return text
      .toLowerCase()
      .replace(/[.,!?;:"'«»—–-]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }


  function wrongSpell() {
    doorSpell.classList.remove("is-wrong");

    /*
      Заставляем браузер перезапустить анимацию.
    */

    void doorSpell.offsetWidth;

    doorSpell.classList.add("is-wrong");

    message.textContent = "Замок не поддаётся...";
    message.classList.add("is-visible");

    setTimeout(() => {
      doorSpell.classList.remove("is-wrong");
    }, 500);
  }


  async function unlockDoor() {
    input.disabled = true;
    input.blur();

    message.classList.remove("is-visible");

    /*
      Магическая вспышка.
    */

    doorScene.classList.add("is-unlocked");

    /*
      Немного ждём перед перелистыванием.
    */

    await wait(1400);

    /*
      Переходим в гостиную.
    */

    await turnPageTo("room");
  }


  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const spell = normalizeSpell(input.value);

    console.log("Введено заклинание:", spell);

    if (spell === SECRET_SPELL) {
      unlockDoor();
    } else {
      wrongSpell();
    }
  });


  input.addEventListener("input", () => {
    message.classList.remove("is-visible");
  });


  setTimeout(() => {
    input.focus();
  }, 500);
}


function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}