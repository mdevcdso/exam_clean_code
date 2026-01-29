import { describe, it, expect } from "vitest";
import { calculateSumDiceScore } from "./index.js";

describe("calculateSumDiceScore", () => {
  it.each([
    { diceRolls: [[3, 3, 3, 4, 5]], expectedScore: 28, figure: "Brelan" },
    { diceRolls: [[2, 2, 2, 2, 5]], expectedScore: 35, figure: "Carré" },
    { diceRolls: [[1, 1, 1, 1, 1]], expectedScore: 50, figure: "YAMS" }
  ])("should return $expectedScore for $figure", ({ diceRolls, expectedScore }) => {
    expect(calculateSumDiceScore(diceRolls)).toBe(expectedScore);
  });

  it("should return sum of multiple dice rolls", () => {
    const result = calculateSumDiceScore([
      [3, 3, 3, 4, 5],
      [2, 2, 2, 2, 5],
      [1, 1, 1, 1, 1]
    ]);
    expect(result).toBe(113);
  });
});