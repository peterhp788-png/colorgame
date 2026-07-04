// Game State Variables
let score = 0;
let level = 1;
let timer = 60;
let correctClicks = 0;
let gameActive = false;
let balloonInterval;
let timerInterval;
let targetColorFrench = "";
let targetColorEnglish = "";

// DOM Elements
const levelDisplay = document.getElementById("level");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const instructionDisplay = document.getElementById("instruction");
const gameArea = document.getElementById("game-area");
const endScreen = document.getElementById("end-screen");
const finalScoreDisplay = document.getElementById("final-score");
const correctClicksDisplay = document.getElementById("correct-clicks");
const replayButton = document.getElementById("replay-button");

// Game Configuration
const colors = [
    { english: "red", french: "ROUGE", class: "rouge" },
    { english: "blue", french: "BLEU", class: "bleu" },
    { english: "yellow", french: "JAUNE", class: "jaune" },
    { english: "green", french: "VERT", class: "vert" },
    { english: "orange", french: "ORANGE", class: "orange" },
    { english: "purple", french: "VIOLET", class: "violet" },
    { english: "pink", french: "ROSE", class: "rose" },
    { english: "black", french: "NOIR", class: "noir" },
    { english: "white", french: "BLANC", class: "blanc" }
];

const encouragementMessages = ["Bravo !", "Excellent !", "Bien joué !"];
const errorMessage = "Essaie encore !";

// Sound Effects (placeholders - actual audio files would be loaded here)
const popSound = new Audio("assets/sounds/correct.wave"); // You'd need to create this file
const errorSound = new Audio("assets/sounds/pop.wave"); // You'd need to create this file

// --- Game Initialization ---
function initGame() {
    score = 0;
    level = 1;
    timer = 60;
    correctClicks = 0;
    gameActive = true;

    // Clear any existing balloons
    gameArea.innerHTML = "";
    endScreen.style.display = "none";

    updateDisplay();
    setNewTargetColor();
    startGameLoop();
}

// --- Game Loop and Balloon Management ---
function startGameLoop() {
    // Clear previous intervals if any
    clearInterval(balloonInterval);
    clearInterval(timerInterval);

    // Set balloon creation interval based on level
    let balloonCreationSpeed = 1500 - (level - 1) * 100; // Faster for higher levels
    if (balloonCreationSpeed < 500) balloonCreationSpeed = 500; // Minimum speed

    balloonInterval = setInterval(createBalloon, balloonCreationSpeed);
    timerInterval = setInterval(updateTimer, 1000);
}

function createBalloon() {
    if (!gameActive) return;

    const balloon = document.createElement("div");
    balloon.classList.add("balloon");

    // Assign a random color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.classList.add(randomColor.class);
    balloon.dataset.colorEnglish = randomColor.english; // Store English name for logic
    balloon.dataset.colorFrench = randomColor.french; // Store French name for display (optional)

    // Add French color name inside the balloon for visual learning
    balloon.textContent = randomColor.french;

    // Random horizontal position
    const gameAreaWidth = gameArea.offsetWidth;
    const balloonWidth = 80; // Defined in CSS
    const randomLeft = Math.random() * (gameAreaWidth - balloonWidth);
    balloon.style.left = `${randomLeft}px`;

    // Set animation duration based on level (faster for higher levels)
    let floatDuration = 10 - (level - 1) * 0.5; // Shorter duration for higher levels
    if (floatDuration < 4) floatDuration = 4; // Minimum duration
    balloon.style.animationDuration = `${floatDuration}s`;

    // Add click listener
    balloon.addEventListener("click", () => handleBalloonClick(balloon, randomColor.english));

    gameArea.appendChild(balloon);

    // Remove balloon after it floats off-screen to prevent DOM overload
    balloon.addEventListener("animationend", () => {
        if (balloon.parentNode) {
            balloon.parentNode.removeChild(balloon);
        }
    });
}

