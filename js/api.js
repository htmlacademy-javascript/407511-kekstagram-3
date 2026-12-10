import {BASE_URL, Route, METHOD} from './consts.js';


function load (path, method = METHOD.GET, body = null) {
  return fetch(`${BASE_URL}${path}`, {
    method: method,
    body: body
  })
    .then((responce) => {
      if (!responce.ok) {
        throw new Error();
      }
      return responce.json();
    })
    .catch(() => {
      throw new Error();
    });
}

function getData () {
  return load(Route.GET_DATA);
}

function sendData (body) {
  return load(Route.SEND_DATA, METHOD.POST, body);
}

export {getData, sendData};
