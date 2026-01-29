export function calculateSumDiceScore(diceRolls) {
    let totalScore = 0;

    for (const DICE of diceRolls) {
        let maxOccurrenceCount = 0;
        for (const DICE_VALUE of DICE) {
            let occurrenceAccumulator = 0;
            for (const COMPARISON_DICE_VALUE of DICE) {
                if (DICE_VALUE === COMPARISON_DICE_VALUE) {
                    occurrenceAccumulator++;
                }
            }
            if (occurrenceAccumulator > maxOccurrenceCount) {
                maxOccurrenceCount = occurrenceAccumulator;
            }
        }
        
        if (maxOccurrenceCount === 5) {
            totalScore += 50;
        } else if (maxOccurrenceCount === 4) {
            totalScore += 35;
        } else if (maxOccurrenceCount === 3) {
            totalScore += 28;
        } else {
            let diceSum = 0;
            for (const DICE_VALUE of DICE) {
                diceSum += DICE_VALUE;
            }
            totalScore += diceSum;
        }
    }

    return totalScore;
}