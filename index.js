export function calculateSumDiceScore(diceRolls) {
    const dice = diceRolls[0];
    const diceCount = {};

    for (const value of dice) {
        diceCount[value] = (diceCount[value] || 0) + 1;
    }
    
    const counts = Object.values(diceCount);
    
    if (counts.includes(4)) {
        return 35;
    }
    return 28;
}