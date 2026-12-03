import {
  turnPageTo
} from "./main.js";

import {
  collectionSections
} from "../data/collection-data.js";


const STORAGE_KEY = "ritaCollection";
const SECRET_KEY = "secretLeraUnlocked";

const MEMORIES_PER_SPREAD = 4;


/* =========================================
   СОСТОЯНИЕ КОЛЛЕКЦИИ
========================================= */

export function getCollection() {
  try {
    const stored =
      localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return {
        characters: [],
        memories: []
      };
    }

    const parsed =
      JSON.parse(stored);

    return {
      characters:
        Array.isArray(parsed.characters)
          ? parsed.characters
          : [],

      memories:
        Array.isArray(parsed.memories)
          ? parsed.memories
          : []
    };

  } catch (error) {
    console.error(
      "Не удалось прочитать коллекцию:",
      error
    );

    return {
      characters: [],
      memories: []
    };
  }
}


/* =========================================
   СОХРАНЕНИЕ
========================================= */

function saveCollection(collection) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(collection)
  );
}


/* =========================================
   ЕСТЬ ЛИ КАРТОЧКА
========================================= */

export function hasCard(type, id) {
  const collection =
    getCollection();

  if (!collection[type]) {
    return false;
  }

  return collection[type].includes(id);
}


/* =========================================
   ОТКРЫТЬ КАРТОЧКУ
========================================= */

export function unlockCard(type, id) {
  const section =
    collectionSections.find(
      item => item.id === type
    );

  if (!section) {
    console.warn(
      "Неизвестный тип коллекции:",
      type
    );

    return false;
  }

  const cardExists =
    section.cards.some(
      card => card.id === id
    );

  if (!cardExists) {
    console.warn(
      "Карточка не существует:",
      type,
      id
    );

    return false;
  }

  const collection =
    getCollection();

  if (!collection[type]) {
    collection[type] = [];
  }

  if (collection[type].includes(id)) {
    return false;
  }

  collection[type].push(id);

  saveCollection(collection);

  checkSecretUnlock();

  console.log(
    "Открыта карточка:",
    type,
    id
  );

  return true;
}


/* =========================================
   ПРОГРЕСС
========================================= */

export function getCollectionProgress() {
  const collection =
    getCollection();

  let total = 0;
  let found = 0;

  collectionSections.forEach(section => {
    total += section.cards.length;

    section.cards.forEach(card => {
      if (
        collection[section.id]?.includes(
          card.id
        )
      ) {
        found += 1;
      }
    });
  });

  return {
    found,
    total,

    complete:
      total > 0 &&
      found === total
  };
}


/* =========================================
   СЕКРЕТНАЯ СТРАНИЦА
========================================= */

export function checkSecretUnlock() {
  if (
    localStorage.getItem(SECRET_KEY) === "true"
  ) {
    return true;
  }

  const characterSection =
    collectionSections.find(
      section => section.id === "characters"
    );

  const memorySection =
    collectionSections.find(
      section => section.id === "memories"
    );

  if (!characterSection || !memorySection) {
    return false;
  }

  const collection =
    getCollection();

  const requiredCharacters =
    characterSection.cards.filter(
      card => card.id !== "lera"
    );

  const allCharactersFound =
    requiredCharacters.every(
      card => collection.characters.includes(card.id)
    );

  const allMemoriesFound =
    memorySection.cards.every(
      card => collection.memories.includes(card.id)
    );

  if (!allCharactersFound || !allMemoriesFound) {
    return false;
  }

  localStorage.setItem(
    SECRET_KEY,
    "true"
  );

  return true;
}


/* =========================================
   ИНИЦИАЛИЗАЦИЯ
========================================= */

