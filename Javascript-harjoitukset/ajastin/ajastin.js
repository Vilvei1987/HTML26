const DURATION_MS = 3000;

const showBtn = document.getElementById("showBtn");
const closeBtn = document.getElementById("closeBtn");
const progressWrapper = document.querySelector(".progress-wrapper");
const progressBar = document.getElementById("progressBar");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
const timeLeftEl = document.getElementById("timeLeft");

let timeoutId = null;
let rafId = null;
let endTime = 0;

function clearTimers() {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function setProgress(percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  progressBar.style.width = `${clamped}%`;
  progressWrapper.setAttribute("aria-valuenow", Math.round(clamped));
}

function hideNotification(reason = "closed") {
  clearTimers();
  setProgress(0);
  closeBtn.disabled = true;
  resultBox.classList.remove("active");
  timeLeftEl.textContent = "";

  if (reason === "expired") {
    resultText.textContent = "Ilmoitus sulkeutui automaattisesti (3 s).";
  } else {
    resultText.textContent = "Ilmoitus suljettu.";
  }
}

function updateProgressLoop() {
  const remainingMs = Math.max(0, endTime - performance.now());
  const ratio = remainingMs / DURATION_MS;

  setProgress(ratio * 100);
  timeLeftEl.textContent = `${(remainingMs / 1000).toFixed(1)} s`;

  if (remainingMs > 0) {
    rafId = requestAnimationFrame(updateProgressLoop);
  }
}

function showNotification() {
  // Peru mahdollinen aiempi ajastus ja päivityssilmukka
  clearTimers();

  const now = performance.now();
  endTime = now + DURATION_MS;

  closeBtn.disabled = false;
  resultBox.classList.add("active");
  resultText.textContent = "Ilmoitus: toiminto käynnistetty!";
  setProgress(100);
  timeLeftEl.textContent = "3.0 s";

  timeoutId = setTimeout(() => {
    hideNotification("expired");
  }, DURATION_MS);

  rafId = requestAnimationFrame(updateProgressLoop);
}

showBtn.addEventListener("click", showNotification);
closeBtn.addEventListener("click", () => hideNotification("closed"));