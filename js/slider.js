import {DefaultFilter, EffectToFilterName} from './consts';
const formElement = document.querySelector('.img-upload__form');
const previewElement = formElement.querySelector('.img-upload__preview img');
const effectControlElements = formElement.querySelectorAll('.effects__radio');
const effectLevelElement = formElement.querySelector('.effect-level__value');
const sliderContainerElement = formElement.querySelector('.effect-level');
const sliderElement = sliderContainerElement.querySelector('.effect-level__slider');


function createSlider () {
  noUiSlider.create(sliderElement, {
    range: {
      min: 0,
      max: 100,
    },
    start: 100,
    step: 1,
    connect: 'lower',
    format: {
      to: function (value) {
        return Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
      },
      from: function (value) {
        return parseFloat(value);
      }
    }
  });

  sliderElement.noUiSlider.on('update', () => {
    const value = sliderElement.noUiSlider.get();
    updateEffectValue(value);
    updatePreview(value);
  });
}

function deleteSlider () {
  sliderElement.noUiSlider.destroy();
}

function updateSliderSettings (filterName) {
  const {max, step} = EffectToFilterName[filterName];
  sliderElement.noUiSlider.updateOptions({
    range: {
      min: 0,
      max: max,
    },
    start: max,
    step: step
  });
}

function updateEffectValue (value) {
  effectLevelElement.value = value;
}

function updatePreview (value) {
  const filterName = document.querySelector('[type="radio"]:checked').value;
  if (filterName === DefaultFilter.name) {
    resetFilter();
  } else {
    const name = EffectToFilterName[filterName].name;
    const unit = EffectToFilterName[filterName]?.unit ?? '';
    previewElement.style.filter = `${name}(${value}${unit})`;
  }
}

function showSlider () {
  if (sliderContainerElement.classList.contains('visually-hidden')) {
    sliderContainerElement.classList.remove('visually-hidden');
  }
}

function hideSlider () {
  sliderContainerElement.classList.add('visually-hidden');
}

function resetFilter () {
  previewElement.style.filter = 'unset';
  document.querySelector(`[type="radio"][value=${DefaultFilter.name}]`).checked = true;
  hideSlider();
}

function onEffectChange () {
  const filterName = document.querySelector('[type="radio"]:checked').value;

  if (filterName === DefaultFilter.name) {
    previewElement.style.filter = 'unset';
    hideSlider();
  } else {
    showSlider();
    updateSliderSettings(filterName);
  }
}


effectControlElements.forEach((item) => item.addEventListener('change', onEffectChange));


export {createSlider, resetFilter, deleteSlider};
