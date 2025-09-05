import { Invoice } from './classes/Invoice.js';
import { Payment } from './classes/Payment.js';
import { HasFormatter } from './interfaces/HasFormatter.js';
import { ListTemplate } from './classes/ListTemplate.js';

const ul = document.querySelector('ul')!;

const list = new ListTemplate(ul);

const form = document.querySelector('.new-item-form') as HTMLFormElement;
// console.log(form.children);

// inputs
const type = document.querySelector('#type') as HTMLInputElement;
const tofrom = document.querySelector('#tofrom') as HTMLInputElement;
const details = document.querySelector('#details') as HTMLInputElement;
const amount = document.querySelector('#amount') as HTMLInputElement;

form.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  const val: [string,string,number] = [tofrom.value, details.value, amount.valueAsNumber]
  let doc: HasFormatter;
  if (type.value === 'invoice') {
    doc = new Invoice(...val);
  } else {
    doc = new Payment(...val);
  }
  list.render(doc, type.value.toUpperCase(), 'end');
});