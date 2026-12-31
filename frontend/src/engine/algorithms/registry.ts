
import { insertionSort } from "./sorting/insertionSort";
import { bubbleSort } from "./sorting/bubbleSort";
import { selectionSort } from "./sorting/selectionSort";
import { mergeSort } from "./sorting/mergeSort";
import { quickSort } from "./sorting/quickSort";

import type { SimulationResult } from "../../types/simulation";

export interface AlgorithmDefinition {
  id: string;
  name: string;
  category: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  description: string;
  pseudocode: string[];
  run: (input: number[]) => SimulationResult;
}

export const algorithmRegistry: Record<string, AlgorithmDefinition> = {
  bubble: {
    id: "bubble",
    name: "Bubble Sort",
    category: "Sorting",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    description:
      "Repeatedly compares adjacent elements and swaps them when they are in the wrong order.",
    pseudocode: [
      "function bubbleSort(arr) {",
      "  for each unsorted pass {",
      "    compare arr[j] and arr[j + 1];",
      "    if (arr[j] > arr[j + 1]) {",
      "      swap(arr[j], arr[j + 1]);",
      "    }",
      "  }",
      "}",
    ],
    run: bubbleSort,
  },

  selection: {
    id: "selection",
    name: "Selection Sort",
    category: "Sorting",
    timeComplexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    description:
      "Finds the smallest element in the unsorted portion and moves it to the next correct position.",
    pseudocode: [
      "function selectionSort(arr) {",
      "  for (let i = 0; i < n - 1; i++) {",
      "    let minIndex = i;",
      "    for (let j = i + 1; j < n; j++) {",
      "      if (arr[j] < arr[minIndex]) {",
      "        minIndex = j;",
      "      }",
      "    }",
      "    if (minIndex !== i) {",
      "      swap(arr[i], arr[minIndex]);",
      "    }",
      "  }",
      "}",
    ],
    run: selectionSort,
  },

  insertion: {
    id: "insertion",
    name: "Insertion Sort",
    category: "Sorting",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    description:
      "Builds a sorted portion of the array by inserting each new element into its correct position.",
    pseudocode: [
      "function insertionSort(arr) {",
      "  for (let i = 1; i < n; i++) {",
      "    let j = i;",
      "    while (j > 0) {",
      "      compare arr[j - 1] and arr[j];",
      "      if (arr[j - 1] > arr[j]) {",
      "        swap(arr[j - 1], arr[j]);",
      "        j--;",
      "      } else {",
      "        break;",
      "      }",
      "    }",
      "  }",
      "}",
    ],
    run: insertionSort,
  },

  merge: {
    id: "merge",
    name: "Merge Sort",
    category: "Sorting",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(n)",
    description:
      "Recursively divides the array into smaller sections, sorts them, and merges the sorted sections.",
    pseudocode: [
      "function mergeSort(arr, start, end) {",
      "  if (start >= end) return;",
      "  let mid = floor((start + end) / 2);",
      "  mergeSort(arr, start, mid);",
      "  mergeSort(arr, mid + 1, end);",
      "  merge(arr, start, mid, end);",
      "}",
      "",
      "function merge(arr, start, mid, end) {",
      "  let left = arr[start...mid];",
      "  let right = arr[mid+1...end];",
      "  while (left and right are not empty) {",
      "    compare left[i] and right[j];",
      "    write smaller element to output;",
      "  }",
      "  copy remaining elements;",
      "}",
    ],
    run: mergeSort,
  },
  quick: {
  id: "quick",
  name: "Quick Sort",
  category: "Sorting",

  timeComplexity: {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
  },

  spaceComplexity: "O(log n)",

  description:
    "Quick Sort selects a pivot and partitions the array around it, recursively sorting the smaller sections.",

  pseudocode: [
    "QUICKSORT(array, low, high)",
    "  IF low < high",
    "    pivot = PARTITION(array, low, high)",
    "    QUICKSORT(array, low, pivot - 1)",
    "    QUICKSORT(array, pivot + 1, high)",
    "",
    "PARTITION(array, low, high)",
    "  pivot = array[high]",
    "  i = low - 1",
    "  FOR j = low TO high - 1",
    "    IF array[j] <= pivot",
    "      i = i + 1",
    "      SWAP array[i], array[j]",
    "  SWAP array[i + 1], array[high]",
    "  RETURN i + 1",
  ],

  run: quickSort,
},
};

export type AlgorithmId = keyof typeof algorithmRegistry;
