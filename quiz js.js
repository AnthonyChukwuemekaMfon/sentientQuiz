const questions = [
  {
    question: "What is Sentient’s main mission?",
    options: [
      "Build corporate AGI",
      "Build open, community-built AGI",
      "Create private AI tools",
      "Work with existing AGI firms"
    ],
    correct: 1
  },
  {
    question: "Why does Sentient believe closed-source AGI is dangerous?",
    options: [
      "It’s too expensive",
      "It concentrates power in a few hands",
      "It’s too slow",
      "It’s inefficient"
    ],
    correct: 1
  },
  {
    question: "What does 'Loyal AI' mean in Sentient’s philosophy?",
    options: [
      "AI that obeys any user",
      "AI loyal to corporations",
      "AI that serves and aligns with humanity",
      "AI without rules"
    ],
    correct: 2
  },
  {
    question: "What organizations does Sentient aim to compete with?",
    options: [
      "OpenAI, Google, Anthropic",
      "Facebook, Tesla",
      "NASA, IBM",
      "None"
    ],
    correct: 0
  },
  {
    question: "What kind of models does Sentient want to build?",
    options: [
      "Closed-source models",
      "Community-owned and open models",
      "Profit-based models",
      "Military models"
    ],
    correct: 1
  },
  {
    question: "What is the core threat of closed AGI development?",
    options: [
      "Too much transparency",
      "Lack of innovation",
      "Concentration of power and secrecy",
      "Public collaboration"
    ],
    correct: 2
  },
  {
    question: "What is Sentient’s approach to AGI architecture?",
    options: [
      "One massive model",
      "Network of specialized intelligences",
      "Simple chatbots",
      "None of the above"
    ],
    correct: 1
  },
  {
    question: "What is meant by 'community-aligned AI'?",
    options: [
      "AI that mirrors corporate goals",
      "AI that reflects values and needs of its community",
      "AI that has no alignment",
      "AI that ignores ethics"
    ],
    correct: 1
  },
  {
    question: "What value does Sentient prioritize in AI development?",
    options: [
      "Transparency and openness",
      "Profit and speed",
      "Control and secrecy",
      "Exclusivity"
    ],
    correct: 0
  },
  {
    question: "Ultimately, Sentient wants AGI to be loyal to whom?",
    options: [
      "Governments",
      "Corporations",
      "Humanity",
      "Investors"
    ],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const startContainer = document.getElementById("start-container");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  resetState();
  const current = questions[currentQuestionIndex];
  questionContainer.textContent = `${currentQuestionIndex + 1}. ${current.question}`;
  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  optionsContainer.innerHTML = "";
}

function selectAnswer(selectedIndex) {
  const current = questions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === current.correct) {
      btn.classList.add("correct");
    } else if (index === selectedIndex && index !== current.correct) {
      btn.classList.add("wrong");
    }
  });
  if (selectedIndex === current.correct) {
    score++;
  }
  nextBtn.style.display = "block";
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreDisplay.textContent = `${score} / ${questions.length}`;
}

function restartQuiz() {
  resultContainer.classList.add("hidden");
  startContainer.classList.remove("hidden");
}
