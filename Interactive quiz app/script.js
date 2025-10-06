const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Markup Language"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
    answer: 1
  },
  {
    question: "Which language is used for scripting on web pages?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.innerText = current.question;
  optionsEl.innerHTML = "";
  current.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.innerText = option;
    li.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(li);
  });
}

function selectAnswer(index) {
  const current = quizData[currentQuestion];
  if(index === current.answer) score++;
  Array.from(optionsEl.children).forEach(li => li.style.pointerEvents = "none");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if(currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quiz.style.display = "none";
  resultEl.classList.remove("hide");
  resultEl.innerText = `You scored ${score} out of ${quizData.length}!`;
}

// Initialize quiz
loadQuestion();
