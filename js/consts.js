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
  'heat': {name: 'brightness', min: 1, max: 3, step: 0.1}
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

const FILE_FORMATS = ['.png', '.jpg', '.jpeg', '.webp', '.avif'];

const ValidationError = {
  NON_UNIQUE: 'Хэштеги не должны повторяться.',
  HASHTAG_COUNT: 'Нельзя указать больше 5 хэштегов.',
  HASHTAG_VALIDITY: 'Хэштег должен начинаться с символа # и состоять только из букв и чисел.',
  HASHTAG_LENGTH: 'Максимальная длина хэштега - 20 символов',
  COMMENT_LENGTH: 'Длина комментария больше 140 символов.',
};

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Отправка...'
};

const MessageId = {
  ERROR: 'error',
  SUCCESS: 'success',
  DATA_ERROR: 'data-error'
};

const ERROR_SHOW_TIME = 5000;

const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

const Route = {
  GET_DATA: '/data',
  SEND_DATA: '/'
};

const Method = {
  GET: 'GET',
  POST: 'POST'
};

const SortId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed'
};

const RANDOM_PHOTO_COUNT = 10;

const DEBOUNCE_DELAY = 500;

export {COMMENTS_UPLOAD_STEP, DefaultFilter, EffectToFilterName, Scale, ValidationSetting, ValidationError, MessageId, BASE_URL, Route, Method, ERROR_SHOW_TIME, SortId, RANDOM_PHOTO_COUNT, DEBOUNCE_DELAY, FILE_FORMATS, SubmitButtonText};
