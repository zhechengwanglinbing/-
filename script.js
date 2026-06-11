const form = document.querySelector("#scoreForm");
const nameInput = document.querySelector("#studentName");
const queryView = document.querySelector("#queryView");
const resultView = document.querySelector("#resultView");
const resultName = document.querySelector("#resultName");
const ticketNumber = document.querySelector("#ticketNumber");
const scoreValue = document.querySelector("#scoreValue");
const statusText = document.querySelector("#statusText");
const scoreBlock = document.querySelector(".score-block");
const listenScore = document.querySelector("#listenScore");
const readScore = document.querySelector("#readScore");
const writeScore = document.querySelector("#writeScore");
const modal = document.querySelector("#sceneModal");
const sceneCard = document.querySelector(".scene-card");
const sceneIcon = document.querySelector("#sceneIcon");
const modalTitle = document.querySelector("#modalTitle");
const modalMessage = document.querySelector("#modalMessage");
const closeModal = document.querySelector("#closeModal");
const modalAgain = document.querySelector("#modalAgain");
const backButton = document.querySelector("#backButton");

const PASS_LINE = 425;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeTicket() {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  return `${year}46${randomInt(10000000, 99999999)}`;
}

function makeSubscores(total) {
  const listening = Math.min(249, randomInt(0, Math.max(0, Math.round(total * 0.38))));
  const readingMax = Math.min(249, Math.max(0, total - listening));
  const reading = Math.min(readingMax, randomInt(0, readingMax));
  const writing = Math.max(0, total - listening - reading);
  return [listening, reading, writing];
}

function showResult(name, score) {
  const passed = score > PASS_LINE;
  const [listening, reading, writing] = makeSubscores(score);

  resultName.textContent = name;
  ticketNumber.textContent = makeTicket();
  scoreValue.textContent = score;
  listenScore.textContent = listening;
  readScore.textContent = reading;
  writeScore.textContent = writing;
  statusText.textContent = passed ? "恭喜通过" : "再接再厉";
  scoreBlock.classList.toggle("pass", passed);
  scoreBlock.classList.toggle("fail", !passed);

  queryView.classList.add("hidden");
  resultView.classList.remove("hidden");
  window.location.hash = "result";
  showScene(passed, name, score);
}

function showScene(passed, name, score) {
  sceneCard.classList.toggle("pass", passed);
  sceneCard.classList.toggle("fail", !passed);
  sceneIcon.textContent = passed ? "✓" : "↻";
  modalTitle.textContent = passed ? "恭喜通过" : "再接再厉";
  modalMessage.textContent = passed
    ? `${name} 同学，本次成绩 ${score} 分，已经越过 425 分通过线。今晚可以把快乐调成满格。`
    : `${name} 同学，本次成绩 ${score} 分，还差一点点。下一次把词汇和听力稳住，425 会向你招手。`;
  modal.classList.remove("hidden");

  if (passed) {
    launchConfetti();
  }
}

function launchConfetti() {
  const colors = ["#1d74d8", "#14b8a6", "#ffcf4a", "#ff6f61", "#1f9d63"];
  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${randomInt(4, 96)}vw`;
    piece.style.background = colors[randomInt(0, colors.length - 1)];
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    piece.style.transform = `rotate(${randomInt(0, 180)}deg)`;
    document.body.append(piece);
    setTimeout(() => piece.remove(), 2100);
  }
}

function reset() {
  modal.classList.add("hidden");
  resultView.classList.add("hidden");
  queryView.classList.remove("hidden");
  window.location.hash = "";
  nameInput.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    return;
  }
  showResult(name, randomInt(0, 750));
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modalAgain.addEventListener("click", reset);
backButton.addEventListener("click", reset);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});
