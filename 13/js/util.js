import {ERROR_SHOW_TIME, MessageId, DEBOUNCE_DELAY} from './consts.js';


// Генерирует случайное неотрицательное целое число в интерале от min (включительно) до max(включительно)
const getRandomInteger = (a, b) => {
  const min = Math.ceil(Math.min(Math.abs(a), Math.abs(b)));
  const max = Math.floor(Math.max(Math.abs(a), Math.abs(b)));
  const result = Math.random() * (max - min + 1) + min;
  return Math.floor(result);
};

// Функция-генератор для получения уникальных идентификаторов
const createIdGenerator = (min, max) => {
  const previousIds = [];

  return () => {
    if (previousIds.length > (max - min)) {
      return null;
    }
    let id = getRandomInteger(min, max);
    while (previousIds.includes(id)) {
      id = getRandomInteger(min, max);
    }
    previousIds.push(id);
    return id;
  };
};

const isEscapeKey = (evt) => evt.key === 'Escape';

const isItemUnique = (item, sequence) => {
  const index = sequence.indexOf(item) + 1;
  return !sequence.includes(item, index);
};

const removeExtraSpaces = (str) => str.replaceAll(/\s{2,}/g, ' ').trim();

const onDataLoadError = () => {
  const messageElement = document.querySelector(`#${MessageId.DATA_ERROR}`).content.querySelector(`.${MessageId.DATA_ERROR}`).cloneNode(true);
  document.body.append(messageElement);

  setTimeout(() => {
    messageElement.remove();
  }, ERROR_SHOW_TIME);
};

// При переключении фильтров, отрисовка изображений будет производиться не чаще, чем один раз 500 мс
const debounce = (cb, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => cb(...rest), timeoutDelay);
  };
};

export {createIdGenerator, isEscapeKey, isItemUnique, removeExtraSpaces, onDataLoadError, debounce};
