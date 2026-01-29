export function calculateSumDiceScore(diceRolls) {
    const DICE = diceRolls[0];
    let maxOccurrenceCount = 0;

    for (const DICE_VALUE of DICE) {
        let occurrenceAccumulator = 0;
        for (const COMPARE_DICE_VALUE of DICE) {
            if (DICE_VALUE === COMPARE_DICE_VALUE) {
                occurrenceAccumulator++;
            }
        }
        if (occurrenceAccumulator > maxOccurrenceCount) {
            maxOccurrenceCount = occurrenceAccumulator;
        }
    }
    
    if (maxOccurrenceCount === 5) {
        return 50;
    }
    if (maxOccurrenceCount === 4) {
        return 35;
    }
    return 28;
}