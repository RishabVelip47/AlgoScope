import type {
  SimulationEvent,
  SimulationStats,
} from "../../types/simulation";

export function calculateStats(
  events: SimulationEvent[],
  currentEventIndex: number
): SimulationStats {
  const processedEvents = events.slice(0, currentEventIndex + 1);

  const comparisons = processedEvents.filter(
    (event) => event.type === "compare"
  ).length;

  const swaps = processedEvents.filter(
    (event) => event.type === "swap"
  ).length;

  const completed = currentEventIndex >= events.length - 1;

  const progress =
    events.length === 0
      ? 0
      : Math.round(
          ((currentEventIndex + 1) / events.length) * 100
        );

  return {
    comparisons,
    swaps,
    passesCompleted: 0,
    progress: completed ? 100 : progress,
  };
}