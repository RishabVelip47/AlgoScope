import { bubbleSort } from "../algorithms/sorting/bubbleSort";
import { calculateStats } from "./calculateStats";

const result = bubbleSort([5, 3, 8, 1]);

console.log("Initial statistics:");
console.log(calculateStats(result.events, -1));

console.log("After first event:");
console.log(calculateStats(result.events, 0));

console.log("After all events:");
console.log(calculateStats(result.events, result.events.length - 1));