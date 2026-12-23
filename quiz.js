"use strict";

const loadingElement = document.getElementById("loading");
const quizElement = document.getElementById("quiz");
const resultsElement = document.getElementById("results");
const errorElement = document.getElementById("error");
const progressElement = document.getElementById("progress");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next");
const playAgainButton = document.getElementById("play-again");
const scoreElement = document.getElementById("score");
const scoreMessageElement = document.getElementById("score-message");

let questions = [];
let currentQuestion = 0;
let score = 0;

function shuffle(items) {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

async function loadQuestions() {
  try {
    const response = await fetch("questions.json");
    if (!response.ok) {
      throw new Error(`Could not load questions.json (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length !== 10) {
      throw new Error("questions.json must contain an array of 10 questions");
    }

    questions = shuffle(data);
  } catch (error) {
    console.error(error);
    loadingElement.hidden = true;
    errorElement.hidden = false;
    progressElement.textContent = "Unavailable";
  }
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionElement.textContent = question.question;
  progressElement.textContent = `Question ${currentQuestion + 1} / ${questions.length}`;
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";
  nextButton.hidden = true;
  answersElement.replaceChildren();

  shuffle(question.options).forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = option;
    button.addEventListener("click", () => chooseAnswer(option, button));
    answersElement.appendChild(button);
  });
}

function chooseAnswer(selectedOption, selectedButton) {
  const question = questions[currentQuestion];
  const answerButtons = answersElement.querySelectorAll(".answer");
  answerButtons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === question.answer) {
      button.classList.add("correct");
    }
  });

  if (selectedOption === question.answer) {
    score += 1;
    feedbackElement.textContent = "Correct!";
    feedbackElement.className = "feedback correct";
  } else {
    selectedButton.classList.add("wrong");
    feedbackElement.textContent = `Not quite. The answer is ${question.answer}.`;
    feedbackElement.className = "feedback wrong";
  }

  nextButton.textContent =
    currentQuestion === questions.length - 1 ? "See final score" : "Next question";
  nextButton.hidden = false;
  nextButton.focus();
}

function showResults() {
  quizElement.hidden = true;
  resultsElement.hidden = false;
  progressElement.textContent = "Complete";
  scoreElement.textContent = `${score} / ${questions.length}`;

  if (score === questions.length) {
    scoreMessageElement.textContent = "Perfect score! You're an NFL legend.";
  } else if (score >= 8) {
    scoreMessageElement.textContent = "Excellent! You know your NFL history.";
  } else if (score >= 5) {
    scoreMessageElement.textContent = "Nice work! You're a solid football fan.";
  } else {
    scoreMessageElement.textContent = "Good effort! Time for some more NFL history.";
  }
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  questions = shuffle(questions);
  resultsElement.hidden = true;
  quizElement.hidden = false;
  loadingElement.hidden = true;
  errorElement.hidden = true;
  renderQuestion();
}

nextButton.addEventListener("click", () => {
  currentQuestion += 1;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});

playAgainButton.addEventListener("click", startQuiz);

async function init() {
  await loadQuestions();
  if (questions.length === 10) {
    startQuiz();
  }
}

init();
