const body = document.body;
const pomoBtn = document.getElementById('pomodoro-btn');
const shortBtn = document.getElementById('short-break-btn');
const longBtn = document.getElementById('long-break-btn');
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const sessionCounter = document.getElementById('session-counter');

function setMode(mode) {
    // Stop timer when switching
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = 'Start';

    // Remove all mode classes
    body.classList.remove('pomo-mode', 'short-mode', 'long-mode');
    pomoBtn.classList.remove('active');
    shortBtn.classList.remove('active');
    longBtn.classList.remove('active');

    currentMode = mode;

    // Add selected mode
    if (mode === 'pomodoro') {
        body.classList.add('pomo-mode');
        pomoBtn.classList.add('active');

        currentTime = 25 * 60;

        startBtn.classList.remove(
            'text-pomo-blue',
            'text-pomo-green'
        );
        startBtn.classList.add('text-indigo-600');

    } else if (mode === 'short') {
        body.classList.add('short-mode');
        shortBtn.classList.add('active');

        currentTime = 5 * 60;

        startBtn.classList.remove(
            'text-pomo-red',
            'text-pomo-green',
            'text-indigo-600'
        );
        startBtn.classList.add('text-pomo-blue');

    } else if (mode === 'long') {
        body.classList.add('long-mode');
        longBtn.classList.add('active');

        currentTime = 15 * 60;

        startBtn.classList.remove(
            'text-pomo-red',
            'text-pomo-blue',
            'text-indigo-600'
        );
        startBtn.classList.add('text-pomo-green');
    }

    updateDisplay();
}

pomoBtn.addEventListener('click', () => setMode('pomodoro'));
shortBtn.addEventListener('click', () => setMode('short'));
longBtn.addEventListener('click', () => setMode('long'));
resetBtn.addEventListener('click', resetTimer);

// =======================
// TIMER LOGIC
// =======================

let timer;
let isRunning = false;
let currentTime = 25 * 60; // default = 25 minutes
let currentMode = 'pomodoro';
let currentSession = parseInt(localStorage.getItem("pomodoroSessionsCompleted")) || 0;
sessionCounter.textContent = currentSession;

// Update timer display
function updateDisplay() {
    const minutes = Math.floor(currentTime / 60);
    const seconds = currentTime % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Start timer
function startTimer() {
    if (isRunning) return;

    resetBtn.classList.remove('hidden');

    isRunning = true;
    startBtn.textContent = 'Pause';

    timer = setInterval(() => {
        currentTime--;

        updateDisplay();

        // Timer finished
        if (currentTime <= 0) {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = 'Start';


            if(currentMode === 'pomodoro'){
                currentSession++;
                localStorage.setItem("pomodoroSessionsCompleted",currentSession);
                sessionCounter.textContent = currentSession;
            }
            
            alert(`${currentMode} session complete!`);
        }
    }, 1000);
}

// Pause timer
function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = 'Start';
}

// Toggle start/pause
startBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});

// Reset timer
function resetTimer() {
    clearInterval(timer);
    isRunning = false;

    // Reset timer based on mode
    if (currentMode === 'pomodoro') {
        currentTime = 25 * 60;
    } else if (currentMode === 'short') {
        currentTime = 5 * 60;
    } else if (currentMode === 'long') {
        currentTime = 15 * 60;
    }

    updateDisplay();

    // Hide reset button again
    resetBtn.classList.add('hidden');

    // Reset start button text
    startBtn.textContent = 'START';
}