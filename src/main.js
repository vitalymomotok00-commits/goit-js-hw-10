import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}
function createOrderRow(drink) {
  const li = document.createElement('li');
  li.classList.add('row-pending');
  li.textContent = `${drink} — у роботі...`;
  return li;
}

function setRowResult(row, text, statusClass) {
  row.classList.remove('row-pending');
  row.classList.add(statusClass);
  row.textContent = text;
}

if (form && orderLog) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(form);
    const drink = formData.get('drink');
    const state = formData.get('state');
    const delay = PREP_TIME[drink] ?? 1000;
    const shouldResolve = state === 'fulfilled';

    const row = createOrderRow(drink);
    orderLog.prepend(row);

   makeOrder(delay, shouldResolve)
      .then(ms => {
        setRowResult(row, `✅ ${drink} · готове · ${ms} ms`, 'row-ok');
      })
      .catch(ms => {
        setRowResult(row, `❌ ${drink} · скасовано · ${ms} ms`, 'row-err');
      })
      .finally(() => {
        const finishedAt = new Date().toLocaleTimeString('uk-UA');
        row.textContent = `${row.textContent} · ${finishedAt}`;
      });
      });
}