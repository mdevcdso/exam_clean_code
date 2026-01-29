export function calculateSumDiceScore(diceRolls) {
    let totalScore = 0;

    for (const DICE of diceRolls) {
        const occurrenceCounts = [];
        
        for (const DICE_VALUE of DICE) {
            let occurrenceAccumulator = 0;
            for (const COMPARISON_DICE_VALUE of DICE) {
                if (DICE_VALUE === COMPARISON_DICE_VALUE) {
                    occurrenceAccumulator++;
                }
            }
            if (!occurrenceCounts.includes(occurrenceAccumulator)) {
                occurrenceCounts.push(occurrenceAccumulator);
            }
        }
        
        const maxOccurrenceCount = occurrenceCounts.sort((a, b) => b - a)[0];
        const hasThreeOfKind = occurrenceCounts.includes(3);
        const hasPair = occurrenceCounts.includes(2);
        
        if (maxOccurrenceCount === 5) {
            totalScore += 50;
        } else if (maxOccurrenceCount === 4) {
            totalScore += 35;
        } else if (hasThreeOfKind && hasPair) {
            totalScore += 30;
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