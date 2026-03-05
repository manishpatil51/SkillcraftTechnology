
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);

function formatTime(ms){
    let hours = Math.floor(ms / 3600000);
    let minutes = Math.floor((ms % 3600000) / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;

    return (
        String(hours).padStart(2,'0') + ":" +
        String(minutes).padStart(2,'0') + ":" +
        String(seconds).padStart(2,'0') + ":" +
        String(milliseconds).padStart(3,'0')
    );
}

function updateDisplay(){
    const currentTime = Date.now() - startTime + elapsedTime;
    display.textContent = formatTime(currentTime);
}

function start(){
    if(!running){
        startTime = Date.now();
        timerInterval = setInterval(updateDisplay, 10);
        running = true;
    }
}

function pause(){
    if(running){
        clearInterval(timerInterval);
        elapsedTime += Date.now() - startTime;
        running = false;
    }
}

function reset(){
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    running = false;
    display.textContent = "00:00:00:000";
    laps.innerHTML = "";
}

function lap(){
    if(running){
        const lapTime = display.textContent;
        const li = document.createElement("li");
        li.textContent = "Lap " + (laps.children.length + 1) + " → " + lapTime;
        laps.appendChild(li);
    }
}
