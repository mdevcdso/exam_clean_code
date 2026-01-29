import { describe, it, expect } from "vitest";
import { calculateSumDiceScore } from "./index.js";

describe("calculateSumDiceScore", () => {
  it.each([
    { diceRolls: [[3, 3, 3, 4, 5]], expectedScore: 28, figure: "Brelan" },
    { diceRolls: [[2, 2, 2, 2, 5]], expectedScore: 35, figure: "Carré" },
    { diceRolls: [[1, 1, 1, 1, 1]], expectedScore: 50, figure: "YAMS" },
    { diceRolls: [[1, 2, 3, 4, 6]], expectedScore: 16, figure: "Chance" },
    { diceRolls: [[3, 3, 3, 2, 2]], expectedScore: 30, figure: "Full" }
  ])("should return $expectedScore for $figure", ({ diceRolls, expectedScore }) => {
    expect(calculateSumDiceScore(diceRolls)).toBe(expectedScore);
  });

  it.each([
    { 
      diceRolls: [[3, 3, 3, 2, 2], [2, 2, 2, 2, 5], [1, 1, 1, 1, 1]], 
      expectedScore: 115 
    }
  ])("should return $expectedScore for multiple dice rolls", ({ diceRolls, expectedScore }) => {
    expect(calculateSumDiceScore(diceRolls)).toBe(expectedScore);
  });
});