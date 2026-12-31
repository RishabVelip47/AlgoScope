import { quickSort } from "./quickSort";

const testCases = [
  [8, 3, 5, 1, 9, 2, 7, 4],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [4, 2, 4, 1, 3, 2],
  [-5, 3, -1, 8, 0],
  [7],
  [],
];

for (const input of testCases) {
  const result = quickSort(input);

  const expected = [...input].sort((a, b) => a - b);

  const passed =
    JSON.stringify(result.finalArray) ===
    JSON.stringify(expected);

  console.log(
    `${passed ? "PASS" : "FAIL"} | Input: [${input}] | Output: [${result.finalArray}]`
  );

  if (!passed) {
    throw new Error(`Quick Sort failed for input: ${input}`);
  }
}

console.log("\nAll Quick Sort tests passed!");