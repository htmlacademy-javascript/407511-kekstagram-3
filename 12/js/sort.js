import {createIdGenerator} from './util.js';
import {PHOTO_COUNT, SortId, RANDOM_PHOTO_COUNT} from './consts.js';

const sortElement = document.querySelector('.img-filters');
const sortFormElement = sortElement.querySelector('.img-filters__form');


function getRandomPictures (arr, count) {
  const generatePhotoIndex = createIdGenerator(0, PHOTO_COUNT - 1);
  const pictures = Array.from({length: count}, () => arr[generatePhotoIndex()]);
  return pictures;
}

function comparePictures (first, second) {
  return second.comments.length - first.comments.length;
}

function getSortedPictures (sortName, photos) {
  switch (sortName) {
    case SortId.DEFAULT:
      return photos;
    case SortId.RANDOM:
      return getRandomPictures(photos, RANDOM_PHOTO_COUNT);
    case SortId.DISCUSSED:
      return photos.slice().sort(comparePictures);
    default:
      return photos;
  }
}

function toggleSortButton (button) {
  button.classList.toggle('img-filters__button--active');
}

function setSortClick (cb) {
  sortFormElement.addEventListener('click', (evt) => {
    if (evt.target.classList.contains('img-filters__button')) {
      const currentSortElement = sortFormElement.querySelector('.img-filters__button--active');
      const currentSort = currentSortElement.getAttribute('id');

      if (evt.target.id !== currentSort) {
        toggleSortButton(currentSortElement);
        toggleSortButton(evt.target);
        cb();
      }
    }
  });
}

function showSort () {
  sortElement.classList.remove('img-filters--inactive');
}

function hideSort () {
  sortElement.classList.add('img-filters--inactive');
}


export {getSortedPictures, setSortClick, showSort, hideSort};
