let currentOperation = '';
let currentProblem = {};
let score = 0;
let timeLeft = 30;
let gameTimer = null;

function startGame(operation) {
    currentOperation = operation;
    const operationNames = {
        'addition': '➕ Addition',
        'subtraction': '➖ Subtraction', 
        'multiplication': '✖️ Multiplication',
        'division': '➗ Division'
    };
    document.getElementById('selected-operation').textContent = operationNames[operation];
    document.getElementById('custom-timer').style.display = 'none';
    showScreen('timer-screen');
}

function startGameWithTimer(seconds) {
    score = 0;
    timeLeft = seconds;
    updateScore();
    if (seconds > 0) {
        updateTimer();
        document.querySelector('.timer').style.display = 'block';
        startTimer();
    } else {
        document.querySelector('.timer').style.display = 'none';
    }
    showScreen('game-screen');
    generateProblem();
}

function goHome() {
    clearInterval(gameTimer);
    showScreen('home-screen');
    document.getElementById('answer-input').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('next-btn').style.display = 'none';
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function generateProblem() {
    let num1, num2, answer;
    
    switch(currentOperation) {
        case 'addition':
            num1 = Math.floor(Math.random() * 21);
            num2 = Math.floor(Math.random() * 21);
            answer = num1 + num2;
            currentProblem = {
                display: `${num1} + ${num2} = ?`,
                answer: answer
            };
            break;
            
        case 'subtraction':
            num1 = Math.floor(Math.random() * 21);
            num2 = Math.floor(Math.random() * (num1 + 1));
            answer = num1 - num2;
            currentProblem = {
                display: `${num1} - ${num2} = ?`,
                answer: answer
            };
            break;
            
        case 'multiplication':
            num1 = Math.floor(Math.random() * 11);
            num2 = Math.floor(Math.random() * 11);
            answer = num1 * num2;
            currentProblem = {
                display: `${num1} × ${num2} = ?`,
                answer: answer
            };
            break;
            
        case 'division':
            num2 = Math.floor(Math.random() * 10) + 1;
            answer = Math.floor(Math.random() * 11);
            num1 = num2 * answer;
            currentProblem = {
                display: `${num1} ÷ ${num2} = ?`,
                answer: answer
            };
            break;
    }
    
    document.getElementById('problem').textContent = currentProblem.display;
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('next-btn').style.display = 'none';
}

function checkAnswer() {
    const userAnswer = parseInt(document.getElementById('answer-input').value);
    const feedback = document.getElementById('feedback');
    
    if (isNaN(userAnswer)) {
        feedback.textContent = 'Please enter a number!';
        feedback.className = 'feedback incorrect';
        return;
    }
    
    if (userAnswer === currentProblem.answer) {
        feedback.textContent = '✅ Correct!';
        feedback.className = 'feedback correct';
        score += 1;
        updateScore();
        showCelebration();
    } else {
        feedback.textContent = `❌ Wrong! Hint: ${currentProblem.answer}`;
        feedback.className = 'feedback incorrect';
    }
    
    setTimeout(() => {
        generateProblem();
    }, 1500);
}

function nextProblem() {
    generateProblem();
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateTimer() {
    document.getElementById('timer').textContent = timeLeft;
}

function startTimer() {
    if (timeLeft > 0) {
        gameTimer = setInterval(() => {
            timeLeft--;
            updateTimer();
            
            if (timeLeft <= 0) {
                endGame();
            }
        }, 1000);
    }
}

function endGame() {
    clearInterval(gameTimer);
    document.getElementById('final-score').textContent = score;
    showScreen('final-score-screen');
}

function showCelebration() {
    const celebration = document.getElementById('celebration');
    celebration.classList.add('show');
    
    setTimeout(() => {
        celebration.classList.remove('show');
    }, 1500);
}

// Allow Enter key to submit answer
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('answer-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            if (document.getElementById('next-btn').style.display === 'none') {
                checkAnswer();
            } else {
                nextProblem();
            }
        }
    });
});

// Add some fun sound effects (optional - requires audio files)
function showCustomTimer() {
    document.getElementById('custom-timer').style.display = 'flex';
}

function startCustomTimer() {
    const customSeconds = parseInt(document.getElementById('custom-seconds').value);
    if (customSeconds && customSeconds >= 10 && customSeconds <= 3600) {
        startGameWithTimer(customSeconds);
    } else {
        alert('Please enter a time between 10 and 3600 seconds');
    }
}

function finishGame() {
    endGame();
}

function playSound(type) {
    // You can add audio files and uncomment this section
    // const audio = new Audio(`sounds/${type}.mp3`);
    // audio.play().catch(e => console.log('Audio play failed:', e));
}