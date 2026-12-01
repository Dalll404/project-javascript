// Durasi setiap mode ditulis dalam detik.
const durations = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const modeNames = {
  focus: "Waktu fokus",
  shortBreak: "Istirahat singkat",
  longBreak: "Istirahat panjang",
};

const modeButtons = document.querySelectorAll(".mode-button");
const timerElement = document.getElementById("timer");
const timerModeElement = document.getElementById("timer-mode");
const statusElement = document.getElementById("status");
const sessionCountElement = document.getElementById("session-count");
const sessionCycleElement = document.getElementById("session-cycle");
const titleElement = document.getElementById("page-title");
const startLabelElement = document.getElementById("start-label");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const skipButton = document.getElementById("skip");

let currentMode = "focus";
let secondsRemaining = durations[currentMode];
let completedFocusSessions = 0;
let timerInterval = null;
let isPaused = false;

// Ubah detik menjadi format menit:detik.
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Tampilkan data timer yang terbaru di halaman.
function updateDisplay() {
  const activityName = currentMode === "focus" ? "fokus" : "istirahat";
  const cycleNumber = (completedFocusSessions % 4) + 1;

  timerElement.textContent = formatTime(secondsRemaining);
  timerModeElement.textContent = modeNames[currentMode].toUpperCase();
  titleElement.textContent =
    currentMode === "focus" ? "Waktunya fokus." : "Saatnya istirahat.";
  sessionCountElement.textContent = completedFocusSessions;
  sessionCycleElement.textContent = `Siklus ${cycleNumber} dari 4`;
  document.body.dataset.mode = currentMode;
  startLabelElement.textContent = isPaused
    ? "Lanjutkan"
    : `Mulai ${activityName}`;

  modeButtons.forEach((button) => {
    const isSelected = button.dataset.mode === currentMode;

    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", isSelected);
  });

  startButton.disabled = timerInterval !== null;
  pauseButton.disabled = timerInterval === null;
}

// Hentikan hitung mundur yang sedang berjalan.
function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

// Pilih mode, atur waktunya, lalu perbarui halaman.
function setMode(mode, message) {
  stopTimer();
  currentMode = mode;
  secondsRemaining = durations[currentMode];
  isPaused = false;
  statusElement.textContent = message;
  updateDisplay();
}

// Tentukan mode berikutnya setelah timer selesai atau dilewati.
function getNextMode() {
  if (currentMode !== "focus") {
    return "focus";
  }

  if (completedFocusSessions > 0 && completedFocusSessions % 4 === 0) {
    return "longBreak";
  }

  return "shortBreak";
}

// Selesaikan sesi dan otomatis pindah ke sesi berikutnya.
function finishSession() {
  stopTimer();

  if (currentMode === "focus") {
    completedFocusSessions++;
  }

  const nextMode = getNextMode();
  const message =
    currentMode === "focus"
      ? "Sesi fokus selesai. Saatnya istirahat."
      : "Waktu istirahat selesai. Siap fokus lagi?";

  setMode(nextMode, message);
}

function startTimer() {
  if (timerInterval !== null) {
    return;
  }

  isPaused = false;
  statusElement.textContent =
    currentMode === "focus"
      ? "Sedang fokus. Kamu pasti bisa."
      : "Nikmati waktu istirahatmu.";

  // Kurangi satu detik setiap kali interval berjalan.
  timerInterval = setInterval(() => {
    secondsRemaining--;

    if (secondsRemaining <= 0) {
      secondsRemaining = 0;
      finishSession();
    } else {
      updateDisplay();
    }
  }, 1000);

  updateDisplay();
}

function pauseTimer() {
  if (timerInterval === null) {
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
  const nextMode = getNextMode();
  const message =
    currentMode === "focus"
      ? "Sesi dilewati. Silakan mulai istirahat."
      : "Istirahat dilewati. Silakan mulai fokus.";

  setMode(nextMode, message);
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.mode;

    if (selectedMode !== currentMode) {
      setMode(selectedMode, `${modeNames[selectedMode]} dipilih.`);
    }
  });
});

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
skipButton.addEventListener("click", skipSession);

updateDisplay();
