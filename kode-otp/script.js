const otpForm = document.getElementById("otp-form");
const otpInputs = Array.from(document.querySelectorAll(".otp-input"));
const generateButton = document.getElementById("generate");
const buttonLabel = generateButton.querySelector(".button-label");
const copyButton = document.getElementById("copy");
const copyLabel = copyButton.querySelector(".copy-label");
const status = document.getElementById("otp-status");

otpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  generateOTP();
});

otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    input.classList.toggle("is-filled", Boolean(input.value));
    updateCopyState();

    if (input.value && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      otpInputs[index - 1].focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      otpInputs[index - 1].focus();
    }

    if (event.key === "ArrowRight" && index < otpInputs.length - 1) {
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener("paste", (event) => {
    event.preventDefault();
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, otpInputs.length - index);

    digits.split("").forEach((digit, offset) => {
      otpInputs[index + offset].value = digit;
      otpInputs[index + offset].classList.add("is-filled");
    });

    const nextIndex = Math.min(index + digits.length, otpInputs.length - 1);
    otpInputs[nextIndex].focus();
    updateCopyState();
  });
});

copyButton.addEventListener("click", async () => {
  const otp = otpInputs.map((input) => input.value).join("");
  if (otp.length !== otpInputs.length) return;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(otp);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = otp;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      const copied = document.execCommand("copy");
      textArea.remove();
      if (!copied) throw new Error("Clipboard copy was rejected");
    }
    copyLabel.textContent = "Tersalin";
    status.textContent = "Kode berhasil disalin.";
    status.classList.add("success");

    window.setTimeout(() => {
      copyLabel.textContent = "Salin";
    }, 1600);
  } catch {
    status.textContent = "Gagal menyalin kode.";
    status.classList.remove("success");
  }
});

function generateOTP() {
  const otp = Array.from(
    { length: otpInputs.length },
    () => Math.floor(Math.random() * 10).toString()
  );

  generateButton.disabled = true;
  generateButton.classList.add("is-loading");
  buttonLabel.textContent = "Membuat...";
  status.textContent = "";
  status.classList.remove("success");
  copyButton.disabled = true;
  copyLabel.textContent = "Salin";

  window.setTimeout(() => {
    otp.forEach((digit, index) => {
      otpInputs[index].value = digit;
      otpInputs[index].classList.remove("animated");
      otpInputs[index].classList.add("is-filled");
      void otpInputs[index].offsetWidth;
      otpInputs[index].classList.add("animated");
    });

    generateButton.disabled = false;
    generateButton.classList.remove("is-loading");
    buttonLabel.textContent = "Buat kode baru";
    status.textContent = `Kode OTP ${otp.join("")} berhasil dibuat.`;
    status.classList.add("success");
    updateCopyState();
    otpInputs[0].focus();

    window.setTimeout(() => {
      otpInputs.forEach((input) => input.classList.remove("animated"));
    }, 400);
  }, 700);
}

function updateCopyState() {
  const complete = otpInputs.every((input) => /^\d$/.test(input.value));
  copyButton.disabled = !complete;
}
