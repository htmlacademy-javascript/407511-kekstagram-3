import {createSlider, resetFilter, deleteSlider} from './slider.js';
import {isEscapeKey} from './util.js';
import {Scale, HASHTAG_MAX_COUNT, DESCRIPTION_MAX_LENGTH, HASHTAG_REGEXP} from './consts.js';

const bodyElement = document.querySelector('body');
const formElement = bodyElement.querySelector('.img-upload__form');
const uploadInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const closeButtonElement = formElement.querySelector('.img-upload__cancel');
const zoomInButtonElement = formElement.querySelector('.scale__control--bigger');
const zoomOutButtonElement = formElement.querySelector('.scale__control--smaller');
const previewElement = formElement.querySelector('.img-upload__preview img');
const hashtagsElement = formElement.querySelector('.text__hashtags');
const commentElement = formElement.querySelector('.text__description');


const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-wrapper--error'
}, false);


function openForm () {
  overlayElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  createSlider();
}

function closeForm () {
  overlayElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onDocumentKeydown);
  deleteSlider();
}

function resetForm () {
  document.querySelector('.img-upload__input').value = '';
  document.querySelector('.scale__control--value').value = `${Scale.DEFAULT }%`;
  document.querySelector('.text__hashtags').value = '';
  document.querySelector('.text__description').value = '';
  resetFilter();
  resizePhoto(Scale.DEFAULT);
  pristine.reset();
}

function onCloseButtonClick () {
  resetForm();
  closeForm();
}

function onDocumentKeydown (evt) {
  if (isEscapeKey(evt)) {
    if (evt.target === hashtagsElement || evt.target === commentElement) {
      evt.stopPropagation();
    } else {
      evt.preventDefault();
      resetForm();
      closeForm();
    }
  }
}

function resizePhoto (value) {
  const scale = value / 100;
  previewElement.style.transform = `scale(${scale})`;
}

function updateScale (value) {
  const valueInput = document.querySelector('.scale__control--value');
  const oldValue = parseInt(valueInput.value, 10);
  const newValue = oldValue + value;
  if (newValue <= Scale.MAX && newValue >= Scale.MIN) {
    valueInput.value = `${newValue}%`;
    resizePhoto(newValue);
  }
}

zoomInButtonElement.addEventListener('click', () => {
  updateScale(Scale.STEP);
});

zoomOutButtonElement.addEventListener('click', () => {
  updateScale(-Scale.STEP);
});

function checkHashtag (hashtag) {
  return HASHTAG_REGEXP.test(hashtag);
}

function checkHashtagsCount (hashtags) {
  return hashtags.length <= HASHTAG_MAX_COUNT;
}

function checkIsHashtagUnique (hashtag, items) {
  const tags = items.filter((item) => item === hashtag);
  return tags.length === 1;
}

function checkCommentLength (comment) {
  return comment.length <= DESCRIPTION_MAX_LENGTH;
}

pristine.addValidator(
  hashtagsElement,
  (value) => value.split(' ').every((item, index, arr) => checkIsHashtagUnique(item, arr)),
  'Хэштеги не должны повторяться'
);
pristine.addValidator(
  hashtagsElement,
  (value) => checkHashtagsCount(value.split(' ')),
  'Нельзя указать больше 5 хэштегов'
);
pristine.addValidator(
  hashtagsElement,
  (value) => {
    if (value.length === 0) {
      return true;
    }
    return value.split(' ').every((item) => checkHashtag(item));
  },
  'Хэштег должен начинаться с символа # и состоять только из букв и чисел.'
);

pristine.addValidator(commentElement, checkCommentLength, 'Длина комментария больше 140 символов');

function showMessage (id) {
  const messageElement = document.querySelector(`#${id}`).content.querySelector(`.${id}`).cloneNode(true);
  document.body.append(messageElement);
  const closeElement = messageElement.querySelector('[type="button"]');
  closeElement.addEventListener('click', () => {
    messageElement.remove();
  });
}

function onSubmitError () {
  showMessage('error');
}

function onSubmitSuccess () {
  showMessage('success');
  resetForm();
}

function onFileUpload () {
  openForm();
}

uploadInputElement.addEventListener('change', onFileUpload);

formElement.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();
  if (!isValid) {
    onSubmitError();
  } else {
    onSubmitSuccess();
  }
});
