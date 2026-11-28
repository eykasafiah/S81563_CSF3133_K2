const questions = [
  {
    question: "Which HTML tag is used to link an external CSS file?",
    options: ["<script>", "<link>", "<style>", "<css>"],
    answer: "<link>"
  },
  {
    question: "Which CSS property changes text color?",
    options: ["background-color", "font-color", "color", "text-style"],
    answer: "color"
  },
  {
    question: "Which JavaScript method selects an element by its ID?",
    options: ["querySelectorAll()", "getElementById()", "getElementsByClass()", "findElement()"],
    answer: "getElementById()"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["<!-- -->", "/* */", "//", "#"],
    answer: "//"
  }
];

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;
let answerSubmitted = false;

let questionCounterEl;
let timerEl;
let questionTextEl;
let optionsContainerEl;
let feedbackEl;
let submitBtn;
let nextBtn;
let restartBtn;
let scoreDisplayEl;

function shuffleQuestions() {
  shuffledQuestions = questions.slice();
  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffledQuestions[i];
    shuffledQuestions[i] = shuffledQuestions[j];
    shuffledQuestions[j] = temp;
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timerEl.textContent = "Time left: " + timeLeft + "s";

  timerInterval = setInterval(function () {
    timeLeft--;
    timerEl.textContent = "Time left: " + timeLeft + "s";

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answerSubmitted) {
        answerSubmitted = true;
        feedbackEl.textContent = "Time's up! Correct answer: " + shuffledQuestions[currentQuestionIndex].answer;
        feedbackEl.className = "feedback incorrect";
        submitBtn.disabled = true;
        nextBtn.style.display = "inline-block";
      }
    }
  }, 1000);
}

function displayQuestion() {
  answerSubmitted = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  submitBtn.disabled = false;
  nextBtn.style.display = "none";

  const currentQ = shuffledQuestions[currentQuestionIndex];
  questionCounterEl.textContent = "Question " + (currentQuestionIndex + 1) + " of " + shuffledQuestions.length;
  questionTextEl.textContent = currentQ.question;
  optionsContainerEl.innerHTML = "";

  for (let i = 0; i < currentQ.options.length; i++) {
    const option = currentQ.options[i];
    const label = document.createElement("label");
    label.className = "option-label";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "option";
    radio.value = option;

    label.appendChild(radio);
    label.appendChild(document.createTextNode(" " + option));
    optionsContainerEl.appendChild(label);
  }

  startTimer();
}

function checkAnswer() {
  if (answerSubmitted) return;

  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    feedbackEl.textContent = "Please choose an answer first!";
    feedbackEl.className = "feedback incorrect";
    return;
  }

  clearInterval(timerInterval);
  answerSubmitted = true;
  const currentQ = shuffledQuestions[currentQuestionIndex];

  if (selected.value === currentQ.answer) {
    score++;
    feedbackEl.textContent = "Correct!";
    feedbackEl.className = "feedback correct";
  } else {
    feedbackEl.textContent = "Incorrect! Correct answer: " + currentQ.answer;
    feedbackEl.className = "feedback incorrect";
  }

  scoreDisplayEl.textContent = "Score: " + score;
  submitBtn.disabled = true;
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
  } else {
    clearInterval(timerInterval);
    questionCounterEl.textContent = "Quiz Completed";
    timerEl.textContent = "Time left: 0s";
    questionTextEl.textContent = "You finished the quiz! Final Score: " + score + " / " + shuffledQuestions.length;
    optionsContainerEl.innerHTML = "";
    feedbackEl.textContent = "";
    submitBtn.style.display = "none";
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    scoreDisplayEl.textContent = "Final Score: " + score + " / " + shuffledQuestions.length;
  }
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplayEl.textContent = "Score: 0";
  submitBtn.style.display = "inline-block";
  restartBtn.style.display = "none";
  shuffleQuestions();
  displayQuestion();
}

document.addEventListener("DOMContentLoaded", function () {
  questionCounterEl = document.getElementById("question-counter");
  timerEl = document.getElementById("timer");
  questionTextEl = document.getElementById("question-text");
  optionsContainerEl = document.getElementById("options-container");
  feedbackEl = document.getElementById("feedback-section");
  submitBtn = document.getElementById("submit-btn");
  nextBtn = document.getElementById("next-btn");
  restartBtn = document.getElementById("restart-btn");
  scoreDisplayEl = document.getElementById("score-display");

  submitBtn.addEventListener("click", checkAnswer);
  nextBtn.addEventListener("click", nextQuestion);
  restartBtn.addEventListener("click", startQuiz);

  startQuiz();
});