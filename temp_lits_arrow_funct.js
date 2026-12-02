// TODO: Create a multiline string using template literals
const studentName = "Alex";
const course = "Front-End Web Development";

const message = `Hello, my name is ${studentName}.
I am studying ${course}.
Today I am learning template literals and arrow functions.`;

console.log(message);

// TODO: Create a function that uses template literals for HTML generation
function createCard(title, description) {
  return `
<div class="card">
  <h2>${title}</h2>
  <p>${description}</p>
</div>`;
}

console.log(createCard("JavaScript", "Learning ES6 features"));

// TODO: Convert regular functions to arrow functions

const greet = (name) => `Hello, ${name}!`;

const add = (a, b) => a + b;

console.log(greet(studentName));
console.log(`5 + 3 = ${add(5, 3)}`);

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((num) => num * 2);
const evenNumbers = numbers.filter((num) => num % 2 === 0);
const total = numbers.reduce((sum, num) => sum + num, 0);
const firstBig = numbers.find((num) => num > 3);

console.log(`Doubled: ${doubled}`);
console.log(`Even numbers: ${evenNumbers}`);
console.log(`Total: ${total}`);
console.log(`First number bigger than 3: ${firstBig}`);

numbers.forEach((num) => console.log(`Number: ${num}`));
