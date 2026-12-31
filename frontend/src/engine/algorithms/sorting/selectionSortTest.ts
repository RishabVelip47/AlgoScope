
import { selectionSort } from "./selectionSort";

const testCases = [
  [8, 3, 5, 1, 9, 2],
  [1, 2, 3, 4, 5],
  [5, 4, 3, 2, 1],
  [10, 10, 3, 3],
  [-5, 2, -1, 8],
];

for (const input of testCases) {
  const result = selectionSort(input);

  console.log("Input:", input);
  console.log("Output:", result.finalArray);
  console.log("Expected:", [...input].sort((a, b) => a - b));
  console.log("Correct:",
    JSON.stringify(result.finalArray) ===
    JSON.stringify([...input].sort((a, b) => a - b))
  );
  console.log("------------------------");
}
