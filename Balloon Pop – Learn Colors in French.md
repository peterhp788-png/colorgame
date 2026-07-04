# Balloon Pop – Learn Colors in French

This is an educational browser game designed for children to learn French colors. Balloons of various colors float up the screen, and the player must click on balloons matching a specific French color instruction.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Folder Structure](#folder-structure)
- [How to Run the Game](#how-to-run-the-game)
- [How to Edit in VS Code](#how-to-edit-in-vs-code)
- [Customization](#customization)
- [Gameplay Mechanics](#gameplay-mechanics)

## Features

*   **Educational:** Learn French color names in an interactive way.
*   **Child-Friendly Design:** Colorful interface, large elements, and rounded fonts.
*   **Responsive:** Works on both mobile and desktop browsers.
*   **Scoring System:** Earn points for correct clicks, lose points for incorrect ones.
*   **Feedback:** Positive encouragement for correct answers, gentle hints for wrong ones.
*   **Levels:** Gradually increasing difficulty (faster balloons).
*   **Simple Controls:** Click/tap to pop balloons.

## Technologies Used

*   **HTML5:** For the game structure and content.
*   **CSS3:** For styling, animations, and responsive design.
*   **JavaScript (ES6+):** For all game logic, interactivity, and dynamic content.

## Folder Structure

```
Balloon-French-Colors/
│
├── index.html
├── style.css
├── script.js
└── assets/
    ├── images/ (Currently empty, for future expansion)
    └── sounds/
        ├── pop.mp3 (Placeholder for balloon pop sound)
        └── error.mp3 (Placeholder for error sound)
```

## How to Run the Game

1.  **Download:** Download the entire `Balloon-French-Colors` folder to your computer.
2.  **Locate `index.html`:** Navigate to the downloaded folder and find the `index.html` file.
3.  **Open in Browser:** Double-click `index.html`. It will open in your default web browser (e.g., Chrome, Firefox, Edge). The game should start automatically.

## How to Edit in VS Code

1.  **Install VS Code:** If you don't have it, download and install [Visual Studio Code](https://code.visualstudio.com/).
2.  **Open Folder:** Open VS Code.
    *   Go to `File` > `Open Folder...` (or `Open...` on macOS).
    *   Navigate to and select the `Balloon-French-Colors` folder you downloaded.
    *   Click `Open`.
3.  **Explore Files:** You will see `index.html`, `style.css`, `script.js`, and the `assets` folder in the VS Code sidebar. You can now open and edit any of these files.
4.  **Live Server (Optional but Recommended):** For a better development experience:
    *   Install the 
    [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
    *   Right-click on `index.html` in the VS Code explorer and select `Open with Live Server`.
    *   This will open the game in your browser and automatically refresh the page whenever you save changes to your HTML, CSS, or JavaScript files.

## Customization

### 1. Colors and Words (script.js)

Open `script.js`. You can easily modify the `colors` array to change the colors used in the game, their French names, and their corresponding CSS classes.

```javascript
const colors = [
    { english: "red", french: "ROUGE", class: "rouge" },
    { english: "blue", french: "BLEU", class: "bleu" },
    // Add or modify colors here
];
```

*   To add a new color, add a new object to this array.
*   Ensure the `class` name matches a CSS class defined in `style.css` for that color.
*   You can also change the `encouragementMessages` and `errorMessage` arrays.

### 2. Styling (style.css)

Open `style.css` to change the visual appearance of the game:

*   **Balloon Sizes:** Adjust `width` and `height` in the `.balloon` rule.
*   **Colors:** Modify the `background-color` for each `.balloon.colorname` class.
*   **Fonts:** Change `font-family` in the `body` rule or specific elements.
*   **Background:** Change `background-color` in the `body` or `.game-area` rules.
*   **Animations:** Adjust `animation-duration` for `.balloon` to change floating speed.

### 3. Game Logic (script.js)

Open `script.js` to modify game behavior:

*   **Timer:** Change the initial `timer` value.
*   **Scoring:** Adjust `score += 10` and `score -= 5` values in `handleBalloonClick`.
*   **Level Progression:** The `balloonCreationSpeed` and `floatDuration` variables are adjusted based on the `level`. You can modify these formulas to change difficulty scaling.
*   **Sounds:** Replace `pop.mp3` and `error.mp3` in the `assets/sounds/` folder with your own sound files. Make sure they are in MP3 format.

## Gameplay Mechanics

*   **Objective:** Pop only the balloons of the color specified in the instruction at the top.
*   **Scoring:**
    *   Correct balloon: +10 points, positive feedback.
    *   Wrong balloon: -5 points, gentle error message.
*   **Levels:** The game automatically progresses through levels as time passes, increasing balloon speed and frequency.
*   **End Condition:** The game ends when the timer runs out.
*   **Replay:** Click the "Rejouer" button on the end screen to start a new game.

Enjoy learning French colors!
