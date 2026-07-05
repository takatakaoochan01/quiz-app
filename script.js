const quizData = [
  {
    question: "1年は何日ですか？（平年）",
    choices: ["360日", "365日", "370日", "375日"],
    answerIndex: 1
  },
  {
    question: "水の化学式として正しいものはどれですか？",
    choices: ["CO2", "NaCl", "H2O", "O2"],
    answerIndex: 2
  },
  {
    question: "1週間は何日ですか？",
    choices: ["5日", "6日", "7日", "8日"],
    answerIndex: 2
  },
  {
    question: "日本の首都はどこですか？",
    choices: ["大阪", "京都", "名古屋", "東京"],
    answerIndex: 3
  },
  {
    question: "交通信号機で「止まれ」を表す色は何色ですか？",
    choices: ["青", "黄", "赤", "緑"],
    answerIndex: 2
  },
  {
    question: "世界で最も面積が大きい大陸はどこですか？",
    choices: ["アフリカ", "アジア", "ヨーロッパ", "南極"],
    answerIndex: 1
  },
  {
    question: "人間の心臓は体のどちら側に多く位置していますか？",
    choices: ["右", "左", "中央", "上部"],
    answerIndex: 1
  },
  {
    question: "光の三原色に含まれないものはどれですか？",
    choices: ["赤", "緑", "青", "黄"],
    answerIndex: 3
  },
  {
    question: "1メートルは何センチメートルですか？",
    choices: ["10cm", "100cm", "1000cm", "10000cm"],
    answerIndex: 1
  },
  {
    question: "日本の国花としてよく知られる花はどれですか？",
    choices: ["チューリップ", "ひまわり", "桜", "バラ"],
    answerIndex: 2
  }
];

let currentIndex = 0;
let score = 0;
let answerLog = [];

const questionNumberEl = document.getElementById("question-number");
const questionTotalEl = document.getElementById("question-total");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const scoreTextEl = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");
const logoEl = document.getElementById("logo");
const questionChartCanvas = document.getElementById("question-chart");

let questionChart = null;

Chart.register(ChartDataLabels);

function init() {
  currentIndex = 0;
  score = 0;
  answerLog = [];
  quizContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
  logoEl.classList.remove("laughing");
  questionTotalEl.textContent = quizData.length;
  renderQuestion();
}

function renderQuestion() {
  const current = quizData[currentIndex];

  questionNumberEl.textContent = currentIndex + 1;
  questionTextEl.textContent = current.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.disabled = true;

  choicesEl.innerHTML = "";
  current.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.addEventListener("click", () => selectAnswer(index));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const current = quizData[currentIndex];
  const choiceButtons = choicesEl.querySelectorAll(".choice-btn");

  choiceButtons.forEach((btn) => (btn.disabled = true));

  const isCorrect = selectedIndex === current.answerIndex;
  answerLog.push(isCorrect);

  if (isCorrect) {
    score++;
    choiceButtons[selectedIndex].classList.add("correct");
    feedbackEl.textContent = "正解！";
    feedbackEl.classList.add("correct");
  } else {
    choiceButtons[selectedIndex].classList.add("incorrect");
    choiceButtons[current.answerIndex].classList.add("correct");
    feedbackEl.textContent = "不正解...";
    feedbackEl.classList.add("incorrect");
  }

  nextBtn.disabled = false;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < quizData.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreTextEl.textContent = `${quizData.length}問中${score}問正解でした！`;
  scoreTextEl.classList.remove("perfect");

  if (score === quizData.length) {
    scoreTextEl.classList.add("perfect");
    scoreTextEl.textContent += "　全問正解、おめでとうございます！！";
    logoEl.classList.add("laughing");
  }

  renderQuestionChart();
}

function renderQuestionChart() {
  if (questionChart) {
    questionChart.destroy();
  }

  const labels = answerLog.map((_, index) => index + 1);
  const barColors = answerLog.map((isCorrect) => (isCorrect ? "#2ecc71" : "#e74c3c"));

  questionChart = new Chart(questionChartCanvas, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          data: answerLog.map(() => 1),
          backgroundColor: barColors,
          borderRadius: 4,
          maxBarThickness: 24,
          categoryPercentage: 0.7
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          display: false,
          beginAtZero: true,
          max: 1
        },
        x: {
          grid: { display: false },
          ticks: { color: "#888" }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => `${items[0].label}問目`,
            label: (item) => (answerLog[item.dataIndex] ? "正解" : "不正解")
          }
        },
        datalabels: {
          anchor: "end",
          align: "end",
          color: "#2f3b52",
          font: { weight: "bold" },
          formatter: (_, ctx) => (answerLog[ctx.dataIndex] ? "○" : "✕")
        }
      }
    }
  });
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", init);

init();
