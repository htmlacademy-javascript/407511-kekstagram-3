import {openBigPicture} from './big-picure.js';
import {renderElements} from './renderer.js';
import {createPictureElement} from './picture.js';
import {getSortedPictures} from './sort.js';

const bodyElement = document.querySelector('body');
const galleryElement = document.querySelector('.pictures');

let currentPictures = [];

const openModal = () => {
  bodyElement.classList.add('modal-open');
};

const onGalleryClick = (evt) => {
  const pictureElement = evt.target.closest('.picture');
  if (pictureElement) {
    const imageElement = pictureElement.querySelector('img');
    const src = imageElement.attributes.src.value;
    const picture = currentPictures.find((photo) => photo.url === src);
    if (picture) {
      openBigPicture(picture);
      openModal();
    }
  }
};

const clearGallery = () => {
  const pictureElements = document.querySelectorAll('.picture');

  if (pictureElements.length) {
    for (const element of pictureElements) {
      element.remove();
    }
  }
};

const renderGallery = (pictures) => {
  clearGallery();
  const currentSort = document.querySelector('.img-filters__button--active').getAttribute('id');
  currentPictures = getSortedPictures(currentSort, pictures);
  renderElements(currentPictures, galleryElement, createPictureElement);
};

galleryElement.addEventListener('click', onGalleryClick);

export {renderGallery};