function handleBalloonClick(balloonElement, clickedColorEnglish) {
    if (!gameActive) return;

    // Pop animation
    popBalloon(balloonElement);

    if (clickedColorEnglish === targetColorEnglish) {
        score += 10;
        correctClicks++;
        playPopSound();
        showFeedback(encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)], "positive");
    } else {
        score -= 5;
        playErrorSound();
        showFeedback(errorMessage, "negative");
    }
    updateDisplay();
}

function popBalloon(balloonElement) {
    balloonElement.classList.add("popped");
    // Remove the balloon from DOM after animation
    balloonElement.addEventListener("transitionend", () => {
        if (balloonElement.parentNode) {
            balloonElement.parentNode.removeChild(balloonElement);
        }
    });
}

// --- Game State Updates ---
function updateDisplay() {
    levelDisplay.textContent = level;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timer;
}

function setNewTargetColor() {
    // For Level 1, only one target color. For higher levels, it might change.
    // For now, let's keep it simple as per initial request: 1 target color per level.
    const availableColors = colors.filter(c => c.english !== targetColorEnglish); // Ensure new color is different
    const newTarget = availableColors[Math.floor(Math.random() * availableColors.length)];
    targetColorEnglish = newTarget.english;
    targetColorFrench = newTarget.french;
    instructionDisplay.textContent = `Éclate seulement les ballons ${targetColorFrench}`;
}

function updateTimer() {
    timer--;
    updateDisplay();
    if (timer <= 0) {
        endGame();
    }
}

function nextLevel() {
    level++;
    // For now, level progression is implicit via timer running out and restarting.
    // More complex level logic (e.g., reaching a score target) can be added here.
    setNewTargetColor();
    startGameLoop(); // Restart with new speed/duration
}

// --- Feedback and Sounds ---
function showFeedback(message, type) {
    const feedback = document.createElement("div");
    feedback.textContent = message;
    feedback.classList.add("feedback-message");
    feedback.style.position = "absolute";
    feedback.style.top = "50%";
    feedback.style.left = "50%";
    feedback.style.transform = "translate(-50%, -50%)";
    feedback.style.fontSize = "2em";
    feedback.style.fontWeight = "bold";
    feedback.style.zIndex = "100";
    feedback.style.pointerEvents = "none"; // Allow clicks through
    feedback.style.opacity = "0";
    feedback.style.transition = "opacity 0.5s, transform 0.5s";

    if (type === "positive") {
        feedback.style.color = "#28a745"; // Green
    } else {
        feedback.style.color = "#dc3545"; // Red
    }

    gameArea.appendChild(feedback);

    // Animate in and out
    setTimeout(() => {
        feedback.style.opacity = "1";
        feedback.style.transform = "translate(-50%, -60%)";
    }, 10);

    setTimeout(() => {
        feedback.style.opacity = "0";
        feedback.style.transform = "translate(-50%, -40%)";
        feedback.addEventListener("transitionend", () => feedback.remove());
    }, 1000);
}

function playPopSound() {
    // Ensure sound plays from start if rapidly clicked
    popSound.currentTime = 0;
    popSound.play().catch(e => console.log("Pop sound play failed:", e));
}

function playErrorSound() {
    errorSound.currentTime = 0;
    errorSound.play().catch(e => console.log("Error sound play failed:", e));
}

// --- End Game and Replay ---
function endGame() {
    gameActive = false;
    clearInterval(balloonInterval);
    clearInterval(timerInterval);

    // Stop all balloon animations by removing them
    gameArea.innerHTML = "";

    finalScoreDisplay.textContent = score;
    correctClicksDisplay.textContent = correctClicks;
    endScreen.style.display = "flex";
}

function replayGame() {
    initGame();
}

// --- Event Listeners ---
replayButton.addEventListener("click", replayGame);

// Initial game start when the page loads
document.addEventListener("DOMContentLoaded", initGame);

// Add a basic style for feedback messages dynamically
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
.feedback-message {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 2em;
    font-weight: bold;
    z-index: 100;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}
`;
document.head.appendChild(styleSheet);
