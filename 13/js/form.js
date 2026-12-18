import {createSlider, resetFilter, deleteSlider} from './slider.js';
import {isEscapeKey} from './util.js';
import {Scale, MessageId, FILE_FORMATS} from './consts.js';
import {checkIsFormValid, resetFormErrors} from './form-validation.js';
import {sendData} from './api.js';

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
const submitElement = formElement.querySelector('.img-upload__submit');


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
  document.querySelector('.img-upload__input').value = null;
  document.querySelector('.scale__control--value').value = `${Scale.DEFAULT }%`;
  document.querySelector('.text__hashtags').value = '';
  document.querySelector('.text__description').value = '';
  resetFilter();
  resizePhoto(Scale.DEFAULT);
  resetFormErrors();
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

function removeMessage (element) {
  document.removeEventListener('click', onLayoutClick);
  document.removeEventListener('keydown', onMessageKeydown);
  document.addEventListener('keydown', onDocumentKeydown);
  element.remove();
}

function onLayoutClick (evt) {
  const isMessageElement = Object.values(MessageId).includes(evt.target.className);
  if (isMessageElement) {
    removeMessage(evt.target);
  }
}

function onMessageKeydown (evt) {
  if (isEscapeKey(evt)) {
    let messageElement = null;
    const selectors = Object.values(MessageId);
    selectors.forEach((selector) => {
      const element = document.querySelector(`.${selector}`);
      if (element) {
        messageElement = element;
      }
    });

    if (messageElement) {
      removeMessage(messageElement);
    }
  }
}

function showMessage (id) {
  const messageElement = document.querySelector(`#${id}`).content.querySelector(`.${id}`).cloneNode(true);
  document.body.append(messageElement);

  document.removeEventListener('keydown', onDocumentKeydown);
  document.addEventListener('keydown', onMessageKeydown);
  document.addEventListener('click', onLayoutClick);
  const closeElement = messageElement.querySelector('[type="button"]');
  closeElement.addEventListener('click', () => {
    removeMessage(messageElement);
  });
}

function disableSubmitButton () {
  submitElement.disabled = true;
}

function enableSubmitButton () {
  submitElement.disabled = false;
}

function onSubmitError () {
  showMessage(MessageId.ERROR);
}

function onSubmitSuccess () {
  resetForm();
  closeForm();
  showMessage(MessageId.SUCCESS);
}

function onFileUpload () {
  const file = uploadInputElement.files[0];
  const fileName = file.name.toLowerCase();
  const isFormatValid = FILE_FORMATS.some((format) => fileName.endsWith(format));

  if (isFormatValid) {
    const fileUrl = URL.createObjectURL(file);
    previewElement.src = fileUrl;
    const previewThumbnailsElements = document.querySelectorAll('.effects__preview');
    previewThumbnailsElements.forEach((element) => {
      element.style.backgroundImage = `url('${fileUrl}')`;
    });
  }
  openForm();
}

uploadInputElement.addEventListener('change', onFileUpload);

formElement.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = checkIsFormValid();
  if (isValid) {
    disableSubmitButton();
    const data = new FormData(evt.target);

    sendData(data)
      .then(onSubmitSuccess)
      .catch(onSubmitError)
      .finally(enableSubmitButton);

  } else {
    onSubmitError();
  }
});
