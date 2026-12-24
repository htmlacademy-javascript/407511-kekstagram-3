import {createIdGenerator} from './util.js';
import {SortId, RANDOM_PHOTO_COUNT} from './consts.js';

const sortElement = document.querySelector('.img-filters');
const sortFormElement = sortElement.querySelector('.img-filters__form');


const getRandomPictures = (arr, count) => {
  const generatePhotoIndex = createIdGenerator(0, arr.length - 1);
  const pictures = Array.from({length: count}, () => arr[generatePhotoIndex()]);
  return pictures;
};

const comparePictures = (first, second) => second.comments.length - first.comments.length;

const getSortedPictures = (sortName, photos) => {
  const randomCount = photos.length >= RANDOM_PHOTO_COUNT ? RANDOM_PHOTO_COUNT : photos.length;
  switch (sortName) {
    case SortId.DEFAULT:
      return photos;
    case SortId.RANDOM:
      return getRandomPictures(photos, randomCount);
    case SortId.DISCUSSED:
      return photos.slice().sort(comparePictures);
    default:
      return photos;
  }
};

const toggleSortButton = (button) => {
  button.classList.toggle('img-filters__button--active');
};

const setSortClick = (cb) => {
  sortFormElement.addEventListener('click', (evt) => {
    if (evt.target.matches('.img-filters__button')) {
      const currentSortElement = sortFormElement.querySelector('.img-filters__button--active');
      const currentSort = currentSortElement.getAttribute('id');

      if (evt.target.id !== currentSort) {
        toggleSortButton(currentSortElement);
        toggleSortButton(evt.target);
        cb();
      }
    }
  });
};

const showSort = () => {
  sortElement.classList.remove('img-filters--inactive');
};

const hideSort = () => {
  sortElement.classList.add('img-filters--inactive');
};


export {getSortedPictures, setSortClick, showSort, hideSort};
