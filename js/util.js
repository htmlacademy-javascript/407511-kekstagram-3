import {ERROR_SHOW_TIME, MessageId, DEBOUNCE_DELAY} from './consts.js';


// Генерирует случайное положительное целое число в интерале от min (включительно) до max(включительно)
function getRandomInteger (a, b) {
  const min = Math.ceil(Math.min(Math.abs(a), Math.abs(b)));
  const max = Math.floor(Math.max(Math.abs(a), Math.abs(b)));
  const result = Math.random() * (max - min + 1) + min;
  return Math.floor(result);
}

function getRandomArrElement (elements) {
  return elements[getRandomInteger(0, elements.length - 1)];
}

// Функция-генератор для получения уникальных идентификаторов
function createIdGenerator (min, max) {
  const previousIds = [];

  return function () {
    let id = getRandomInteger(min, max);
    if (previousIds.length > (max - min)) {
      // eslint-disable-next-line no-console
      console.error(`Перебраны все числа из диапазона от ${min} до ${max}`);
      return null;
    }
    while (previousIds.includes(id)) {
      id = getRandomInteger(min, max);
    }
    previousIds.push(id);
    return id;
  };
}

function isEscapeKey (evt) {
  return evt.key === 'Escape';
}

function isEnterKey (evt) {
  return evt.key === 'Enter';
}

function isItemUnique (item, sequence) {
  const index = sequence.indexOf(item) + 1;
  return !sequence.includes(item, index);
}

function removeExtraSpaces (str) {
  return str.replaceAll(/\s{2,}/g, ' ').trim();
}

function onDataLoadError () {
  const messageElement = document.querySelector(`#${MessageId.DATA_ERROR}`).content.querySelector(`.${MessageId.DATA_ERROR}`).cloneNode(true);
  document.body.append(messageElement);

  setTimeout(() => {
    messageElement.remove();
  }, ERROR_SHOW_TIME);
}

// При переключении фильтров, отрисовка изображений будет производиться не чаще, чем один раз 500 мс
function debounce (callback, timeoutDelay = DEBOUNCE_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...rest), timeoutDelay);
  };
}

export {getRandomArrElement, getRandomInteger, createIdGenerator, isEscapeKey, isEnterKey, isItemUnique, removeExtraSpaces, onDataLoadError, debounce};
