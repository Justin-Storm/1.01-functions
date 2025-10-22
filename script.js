const title = document.getElementById("titleToChange");
const outputBox = document.getElementById("out");

function render(html) {
  outputBox.innerHTML = html;
}

function changeTitle() {
  let newTitle = prompt("Enter new page title: ");
  title.innerText = newTitle.trim();
  render(`Page title changed to "${newTitle.trim()}"`)
}

function cycleOutputTextColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  const color = `rgb(${r}, ${g}, ${b})`;
  outputBox.style.color = color;
  render(`Output text color changed to: ${color}`)
}

function randomBackgroundColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  const bg = `rgb(${r}, ${g}, ${b})`;
  outputBox.style.backgroundColor = bg;
  render(`Background color change to: ${bg}`);
}

function doubleANumber() {
  let number = prompt("Enter a number to double: ");
  render(`${number} doubled is ${number * 2}`);
}

function greet() {
  const name = prompt("What is your name?");
  if (!name) {
    alert('Must have a name');
  } else {
    render(`Hello, ${name}`);
  }
}

function averageNumber() {
  const numbers = prompt("Enter numbers seperated by a comma:");
  if (!numbers) {
    alert("Must contain numbers");
  } else {
    const array = numbers
      .split(',')
      .map(num => parseFloat(num.trim()))
      .filter(num => !isNaN(num));

    if (array.length === 0) {
      alert("Please enter valid numbers.");
      return;
    }

    let total = 0;
    array.forEach(num => {
      total += num;
    });

    const average = total / array.length;
    render(`Average number: ${average}`);
  }
}

function timeOfDay() {
  const date = new Date();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const amPm = hour >= 12 ? 'PM' : 'AM';
  render(`Current Time: ${hour}:${minute} ${amPm}`);
}

function randomNumber() {
  const startNum = Number(prompt("Enter the starting number: "));
  if (isNaN(startNum)) {
    alert("Must enter a valid number");
    return;
  }

  const endNum = Number(prompt("Enter the ending number: "));
  if (isNaN(endNum)) {
    alert("Must enter a valid number");
    return;
  }

  const random = Math.floor(Math.random() * (endNum - startNum + 1)) + startNum;
  render(`Random Number: ${random}`);
}

function clearField() {
  render("Output will appear here…");
  outputBox.style.backgroundColor = '#fef3c7';
  outputBox.style.color = '#000';
}