export function initCollectionScene() {
  const scene =
    document.getElementById(
      "collectionScene"
    );

  if (!scene) {
    return;
  }


  /* =======================================
     ТОЛЬКО ПОСЛЕ ФИНАЛА
  ======================================= */

  const freeRoam =
    localStorage.getItem(
      "freeRoamUnlocked"
    ) === "true";

  if (!freeRoam) {
    turnPageTo("book");
    return;
  }


  /* =======================================
     DOM
  ======================================= */

  const leftPage =
    document.getElementById(
      "collectionLeftPage"
    );

  const rightPage =
    document.getElementById(
      "collectionRightPage"
    );

  const progressLabel =
    document.getElementById(
      "collectionProgress"
    );

  const pageNumber =
    document.getElementById(
      "collectionPageNumber"
    );

  const prev =
    document.getElementById(
      "collectionPrev"
    );

  const next =
    document.getElementById(
      "collectionNext"
    );

  const turnPage =
    document.getElementById(
      "collectionTurnPage"
    );

  const back =
    document.getElementById(
      "collectionBack"
    );

  const charactersTab =
    document.getElementById(
      "charactersTab"
    );

  const memoriesTab =
    document.getElementById(
      "memoriesTab"
    );


  /* =======================================
     СОСТОЯНИЕ ИНТЕРФЕЙСА
  ======================================= */

  let currentSection = "characters";
  let currentIndex = 0;
  let turning = false;


  /* =======================================
     ДАННЫЕ РАЗДЕЛА
  ======================================= */

  function getSection(id) {
    return collectionSections.find(
      section => section.id === id
    );
  }


  function getCharacters() {
    return (
      getSection("characters")?.cards ||
      []
    );
  }


  function getMemories() {
    return (
      getSection("memories")?.cards ||
      []
    );
  }


  /* =======================================
     КОЛИЧЕСТВО РАЗВОРОТОВ
  ======================================= */

  function getPageCount() {
    if (
      currentSection === "characters"
    ) {
      const secretUnlocked =
        localStorage.getItem(
          SECRET_KEY
        ) === "true";

      return Math.max(
        1,
        Math.ceil(
          getCharacters().length / 2
        ) + (secretUnlocked ? 1 : 0)
      );
    }

    return Math.max(
      1,
      Math.ceil(
        getMemories().length /
        MEMORIES_PER_SPREAD
      )
    );
  }


  /* =======================================
     ПРОГРЕСС
  ======================================= */

  function renderProgress() {
    const progress =
      getCollectionProgress();

    progressLabel.textContent =
      `${progress.found} / ${progress.total}`;
  }


  /* =======================================
     ВКЛАДКИ
  ======================================= */

  function renderTabs() {
    charactersTab.classList.toggle(
      "is-active",
      currentSection === "characters"
    );

    memoriesTab.classList.toggle(
      "is-active",
      currentSection === "memories"
    );
  }


  function createCharacterCard(card) {
    const element =
      document.createElement("article");

    const unlocked =
      hasCard(
        "characters",
        card.id
      );

    element.className =
      `character-gallery__item ${
        unlocked
          ? "is-unlocked"
          : "is-locked"
      }`;

    if (!unlocked) {
      element.innerHTML = `
        <div class="character-gallery__portrait character-portrait--locked">
          <span class="character-gallery__unknown">?</span>
        </div>

        <div class="character-gallery__name character-gallery__name--locked">
          ???
        </div>
      `;

      return element;
    }

    element.innerHTML = `
      <img
        class="character-gallery__portrait"
        src="${card.image}"
        alt="${card.title}"
      >

      <div class="character-gallery__name">
        ${card.title}
      </div>
    `;

    return element;
  }


  /* =======================================
     ГАЛЕРЕЯ ПЕРСОНАЖЕЙ
  ======================================= */

  function renderCharacters() {
    const characters =
      getCharacters();

    const secretUnlocked =
      localStorage.getItem(
        SECRET_KEY
      ) === "true";


    if (
      secretUnlocked &&
      currentIndex ===
        Math.ceil(characters.length / 2)
    ) {
      renderSecretPage();
      return;
    }

    leftPage.innerHTML =
      `<div class="character-gallery"></div>`;

    const leftGallery =
      leftPage.querySelector(
        ".character-gallery"
      );

    const firstCharacterIndex =
      currentIndex * 2;

    const leftCharacter =
      characters[firstCharacterIndex];

    if (leftCharacter) {
      leftGallery.append(
        createCharacterCard(leftCharacter)
      );
    }

    const rightCharacter =
      characters[firstCharacterIndex + 1];

    if (rightCharacter) {
      rightPage.innerHTML =
        `<div class="character-gallery"></div>`;

      rightPage
        .querySelector(".character-gallery")
        .append(
          createCharacterCard(rightCharacter)
        );
    } else {
      rightPage.innerHTML = "";
    }
  }


  /* =======================================
     КАРТОЧКА ВОСПОМИНАНИЯ
  ======================================= */

  function createMemoryCard(card) {
    const unlocked =
      hasCard(
        "memories",
        card.id
      );

    const element =
      document.createElement("div");

    element.className =
      `memory-card ${
        unlocked
          ? "is-unlocked"
          : "is-locked"
      }`;


    if (!unlocked) {
      element.innerHTML = `
        <div class="memory-card__image">
          <span class="memory-card__placeholder">?</span>

          <div class="memory-card__caption">
            <div class="memory-card__title">
              ???
            </div>

            <div class="memory-card__subtitle">
              Воспоминание ещё не найдено
            </div>
          </div>
        </div>
      `;

      return element;
    }


    element.innerHTML = `
      <div
        class="memory-card__image"
      >
        ${
          card.image
            ? `
              <img
                class="memory-card__illustration"
                src="${card.image}"
                alt="${card.title}"
              >
            `
            : "<span class=\"memory-card__placeholder\">✦</span>"
        }

        <div class="memory-card__caption">
          <div class="memory-card__title">
            ${card.title}
          </div>

          <div class="memory-card__subtitle">
            ${card.subtitle || ""}
          </div>
        </div>
      </div>
    `;


    return element;
  }


  /* =======================================
     ВОСПОМИНАНИЯ
  ======================================= */

  function renderMemories() {
    const memories =
      getMemories();

    const start =
      currentIndex *
      MEMORIES_PER_SPREAD;

    const cards =
      memories.slice(
        start,
        start + MEMORIES_PER_SPREAD
      );


    leftPage.innerHTML =
      `<div class="memory-grid"></div>`;

    rightPage.innerHTML =
      `<div class="memory-grid"></div>`;


    const leftGrid =
      leftPage.querySelector(
        ".memory-grid"
      );

    const rightGrid =
      rightPage.querySelector(
        ".memory-grid"
      );


    cards
      .slice(0, 2)
      .forEach(card => {
        leftGrid.append(
          createMemoryCard(card)
        );
      });


    cards
      .slice(2, 4)
      .forEach(card => {
        rightGrid.append(
          createMemoryCard(card)
        );
      });


    /*
      Если на последней странице
      мало карточек, оставляем бумагу пустой.
    */
  }


  /* =======================================
     СЕКРЕТНАЯ ЛЕРА
  ======================================= */

  function renderSecretPage() {
    leftPage.innerHTML = `
      <div class="secret-page secret-page--left">

        <span
          class="secret-page__dust secret-page__dust--one"
          aria-hidden="true"
        >✦</span>

        <span
          class="secret-page__dust secret-page__dust--two"
          aria-hidden="true"
        >·</span>

      </div>
    `;


    rightPage.innerHTML = `
      <button
        class="secret-page secret-page--right"
        id="secretLeraPage"
        type="button"
        aria-label="Коснуться страницы"
      >

        <span
          class="secret-page__dust secret-page__dust--three"
          aria-hidden="true"
        >✧</span>

        <div class="secret-page__whisper">
          Ты уверена,<br>
          что она была здесь раньше?
        </div>

        <div class="secret-page__enter">
          Коснуться страницы
        </div>

        <div
          class="secret-page__line"
          aria-hidden="true"
        ></div>

      </button>
    `;


    const secretButton =
      document.getElementById(
        "secretLeraPage"
      );

    secretButton?.addEventListener(
      "click",
      async () => {
        if (secretButton.disabled) {
          return;
        }

        secretButton.disabled = true;

        await turnPageTo(
          "secret-lera"
        );
      }
    );
  }


  /* =======================================
     НАВИГАЦИЯ
  ======================================= */

  function renderNavigation() {
    const count =
      getPageCount();

    pageNumber.textContent =
      `${currentIndex + 1} / ${count}`;

    prev.disabled =
      currentIndex <= 0;

    next.disabled =
      currentIndex >= count - 1;
  }


  /* =======================================
     ОБЩАЯ ОТРИСОВКА
  ======================================= */

  function render() {
    checkSecretUnlock();

    renderTabs();
    renderProgress();

    leftPage.innerHTML = "";
    rightPage.innerHTML = "";

    if (
      currentSection === "characters"
    ) {
      renderCharacters();
    } else {
      renderMemories();
    }

    renderNavigation();
  }


  /* =======================================
     ПЕРЕЛИСТЫВАНИЕ
  ======================================= */

  function turn(direction) {
    if (turning) {
      return;
    }

    const count =
      getPageCount();

    const target =
      direction === "next"
        ? currentIndex + 1
        : currentIndex - 1;

    if (
      target < 0 ||
      target >= count
    ) {
      return;
    }


    turning = true;

    turnPage.classList.remove(
      "is-turning-next",
      "is-turning-prev"
    );

    void turnPage.offsetWidth;

    turnPage.classList.add(
      direction === "next"
        ? "is-turning-next"
        : "is-turning-prev"
    );


    setTimeout(() => {
      currentIndex = target;
      render();
    }, 350);


    setTimeout(() => {
      turnPage.classList.remove(
        "is-turning-next",
        "is-turning-prev"
      );

      turning = false;
    }, 760);
  }


  next?.addEventListener(
    "click",
    () => turn("next")
  );


  prev?.addEventListener(
    "click",
    () => turn("prev")
  );


  /* =======================================
     ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК
  ======================================= */

  function switchSection(section) {
    if (
      turning ||
      currentSection === section
    ) {
      return;
    }

    currentSection = section;
    currentIndex = 0;

    render();
  }


  charactersTab?.addEventListener(
    "click",
    () => {
      switchSection("characters");
    }
  );


  memoriesTab?.addEventListener(
    "click",
    () => {
      switchSection("memories");
    }
  );


  /* =======================================
     НАЗАД
  ======================================= */

  back?.addEventListener(
    "click",
    async () => {
      if (back.disabled) {
        return;
      }

      back.disabled = true;

      await turnPageTo(
        "book-hub"
      );
    }
  );


  /* =======================================
     СТАРТ
  ======================================= */

  render();
}