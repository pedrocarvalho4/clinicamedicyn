export function eventsOn(events, { year, month, day }) {
  const today = Date.UTC(year, month - 1, day);
  return events.filter(event => {
    const start = Date.UTC(event.year ?? year, event.month - 1, event.day);
    return today >= start && today < start + (event.duration_days ?? 1) * 86400000;
  });
}
