// Pengaturan nama, label, durasi, dan judul setiap mode timer.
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

const CYCLE_LENGTH = 4;
const TIMER_UPDATE_INTERVAL = 250;

// Ambil elemen HTML yang akan diperbarui atau digunakan sebagai tombol.
const timerElement = document.getElementById("timer");
const timerModeElement = document.getElementById("timer-mode");
const statusElement = document.getElementById("status");
const sessionCountElement = document.getElementById("session-count");
const sessionCycleElement = document.getElementById("session-cycle");
const titleElement = document.getElementById("page-title");
const startLabelElement = document.getElementById("start-label");

const modeButtons = document.querySelectorAll(".mode-button");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const skipButton = document.getElementById("skip");

// Data yang berubah saat aplikasi digunakan.
let currentMode = "focus";
let secondsRemaining = MODES[currentMode].duration;
let timerIntervalId = null;
let timerEndsAt = null;
let completedFocusSessions = 0;
let isPaused = false;

// Ubah jumlah detik menjadi teks menit:detik, misalnya 125 menjadi "02:05".
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// Perbarui teks, tombol, dan indikator progres agar sesuai dengan data aplikasi.
function updateDisplay() {
  const mode = MODES[currentMode];
  const elapsedSeconds = mode.duration - secondsRemaining;
  const progressPercent = (elapsedSeconds / mode.duration) * 100;
  const cycleNumber = (completedFocusSessions % CYCLE_LENGTH) + 1;

  timerElement.textContent = formatTime(secondsRemaining);
  timerModeElement.textContent = mode.label.toUpperCase();
  titleElement.textContent = mode.title;
  sessionCountElement.textContent = completedFocusSessions;
  sessionCycleElement.textContent = `Siklus ${cycleNumber} dari ${CYCLE_LENGTH}`;
  document.body.dataset.mode = currentMode;
  document.documentElement.style.setProperty("--progress", `${progressPercent}%`);

  modeButtons.forEach((button) => {
    const isSelected = button.dataset.mode === currentMode;

    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  if (isPaused) {
    startLabelElement.textContent = "Lanjutkan";
  } else {
    const activityName = currentMode === "focus" ? "fokus" : "istirahat";
    startLabelElement.textContent = `Mulai ${activityName}`;
  }

  startButton.disabled = timerIntervalId !== null;
  pauseButton.disabled = timerIntervalId === null;
}

// Hentikan interval timer dan kosongkan data waktu berakhir.
function stopTimer() {
  window.clearInterval(timerIntervalId);
  timerIntervalId = null;
  timerEndsAt = null;
  isPaused = false;
}

// Pilih mode baru, atur ulang durasinya, lalu tampilkan pesan.
function setMode(modeName, statusMessage) {
  stopTimer();
  currentMode = modeName;
  secondsRemaining = MODES[currentMode].duration;
  statusElement.textContent = statusMessage;
  updateDisplay();
}

// Tentukan sesi setelah sesi sekarang selesai atau dilewati.
function getNextMode() {
  if (currentMode !== "focus") {
    return "focus";
  }

  const isLongBreakDue =
    completedFocusSessions > 0 &&
    completedFocusSessions % CYCLE_LENGTH === 0;

  return isLongBreakDue ? "longBreak" : "shortBreak";
}

// Pindah otomatis ke mode berikutnya setelah hitung mundur mencapai nol.
function finishSession() {
  const finishedMode = currentMode;
  stopTimer();
  secondsRemaining = 0;

  if (finishedMode === "focus") {
    completedFocusSessions++;
  }

  const nextMode = getNextMode();
  let statusMessage;

  if (finishedMode === "focus" && nextMode === "longBreak") {
    statusMessage = "Sesi fokus selesai. Saatnya istirahat panjang.";
  } else if (finishedMode === "focus") {
    statusMessage = "Sesi fokus selesai. Saatnya istirahat.";
  } else {
    statusMessage = "Waktu istirahat selesai. Siap fokus lagi?";
  }

  setMode(nextMode, statusMessage);
}

// Hitung sisa waktu dari waktu berakhir agar timer tidak melambat saat halaman sibuk.
function updateCountdown() {
  secondsRemaining = Math.max(0, Math.ceil((timerEndsAt - Date.now()) / 1000));

  if (secondsRemaining === 0) {
    finishSession();
    return;
  }

  updateDisplay();
}

function startTimer() {
  if (timerIntervalId !== null) {
    return;
  }

  timerEndsAt = Date.now() + secondsRemaining * 1000;
  isPaused = false;

  if (currentMode === "focus") {
    statusElement.textContent = "Sedang fokus. Kamu pasti bisa.";
  } else {
    statusElement.textContent = "Nikmati waktu istirahatmu.";
  }

  timerIntervalId = window.setInterval(updateCountdown, TIMER_UPDATE_INTERVAL);
  updateDisplay();
}

function pauseTimer() {
  if (timerIntervalId === null) {
    return;
  }

  secondsRemaining = Math.max(0, Math.ceil((timerEndsAt - Date.now()) / 1000));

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
  let statusMessage;

  if (skippedMode === "focus") {
    statusMessage = "Sesi dilewati. Silakan mulai istirahat.";
  } else {
    statusMessage = "Istirahat dilewati. Silakan mulai fokus.";
  }

  setMode(nextMode, statusMessage);
}

// Hubungkan tombol mode dengan fungsi untuk memilih mode tersebut.
modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.mode;

    if (selectedMode !== currentMode) {
      const selectedModeLabel = MODES[selectedMode].label;
      setMode(selectedMode, `${selectedModeLabel} dipilih.`);
    }
  });
});

// Hubungkan tombol kontrol dengan fungsi timer.
startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
skipButton.addEventListener("click", skipSession);

// Tampilkan keadaan awal saat halaman selesai dimuat.
updateDisplay();
