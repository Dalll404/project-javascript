const MODES = {
  focus: {
    label: "Waktu fokus",
    duration: 25 * 60,
    title: "Waktunya fokus.",
  },
  shortBreak: {
    label: "Istirahat singkat",
    duration: 5 * 60,
    title: "Ambil jeda.",
  },
  longBreak: {
    label: "Istirahat panjang",
    duration: 15 * 60,
    title: "Kamu pantas beristirahat.",
  },
};

const timerElement = document.getElementById("timer");
const timerModeElement = document.getElementById("timer-mode");
const statusElement = document.getElementById("status");
const sessionCountElement = document.getElementById("session-count");
const sessionCycleElement = document.getElementById("session-cycle");
const titleElement = document.getElementById("page-title");
const modeButtons = document.querySelectorAll(".mode-button");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const skipButton = document.getElementById("skip");
const startLabelElement = document.getElementById("start-label");

let currentMode = "focus";
let secondsRemaining = MODES[currentMode].duration;
let intervalId = null;
let endTime = null;
let completedFocusSessions = 0;
let isPaused = false;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function updateDisplay() {
  const mode = MODES[currentMode];
  const elapsed = mode.duration - secondsRemaining;
  const progress = (elapsed / mode.duration) * 100;
  const cyclePosition = (completedFocusSessions % 4) + 1;

  timerElement.textContent = formatTime(secondsRemaining);
  timerModeElement.textContent = mode.label.toUpperCase();
  titleElement.textContent = mode.title;
  sessionCountElement.textContent = completedFocusSessions;
  sessionCycleElement.textContent = `Siklus ${cyclePosition} dari 4`;
  document.body.dataset.mode = currentMode;
  document.documentElement.style.setProperty("--progress", `${progress}%`);

  modeButtons.forEach((button) => {
    const isActive = button.dataset.mode === currentMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  startLabelElement.textContent = isPaused
    ? "Lanjutkan"
    : `Mulai ${currentMode === "focus" ? "fokus" : "istirahat"}`;
  startButton.disabled = intervalId !== null;
  pauseButton.disabled = intervalId === null;
}

function stopTimer() {
  window.clearInterval(intervalId);
  intervalId = null;
  endTime = null;
  isPaused = false;
}

function setMode(modeName, message) {
  stopTimer();
  currentMode = modeName;
  secondsRemaining = MODES[currentMode].duration;
  statusElement.textContent = message;
  updateDisplay();
}

function getNextMode() {
  if (currentMode === "focus") {
    return completedFocusSessions > 0 && completedFocusSessions % 4 === 0
      ? "longBreak"
      : "shortBreak";
  }

  return "focus";
}

function finishSession() {
  const finishedMode = currentMode;
  stopTimer();
  secondsRemaining = 0;

  if (finishedMode === "focus") {
    completedFocusSessions++;
  }

  const nextMode = getNextMode();
  const message =
    finishedMode === "focus"
      ? nextMode === "longBreak"
        ? "Sesi fokus selesai. Saatnya istirahat panjang."
        : "Sesi fokus selesai. Saatnya istirahat."
      : "Waktu istirahat selesai. Siap fokus lagi?";

  setMode(nextMode, message);
}

function updateCountdown() {
  secondsRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

  if (secondsRemaining === 0) {
    finishSession();
    return;
  }

  updateDisplay();
}

function startTimer() {
  if (intervalId !== null) {
    return;
  }

  endTime = Date.now() + secondsRemaining * 1000;
  isPaused = false;
  statusElement.textContent =
    currentMode === "focus"
      ? "Sedang fokus. Kamu pasti bisa."
      : "Nikmati waktu istirahatmu.";
  intervalId = window.setInterval(updateCountdown, 250);
  updateDisplay();
}

function pauseTimer() {
  if (intervalId === null) {
    return;
  }

  secondsRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

  if (secondsRemaining === 0) {
    finishSession();
    return;
  }

  stopTimer();
  isPaused = true;
  statusElement.textContent = "Timer dijeda. Lanjutkan saat kamu siap.";
  updateDisplay();
}

function resetTimer() {
  setMode(currentMode, "Timer direset. Siap untuk mulai?");
}

function skipSession() {
  const skippedMode = currentMode;
  const nextMode = getNextMode();
  const message =
    skippedMode === "focus"
      ? "Sesi dilewati. Silakan mulai istirahat."
      : "Istirahat dilewati. Silakan mulai fokus.";

  setMode(nextMode, message);
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.mode;

    if (selectedMode !== currentMode) {
      setMode(selectedMode, `${MODES[selectedMode].label} dipilih.`);
    }
  });
});

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
skipButton.addEventListener("click", skipSession);

updateDisplay();
