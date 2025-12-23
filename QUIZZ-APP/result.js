// Fetch data from localStorage
const correctPercent = Number(localStorage.getItem("correctPercent"));
const wrongPercent = Number(localStorage.getItem("wrongPercent"));
const correctAns = Number(localStorage.getItem("correctAns"));
const wrongAns = Number(localStorage.getItem("wrongAns"));
const totalQuestions = Number(localStorage.getItem("allQuestions"));

// Select score text
const myScore = document.querySelector(".score");

// Show score properly
myScore.textContent = `${correctAns} / ${totalQuestions}`;
myScore.textContent = `${wrongAns} / ${totalQuestions}`;


// Select bars
const greenBar = document.querySelector(".greenBar");
const redBar = document.querySelector(".redBar");

// Apply width
setTimeout(() => {
  greenBar.style.width = correctPercent + "%";
  redBar.style.width = wrongPercent + "%";
}, 200);

myScore.textContent = `Correct: ${correctAns}, Wrong: ${wrongAns}`;

