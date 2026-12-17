
import {isItemUnique, removeExtraSpaces} from './util.js';
import {ValidationSetting, ValidationError} from './consts.js';

const bodyElement = document.querySelector('body');
const formElement = bodyElement.querySelector('.img-upload__form');
const hashtagsElement = formElement.querySelector('.text__hashtags');
const commentElement = formElement.querySelector('.text__description');


const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-wrapper--error'
}, false);

function getHashtags (str) {
  return removeExtraSpaces(str).toLowerCase().split(' ');
}

function isHashtagsCountValid (input) {
  const items = getHashtags(input);
  return items.length <= ValidationSetting.HASHTAG_COUNT;
}

function areHashtagsUnique (input) {
  const items = getHashtags(input);
  return items.every((item, i, arr) => isItemUnique(item, arr));
}

function areHashtagsValid (input) {
  if (input.length === 0) {
    return true;
  }
  const items = getHashtags(input);
  return items.every((item) => ValidationSetting.HASHTAG_REGEXP.test(item));
}

function areHashtagsLengthsValid (input) {
  if (input.length === 0) {
    return true;
  }
  const items = getHashtags(input);
  return items.every((item) => item.length <= ValidationSetting.HASHTAG_LENGTH);
}

function isCommentLengthValid (comment) {
  return comment.length <= ValidationSetting.MESSAGE_LENGTH;
}

pristine.addValidator(hashtagsElement, areHashtagsUnique, ValidationError.NON_UNIQUE);
pristine.addValidator(hashtagsElement, isHashtagsCountValid, ValidationError.HASHTAG_COUNT);
pristine.addValidator(hashtagsElement, areHashtagsValid, ValidationError.HASHTAG_VALIDITY);
pristine.addValidator(hashtagsElement, areHashtagsLengthsValid, ValidationError.HASHTAG_LENGTH);
pristine.addValidator(commentElement, isCommentLengthValid, ValidationError.COMMENT_LENGTH);

function onInputChange (evt) {
  evt.target.value = removeExtraSpaces(evt.target.value);
  pristine.validate(evt.target);
}

hashtagsElement.addEventListener('change', onInputChange);
commentElement.addEventListener('change', onInputChange);

function checkIsFormValid () {
  return pristine.validate();
}

function resetFormErrors () {
  pristine.reset();
}

export {checkIsFormValid, resetFormErrors};
