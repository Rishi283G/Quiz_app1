// ------------------ AUDIO ------------------
const wrongSound = new Audio("sounds/mixkit-wrong-answer-bass-buzzer-948.wav");
const correctSound = new Audio("sounds/mixkit-air-woosh-1489.wav");
const music = new Audio("sounds/mixkit-curiosity-480.mp3");

music.loop = true;

// ------------------ ELEMENTS ------------------
const musicIcon = document.querySelector(".logo");
const background = document.body;
const startBtn = document.querySelector(".startBtn");
const nxtBtn = document.querySelector(".nxtBtn");
const quizBox = document.querySelector(".qbox");
const qnum = document.querySelector(".qnum");
const timeBox = document.querySelector(".timer span");
const options = document.querySelectorAll(".option");

// ------------------ VARIABLES ------------------
let questionCount = 0;
let timer = 60;
let interval = null;
let isPlaying = false;
let wrongAns = 0;

const questions = JSON.parse(localStorage.getItem("myString")) || [];
const allQuestions = questions.length;

// ------------------ MUSIC TOGGLE ------------------
function toggleMusic() {
  if (isPlaying) {
    music.pause();
    music.currentTime = 0;
    musicIcon.src = "images/regular-volume-slash.svg";
  } else {
    music.play();
    musicIcon.src = "images/🦆 icon _Volume Up_.svg";
  }
  isPlaying = !isPlaying;
}

musicIcon?.addEventListener("click", toggleMusic);

// ------------------ START BUTTON ------------------
startBtn?.addEventListener("click", () => {
  localStorage.setItem("myString", JSON.stringify(myQuestions));
  toggleMusic();
});

// ------------------ TIMER ------------------
function startTimer() {
  clearInterval(interval);
  timer = 60;
  timeBox.textContent = timer;

  interval = setInterval(() => {
    timer--;
    timeBox.textContent = timer;

    if (timer < 15) {
      background.style.backgroundColor = "#DBADAD";
      nxtBtn.style.backgroundColor = "#DBADAD";
    } else if (timer < 30) {
      background.style.backgroundColor = "#D4D69F";
      nxtBtn.style.backgroundColor = "#D4D69F";
    } else {
      background.style.backgroundColor = "#cce2c2";
      nxtBtn.style.backgroundColor = "#cce2c2";
    }

    if (timer <= 0) {
      clearInterval(interval);
      nextQuestion();
    }
  }, 1000);
}

// ------------------ LOAD QUESTION ------------------
function loadQuestion() {
  const q = questions[questionCount];
  if (!q) return;

  quizBox.textContent = q.question;
  qnum.textContent = q.id;

  options.forEach((opt, i) => {
    opt.textContent = q.options[i];
    opt.style.backgroundColor = "#ffffff2d";
    opt.style.border = "1px solid grey";
    opt.style.pointerEvents = "auto";
  });

  nxtBtn.textContent =
    questionCount === allQuestions - 1 ? "Result" : "Next";

  startTimer();
}

// ------------------ NEXT QUESTION ------------------
function nextQuestion() {
  questionCount++;

  if (questionCount >= allQuestions) {
    questionCount = 0;
  }

  loadQuestion();
}

// ------------------ NEXT BUTTON ------------------
nxtBtn?.addEventListener("click", () => {
  if (questionCount === allQuestions - 1) {
    calculateResult();
    window.location.href = "result.html";
  } else {
    nextQuestion();
  }
});

// ------------------ OPTION CLICK LOGIC (FIXED) ------------------
options.forEach((opt) => {
  opt.addEventListener("click", () => {
    const correctAnswer = questions[questionCount].answer;

    // disable all options
    options.forEach(o => o.style.pointerEvents = "none");

    // helper functions
    function correctS(el) {
      el.style.backgroundColor = "#3df64952";
      el.style.border = "1px solid green";
    }

    function wrongS(el) {
      el.style.backgroundColor = "#ff00002d";
      el.style.border = "1px solid red";
    }

    // IF CORRECT
    if (opt.textContent === correctAnswer) {
      correctS(opt);
      correctSound.play();
    }
    // IF WRONG
    else {
      wrongS(opt);
      wrongSound.play();
      wrongAns++;

      // show correct option also
      options.forEach(o => {
        if (o.textContent === correctAnswer) {
          correctS(o);
        }
      });
    }

    // auto next
    nxtBtn.disabled = true;
    setTimeout(() => {
      nxtBtn.disabled = false;
      nextQuestion();
    }, 1500);
  });
});

// ------------------ CALCULATE RESULT ------------------
function calculateResult() {
  const correctAns = allQuestions - wrongAns;

  const correctPercent = (correctAns / allQuestions) * 100;
  const wrongPercent = (wrongAns / allQuestions) * 100;

  localStorage.setItem("correctPercent", correctPercent);
  localStorage.setItem("wrongPercent", wrongPercent);
  localStorage.setItem("allQuestions", allQuestions);
  localStorage.setItem("correctAns", correctAns);
  localStorage.setItem("wrongAns", wrongAns);
}

// ------------------ INIT ------------------
if (questions.length > 0) {
  loadQuestion();
}
startBtn.addEventListener("click", () => {
   isPlaying = true;
  music.play();
 
});
music.muted = true;
music.play();

musicIcon.addEventListener("click", () => {
  music.muted = false;
});
  