import { describe, it, expect } from "vitest";
import { calculateSumDiceScore } from "./index.js";

describe("calculateSumDiceScore", () => {
  it("should return sum for the score of five dice", () => {
    expect(calculateSumDiceScore([[3, 3, 3, 4, 5]])).toBe(28);
  });
});