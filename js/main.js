import {renderGallery} from './gallery.js';
import './form.js';
import './api.js';
import {getData} from './api.js';
import {onDataLoadError} from './util.js';


getData()
  .then((photos) => {
    renderGallery(photos);
  })
  .catch(onDataLoadError);
