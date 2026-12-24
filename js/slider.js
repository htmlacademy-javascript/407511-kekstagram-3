import {DefaultFilter, EffectToFilterName} from './consts.js';

const formElement = document.querySelector('.img-upload__form');
const previewElement = formElement.querySelector('.img-upload__preview img');
const filterControlsElement = formElement.querySelector('.img-upload__effects');
const filterLevelElement = formElement.querySelector('.effect-level__value');
const sliderContainerElement = formElement.querySelector('.effect-level');
const sliderElement = sliderContainerElement.querySelector('.effect-level__slider');


const showSlider = () => {
  sliderContainerElement.classList.remove('visually-hidden');
};

const hideSlider = () => {
  sliderContainerElement.classList.add('visually-hidden');
};

const applyDefaultFilter = () => {
  previewElement.style.filter = null;
  hideSlider();
};

const updateFilterValue = (value) => {
  filterLevelElement.value = value;
};

const updatePreview = (value) => {
  const filterName = document.querySelector('[type="radio"]:checked').value;
  if (filterName === DefaultFilter.name) {
    applyDefaultFilter();
  } else {
    const name = EffectToFilterName[filterName].name;
    const unit = EffectToFilterName[filterName].unit ?? '';
    previewElement.style.filter = `${name}(${value}${unit})`;
  }
};

const createSlider = () => {
  noUiSlider.create(sliderElement, {
    range: {
      min: 0,
      max: 100,
    },
    start: 100,
    step: 1,
    connect: 'lower',
    format: {
      to: (value) => Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1),
      from: (value) => parseFloat(value)
    }
  });

  sliderElement.noUiSlider.on('update', () => {
    const value = sliderElement.noUiSlider.get();
    updateFilterValue(value);
    updatePreview(value);
  });
};

const updateSliderSettings = (filterName) => {
  const {min, max, step} = EffectToFilterName[filterName];
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: min,
      max: max,
    },
    start: max,
    step: step
  });
};

const deleteSlider = () => {
  sliderElement.noUiSlider.destroy();
};

const disableSlider = () => {
  sliderElement.setAttribute('disabled', true);
};

const enableSlider = () => {
  sliderElement.removeAttribute('disabled');
};

const resetFilter = () => {
  document.querySelector(`[type="radio"][value=${DefaultFilter.name}]`).checked = true;
  applyDefaultFilter();
};

const onFilterChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    const filterName = evt.target.value;
    if (filterName === DefaultFilter.name) {
      applyDefaultFilter();
    } else {
      showSlider();
      updateSliderSettings(filterName);
    }
  }
};

filterControlsElement.addEventListener('change', onFilterChange);


export {createSlider, resetFilter, deleteSlider, disableSlider, enableSlider};
