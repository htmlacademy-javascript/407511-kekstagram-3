import {BASE_URL, Route, Method} from './consts.js';

const load = (path, method = Method.GET, body = null) =>
  fetch(`${BASE_URL}${path}`, {
    method: method,
    body: body
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error();
      }
      return response.json();
    })
    .catch(() => {
      throw new Error();
    });

const getData = () => load(Route.GET_DATA);

const sendData = (body) => load(Route.SEND_DATA, Method.POST, body);

export {getData, sendData};
