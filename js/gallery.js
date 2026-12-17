import {openBigPicture} from './big-picure.js';
import {renderElements} from './renderer.js';
import {createPictureElement} from './picture.js';
import {getSortedPictures} from './sort.js';

const bodyElement = document.querySelector('body');
const galleryElement = document.querySelector('.pictures');

function openModal () {
  bodyElement.classList.add('modal-open');
}

function onGalleryClick (pictures, evt) {
  const pictureElement = evt.target.closest('.picture');
  if (pictureElement) {
    const imageElement = pictureElement.querySelector('img');
    const src = imageElement.attributes.src.value;
    const picture = pictures.find((photo) => photo.url === src);
    openBigPicture(picture);
    openModal();
  }
}

function renderGallery (pictures) {
  clearGallery();
  const currentSort = document.querySelector('.img-filters__button--active').getAttribute('id');
  const sortedPictures = getSortedPictures(currentSort, pictures);

  renderElements(sortedPictures, galleryElement, createPictureElement);
  galleryElement.addEventListener('click', (evt) => {
    onGalleryClick(sortedPictures, evt);
  });
}

function clearGallery () {
  const pictureElements = document.querySelectorAll('.picture');

  if (pictureElements.length) {
    for (const element of pictureElements) {
      element.remove();
    }
  }
}

export {renderGallery};
