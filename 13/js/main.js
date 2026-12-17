import {renderGallery} from './gallery.js';
import './form.js';
import './api.js';
import {getData} from './api.js';
import {onDataLoadError, debounce} from './util.js';
import {setSortClick, showSort, hideSort} from './sort.js';


getData()
  .then((photos) => {
    renderGallery(photos);
    showSort();
    setSortClick(debounce(() => renderGallery(photos)));
  })
  .catch(() => {
    onDataLoadError();
    hideSort();
  });
