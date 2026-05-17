const { TYPES, determineWinner, generateDice } = require('../js/gameLogic');

describe('Game Logic Tests', () => {
    describe('generateDice', () => {
        it('should return exactly 12 faces', () => {
            const dice = generateDice();
            expect(dice.length).toBe(12);
        });

        it('should contain exactly 1 Killall face', () => {
            const dice = generateDice();
            const killallCount = dice.filter(face => face === TYPES.KILLALL).length;
            expect(killallCount).toBe(1);
        });

        it('should contain only valid types for other 11 faces', () => {
            const dice = generateDice();
            const validTypes = [TYPES.ROCK, TYPES.PAPER, TYPES.SCISSORS, TYPES.KILLALL];
            dice.forEach(face => {
                expect(validTypes).toContain(face);
            });
        });
    });

    describe('determineWinner', () => {
        // RPS logic
        it('Rock beats Scissors', () => expect(determineWinner(TYPES.ROCK, TYPES.SCISSORS)).toBe(1));
        it('Scissors beats Paper', () => expect(determineWinner(TYPES.SCISSORS, TYPES.PAPER)).toBe(1));
        it('Paper beats Rock', () => expect(determineWinner(TYPES.PAPER, TYPES.ROCK)).toBe(1));

        it('Scissors loses to Rock', () => expect(determineWinner(TYPES.SCISSORS, TYPES.ROCK)).toBe(2));
        it('Paper loses to Scissors', () => expect(determineWinner(TYPES.PAPER, TYPES.SCISSORS)).toBe(2));
        it('Rock loses to Paper', () => expect(determineWinner(TYPES.ROCK, TYPES.PAPER)).toBe(2));

        // Draw logic
        it('Rock draws Rock', () => expect(determineWinner(TYPES.ROCK, TYPES.ROCK)).toBe(0));
        it('Paper draws Paper', () => expect(determineWinner(TYPES.PAPER, TYPES.PAPER)).toBe(0));
        it('Scissors draws Scissors', () => expect(determineWinner(TYPES.SCISSORS, TYPES.SCISSORS)).toBe(0));

        // Killall logic
        it('Killall beats Rock', () => expect(determineWinner(TYPES.KILLALL, TYPES.ROCK)).toBe(1));
        it('Killall beats Paper', () => expect(determineWinner(TYPES.KILLALL, TYPES.PAPER)).toBe(1));
        it('Killall beats Scissors', () => expect(determineWinner(TYPES.KILLALL, TYPES.SCISSORS)).toBe(1));

        it('Rock loses to Killall', () => expect(determineWinner(TYPES.ROCK, TYPES.KILLALL)).toBe(2));
        it('Paper loses to Killall', () => expect(determineWinner(TYPES.PAPER, TYPES.KILLALL)).toBe(2));
        it('Scissors loses to Killall', () => expect(determineWinner(TYPES.SCISSORS, TYPES.KILLALL)).toBe(2));

        it('Killall draws Killall', () => expect(determineWinner(TYPES.KILLALL, TYPES.KILLALL)).toBe(0));
    });
});
