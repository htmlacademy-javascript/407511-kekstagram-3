import {createSlider, resetFilter, deleteSlider, disableSlider, enableSlider} from './slider.js';
import {isEscapeKey} from './util.js';
import {Scale, MessageId, FILE_FORMATS, SubmitButtonText} from './consts.js';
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
const fieldsetElements = formElement.querySelectorAll('fieldset');


const openForm = () => {
  overlayElement.classList.remove('hidden');
  bodyElement.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  createSlider();
};

const closeForm = () => {
  overlayElement.classList.add('hidden');
  bodyElement.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  deleteSlider();
};

const resizePhoto = (value) => {
  const scale = value / 100;
  previewElement.style.transform = `scale(${scale})`;
};

const resetScale = () => {
  previewElement.style.transform = null;
};

const resetForm = () => {
  document.querySelector('.img-upload__input').value = null;
  document.querySelector('.scale__control--value').value = `${Scale.DEFAULT }%`;
  document.querySelector('.text__hashtags').value = '';
  document.querySelector('.text__description').value = '';
  resetFilter();
  resetScale();
  resetFormErrors();
};

const onCloseButtonClick = () => {
  resetForm();
  closeForm();
};

closeButtonElement.addEventListener('click', onCloseButtonClick);

// Function declaration для поднятия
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

const updateScale = (value) => {
  const valueInput = document.querySelector('.scale__control--value');
  const oldValue = parseInt(valueInput.value, 10);
  const newValue = oldValue + value;
  if (newValue <= Scale.MAX && newValue >= Scale.MIN) {
    valueInput.value = `${newValue}%`;
    resizePhoto(newValue);
  }
};

zoomInButtonElement.addEventListener('click', () => {
  updateScale(Scale.STEP);
});

zoomOutButtonElement.addEventListener('click', () => {
  updateScale(-Scale.STEP);
});

const removeMessage = (element) => {
  document.removeEventListener('click', onLayoutClick);
  document.removeEventListener('keydown', onMessageKeydown);

  const isFormOpen = !overlayElement.matches('.hidden');
  if (isFormOpen) {
    document.addEventListener('keydown', onDocumentKeydown);
  }
  element.remove();
};

// Function declaration для поднятия
function onLayoutClick (evt) {
  const isLayoutClick = Object.values(MessageId).some((id) => evt.target.classList.contains(id));
  if (isLayoutClick) {
    removeMessage(evt.target);
  }
}

// Function declaration для поднятия
function onMessageKeydown (evt) {
  if (isEscapeKey(evt)) {
    const selectors = Object.values(MessageId);
    selectors.forEach((selector) => {
      const element = document.querySelector(`.${selector}`);
      if (element) {
        removeMessage(element);
      }
    });
  }
}

const showMessage = (id) => {
  const messageElement = document.querySelector(`#${id}`).content.querySelector(`.${id}`).cloneNode(true);
  document.body.append(messageElement);

  document.removeEventListener('keydown', onDocumentKeydown);
  document.addEventListener('keydown', onMessageKeydown);
  document.addEventListener('click', onLayoutClick);
  const closeElement = messageElement.querySelector('[type="button"]');
  closeElement.addEventListener('click', () => {
    removeMessage(messageElement);
  });
};

const onSubmitError = () => {
  showMessage(MessageId.ERROR);
};

const onSubmitSuccess = () => {
  resetForm();
  closeForm();
  showMessage(MessageId.SUCCESS);
};

const onFileUpload = () => {
  const file = uploadInputElement.files[0];
  const fileName = file.name.toLowerCase();
  const isFormatValid = FILE_FORMATS.some((format) => fileName.endsWith(format));

  if (isFormatValid) {
    const fileUrl = URL.createObjectURL(file);
    previewElement.src = fileUrl;
    const previewThumbnailsElements = formElement.querySelectorAll('.effects__preview');
    previewThumbnailsElements.forEach((element) => {
      element.style.backgroundImage = `url('${fileUrl}')`;
    });
  }
  openForm();
};

uploadInputElement.addEventListener('change', onFileUpload);

const disableForm = () => {
  submitElement.disabled = true;
  submitElement.textContent = SubmitButtonText.SENDING;
  fieldsetElements.forEach((fieldset) => {
    fieldset.disabled = true;
  });
  disableSlider();
  closeButtonElement.disabled = true;
  document.removeEventListener('keydown', onDocumentKeydown);
};

const enableForm = () => {
  submitElement.disabled = false;
  submitElement.textContent = SubmitButtonText.IDLE;
  fieldsetElements.forEach((fieldset) => {
    fieldset.disabled = false;
  });
  enableSlider();
  closeButtonElement.disabled = false;
};

formElement.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = checkIsFormValid();
  if (isValid) {
    const data = new FormData(evt.target);
    disableForm();
    sendData(data)
      .then(onSubmitSuccess)
      .catch(onSubmitError)
      .finally(enableForm);
  }
});
