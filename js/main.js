// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const p1ScoreEl = document.getElementById('p1-score');
    const p2ScoreEl = document.getElementById('p2-score');
    const p1DiceEl = document.getElementById('p1-dice');
    const p2DiceEl = document.getElementById('p2-dice');
    const p1ScoreBoard = document.getElementById('p1-score-board');
    const p2ScoreBoard = document.getElementById('p2-score-board');
    const rollBtn = document.getElementById('roll-btn');
    const resultText = document.getElementById('result-text');

    // State
    let p1Score = 0;
    let p2Score = 0;
    let p1DiceFaces = [];
    let p2DiceFaces = [];
    let currentTurn = 1; // 1 or 2

    // Initialize Dice (each player gets a freshly generated 12-sided dice distribution)
    p1DiceFaces = generateDice();
    p2DiceFaces = generateDice();

    // Helper to get random face from the 12 faces
    const rollSingleDie = (diceFaces) => {
        const randomIndex = Math.floor(Math.random() * diceFaces.length);
        return diceFaces[randomIndex];
    };

    const updateScoreboard = () => {
        p1ScoreEl.textContent = p1Score;
        p2ScoreEl.textContent = p2Score;
    };

    const removeClasses = (el, classesToRemove) => {
        classesToRemove.forEach(cls => el.classList.remove(cls));
    };

    const setDiceFaceUI = (el, faceType) => {
        el.textContent = faceType;
        // Clean previous face classes
        removeClasses(el, ['face-Rock', 'face-Paper', 'face-Scissors', 'face-Killall', 'winner', 'loser']);
        // Add new face class
        if (faceType) {
            el.classList.add(`face-${faceType}`);
        }
    };

    const animateRoll = (el) => {
        return new Promise(resolve => {
            el.classList.add('rolling');
            // Show rapid random faces during roll for effect
            let interval = setInterval(() => {
                const randomFace = Object.values(TYPES)[Math.floor(Math.random() * 4)];
                setDiceFaceUI(el, randomFace);
            }, 100);

            setTimeout(() => {
                clearInterval(interval);
                el.classList.remove('rolling');
                resolve();
            }, 1000); // 1s matches CSS animation duration
        });
    };

    const handleTurn = async () => {
        rollBtn.disabled = true;
        resultText.textContent = "Rolling...";

        // Highlight active turn (Optional: if we want to do P1 then P2 distinctly. 
        // Let's do simultaneous roll for better UX, or sequence them.)
        // Sequencing:
        p1ScoreBoard.classList.add('active');
        p2ScoreBoard.classList.remove('active');
        
        // P1 Roll
        setDiceFaceUI(p2DiceEl, '?'); // reset p2
        await animateRoll(p1DiceEl);
        const p1Result = rollSingleDie(p1DiceFaces);
        setDiceFaceUI(p1DiceEl, p1Result);
        p1ScoreBoard.classList.remove('active');

        // P2 Roll
        p2ScoreBoard.classList.add('active');
        await animateRoll(p2DiceEl);
        const p2Result = rollSingleDie(p2DiceFaces);
        setDiceFaceUI(p2DiceEl, p2Result);
        p2ScoreBoard.classList.remove('active');

        // Determine Winner
        const winner = determineWinner(p1Result, p2Result);
        
        if (winner === 1) {
            p1Score++;
            resultText.textContent = `Player 1 Wins with ${p1Result}!`;
            resultText.style.color = 'var(--primary-color)';
            p1DiceEl.classList.add('winner');
            p2DiceEl.classList.add('loser');
        } else if (winner === 2) {
            p2Score++;
            resultText.textContent = `Player 2 Wins with ${p2Result}!`;
            resultText.style.color = '#ef4444'; // Red-ish for P2
            p2DiceEl.classList.add('winner');
            p1DiceEl.classList.add('loser');
        } else {
            resultText.textContent = `It's a Draw! Both rolled ${p1Result}`;
            resultText.style.color = '#e2e8f0';
        }

        updateScoreboard();
        rollBtn.disabled = false;
        rollBtn.textContent = "Roll Again";
    };

    // Event Listeners
    rollBtn.addEventListener('click', handleTurn);
});
