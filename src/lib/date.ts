// Build machines run in UTC; pin the zone so dates match what readers in Japan expect.
const formatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "short",
  day: "numeric",
});

export function formatDate(date: Date): string {
  return formatter.format(date);
}
