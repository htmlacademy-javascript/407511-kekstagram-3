const PHOTO_COUNT = 25;

const COMMENTS_UPLOAD_STEP = 5;

const CommentCount = {
  MIN: 0,
  MAX: 30
};

const Likes = {
  MIN: 15,
  MAX: 200
};

const AvatarId = {
  MIN: 1,
  MAX: 6
};

const PhotoId = {
  MIN: 1,
  MAX: PHOTO_COUNT
};

const CommentId = {
  MIN: 1,
  MAX: 750
};

const CommentLength = {
  MIN: 1,
  MAX: 2
};

const DescriptionLength = {
  MIN: 1,
  MAX: 3
};

const NAMES = [
  'Алдуин',
  'Партурнакс',
  'Одавинг',
  'Эсберн',
  'Дельфина',
  'Арнгейр',
  'Бомбур',
  'Вульфхарт',
  'Исграмор',
  'Потема',
  'Пелинал',
  'Алессия',
  'Реман',
  'Тайбер',
  'Зурин',
  'Джагар',
  'Мерунес',
  'Шеогорат',
  'Азура',
  'Ноктюрнал',
  'Хермеус',
  'Клавикус',
  'Малакат',
  'Боэтия',
  'Мефала'
];

const DESCRIPTION_MOCK = 'Громко мяукать в три часа ночи, требуя открыть закрытую дверь, а затем передумать и уйти. Скинуть кружку со стола лапой, внимательно наблюдая за падением. Лежать на клавиатуре ноутбука, пока человек пытается работать. Вылизывать заднюю лапу с максимально серьезным выражением морды. Бегать по квартире с выпученными глазами без видимой причины, врезаясь в косяки. Увидеть дно миски, хотя по краям еще полно корма, и устроить голодный обморок. Залезть в самую маленькую картонную коробку, которая явно не подходит по размеру. Точить когти об новый диван, игнорируя дорогую когтеточку рядом. Долго смотреть в пустой угол стены, заставляя хозяев нервничать. Принести игрушечную мышь в кровать в качестве трофея. Свернуться калачиком на чистой стопке только что выглаженного белья. Внезапно уснуть в самой неудобной позе, свесив голову с края подоконника. Шипеть на пылесос, но проявлять крайний интерес к шуршащему пакету из магазина.';

const COMMENT_MOCK = `Всё отлично!
В целом всё неплохо. Но не всё.
Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.
Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.
Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.
Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!`;

const MINUTES_PER_HOUR = 60;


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


export {PHOTO_COUNT, CommentCount, Likes, AvatarId, PhotoId, CommentId, CommentLength, DescriptionLength, NAMES, DESCRIPTION_MOCK, COMMENT_MOCK, MINUTES_PER_HOUR, COMMENTS_UPLOAD_STEP, DefaultFilter, EffectToFilterName, Scale, ValidationSetting, ValidationError, MessageId, BASE_URL, Route, METHOD, ERROR_SHOW_TIME, SortId, RANDOM_PHOTO_COUNT, DEBOUNCE_DELAY, FILE_FORMATS};
