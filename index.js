let homeScore = 0;
let awayScore = 0;
let history = [];

// Timer variables
let timeLeft = 12 * 60;
let timerId = null;

const homeDisplay = document.getElementById('home-score');
const awayDisplay = document.getElementById('away-score');
const timerDisplay = document.getElementById('timer');

// update score logic
function changeScore(team, amount){
    // save current stat to history before changing
    history.push({home: homeScore, away: awayScore});
    
    if (team === 'home'){
        homeScore = Math.max(0, homeScore + amount);
        homeDisplay.textContent = homeScore;
    } else {
        awayScore = Math.max(0, awayScore + amount);
        awayDisplay.textContent = awayScore;
    }
}

function undo(){
    if(history.length > 0) {
        const lastState = history.pop();
        homeScore = lastState.home;
        awayScore = lastState.away;
        homeDisplay.textContent = homeScore;
        awayDisplay.textContent = awayScore;
    } else {
        alert("No actions to undo!");
    }
}

function updateTimerDisplay(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}


function startTimer() {
    if(timerId) return;
    
    timerId = setInterval(() => {
        if(timeLeft > 0){
            timeLeft--;
            updateTimerDisplay();
        } else {
            stopTimer();
            alert("End of Period!");
        }
    }, 1000);
}

function stopTimer(){
    clearInterval(timerId);
    timerId = null;
}

function resetGame() {
    const confirmation = confirm("Are you sure you want to reset the enter game? This cannot be undone.");
    
    if(confirmation){
        homeScore = 0;
        awayScore = 0; 
        timeLeft = 12 * 60;
        history = [];
        homeDisplay.textContent = 0;
        awayDisplay.textContent = 0;
        updateTimerDisplay();
        stopTimer();
    }
}