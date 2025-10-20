const title = document.getElementById("titleToChange");
const outputBox = document.getElementById("out");

function render(html) {
  outputText.innerHTML = html;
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