const PHOTO_COUNT = 25;

const COMMENTS_UPLOAD_STEP = 5;

const DefaultFilter = {
  name: 'none',
  value: 100
};

const EffectToFilterName = {
  'chrome': {name: 'grayscale', min: 0, max: 1, step: 0.1},
  'sepia': {name: 'sepia', min: 0, max: 1, step: 0.1},
  'marvin': {name: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  'phobos': {name: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  'heat': {name: 'brightness', min: 0, max: 3, step: 0.1}
};

const Scale = {
  MIN: 25,
  MAX: 100,
  STEP: 25,
  DEFAULT: 100
};

const ValidationSetting = {
  HASHTAG_COUNT: 5,
  HASHTAG_REGEXP: /^#[a-zа-яё0-9]+$/i,
  MESSAGE_LENGTH: 140,
  HASHTAG_LENGTH: 20
};

const ValidationError = {
  NON_UNIQUE: 'Хэштеги не должны повторяться.',
  HASHTAG_COUNT: 'Нельзя указать больше 5 хэштегов.',
  HASHTAG_VALIDITY: 'Хэштег должен начинаться с символа # и состоять только из букв и чисел.',
  HASHTAG_LENGTH: 'Максимальная длина хэштега - 20 символов',
  COMMENT_LENGTH: 'Длина комментария больше 140 символов.',
};

const MessageId = {
  ERROR: 'error',
  SUCCESS: 'success',
  DATA_ERROR: 'data-error'
};

const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/'
};

const METHOD = {
  GET: 'GET',
  POST: 'POST'
};

const ERROR_SHOW_TIME = 5000;

const SortId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed'
};

const RANDOM_PHOTO_COUNT = 10;

const DEBOUNCE_DELAY = 500;

const FILE_FORMATS = ['.png', '.jpg', '.jpeg', '.webp', '.avif'];


export {PHOTO_COUNT, COMMENTS_UPLOAD_STEP, DefaultFilter, EffectToFilterName, Scale, ValidationSetting, ValidationError, MessageId, BASE_URL, Route, METHOD, ERROR_SHOW_TIME, SortId, RANDOM_PHOTO_COUNT, DEBOUNCE_DELAY, FILE_FORMATS};
