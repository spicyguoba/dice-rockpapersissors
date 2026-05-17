const TYPES = {
    ROCK: 'Rock',
    PAPER: 'Paper',
    SCISSORS: 'Scissors',
    KILLALL: 'Killall'
};

/**
 * Determines the winner between Player 1 and Player 2.
 * @param {string} p1 - Player 1's roll
 * @param {string} p2 - Player 2's roll
 * @returns {number} 1 if P1 wins, 2 if P2 wins, 0 if draw.
 */
function determineWinner(p1, p2) {
    if (p1 === p2) return 0;

    if (p1 === TYPES.KILLALL) return 1;
    if (p2 === TYPES.KILLALL) return 2;

    if (
        (p1 === TYPES.ROCK && p2 === TYPES.SCISSORS) ||
        (p1 === TYPES.SCISSORS && p2 === TYPES.PAPER) ||
        (p1 === TYPES.PAPER && p2 === TYPES.ROCK)
    ) {
        return 1;
    }

    return 2;
}

/**
 * Generates an array representing the 12 faces of a single die.
 * 1 face is guaranteed to be Killall.
 * The other 11 faces are randomly selected from Rock, Paper, Scissors.
 * @returns {string[]}
 */
function generateDice() {
    const faces = [];
    const baseTypes = [TYPES.ROCK, TYPES.PAPER, TYPES.SCISSORS];
    
    // Exactly 1 Killall
    faces.push(TYPES.KILLALL);
    
    // 11 Random other faces
    for (let i = 0; i < 11; i++) {
        const randomType = baseTypes[Math.floor(Math.random() * baseTypes.length)];
        faces.push(randomType);
    }
    
    // Shuffle the array so Killall isn't always at index 0 (optional but good for randomness)
    for (let i = faces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [faces[i], faces[j]] = [faces[j], faces[i]];
    }

    return faces;
}

// Export for Node environment (Jest) without breaking browser environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TYPES, determineWinner, generateDice };
}
