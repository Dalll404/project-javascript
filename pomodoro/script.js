const fokus = document.getElementById("timer-fokus");
const istirahat = document.getElementById("istirahat");
const timer = document.getElementById("timer-rehat");
const mulai = document.querySelector(".mulai");
const jeda = document.querySelector(".jeda");
const reset = document.querySelector(".reset");

let waktuTersisa = 1500;
let intervalTimer = null;
if(intervalTimer !== null) {
  clearInterval(intervalTimer);
  intervalTimer = null;
}

mulai.addEventListener("click", () => {
  if(intervalTimer !== null) return
  intervalTimer = setInterval(() => {
    waktuTersisa--;

    const menit = Math.floor(waktuTersisa / 60);
    const detik = waktuTersisa % 60;

    fokus.textContent =
      menit.toString().padStart(2, "0") +
      " : " +
      detik.toString().padStart(2, "0");
  }, 1000);
});

jeda.addEventListener("click", () => {
  console.log("waktu di jeda");
});
