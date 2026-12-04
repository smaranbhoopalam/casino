export function formatChips(value: number): string {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function getOccupancy(players: number, capacity: number): number {
  return Math.min(100, Math.round((players / capacity) * 100));
}
