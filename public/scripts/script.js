const socket = io();
socket.on("game-update", () => location.reload());

/* --- Dodir: prvi dodir odabere karticu, drugi je pogađa --- */
const isTouch = window.matchMedia("(hover: none)").matches;
const statusEl = document.getElementById("status");
const statusText = statusEl ? statusEl.textContent : "";

function unpick() {
  document.querySelectorAll(".card.picked").forEach((c) => c.classList.remove("picked"));
  if (statusEl) statusEl.textContent = statusText;
}

if (isTouch) {
  document.addEventListener("click", (e) => {
    const card = e.target.closest("button.card");
    if (card && card.classList.contains("picked")) return; // drugi dodir: posalji formu

    unpick();
    if (card) {
      e.preventDefault();
      card.classList.add("picked");
      statusEl.textContent = `Dodirnite „${card.textContent}” još jednom za potvrdu.`;
    }
  });
}

/* --- Odbrojavanje: atribut je prazan kad nema tajmera ili je igra gotova --- */
const turnEndsAt = Number(document.body.dataset.turnEndsAt);
const timerEl = document.getElementById("timer");
const forceEndForm = document.getElementById("forceEndForm");
let intervalId;

function updateTimer() {
  const remaining = Math.max(0, Math.floor((turnEndsAt - Date.now()) / 1000));
  const min = Math.floor(remaining / 60);
  const sec = remaining % 60;
  timerEl.textContent = `${min}:${sec.toString().padStart(2, "0")}`;

  if (remaining <= 0) {
    clearInterval(intervalId);
    if (forceEndForm) forceEndForm.hidden = false;
  }
}

if (turnEndsAt && timerEl) {
  intervalId = setInterval(updateTimer, 1000);
  updateTimer();
}
