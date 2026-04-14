const timerEl = document.querySelector(".timer");
const startBtn = document.querySelector(".start");
const pauseBtn = document.querySelector(".pause");
const resetBtn = document.querySelector(".reset");

let time = 25 * 60;
let interval = null;

function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    timerEl.textContent =
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

startBtn.addEventListener("click", function () {
    if (interval !== null) return;

    interval = setInterval(function () {
        if (time > 0) { 
            time--;
            updateTimer();
        } else {
            clearInterval(interval);
            interval = null;
        }
    }, 1000);
});

pauseBtn.addEventListener("click", function () {
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener("click", function () {
    clearInterval(interval);
    interval = null;
    time = 25 * 60;
    updateTimer();
});

updateTimer();
