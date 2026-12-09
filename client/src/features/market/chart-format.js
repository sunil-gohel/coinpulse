// Axis and tooltip labels for each chart range. Built once: Intl formatters are slow to create.
const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
const month = new Intl.DateTimeFormat('en-US', { month: 'short' });
const dateTime = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' });
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

const HOUR = 3_600_000;

// Rounds up to the next step (in local time), so ticks land on round hours, midnights or month starts.
const nextHour = (t, step) => {
  const d = new Date(t);
  d.setMinutes(0, 0, 0);
  while (d.getTime() < t || d.getHours() % step) d.setTime(d.getTime() + HOUR);
  return d;
};
const nextMidnight = (t) => {
  const d = new Date(t);
  if (d.getHours() || d.getMinutes() || d.getSeconds() || d.getMilliseconds()) d.setHours(24, 0, 0, 0);
  return d;
};
const nextMonthStart = (t) => {
  const d = nextMidnight(t);
  if (d.getDate() !== 1) d.setMonth(d.getMonth() + 1, 1);
  return d;
};

function ticksBetween(min, max, first, advance) {
  const ticks = [];
  for (const d = first(min); d.getTime() <= max; advance(d)) ticks.push(d.getTime());
  return ticks;
}

// Without fixed ticks, Recharts places them at arbitrary times and day labels repeat ("Dec 3, Dec 3").
export const CHART_RANGES = [
  {
    label: '24H',
    days: 1,
    tick: time,
    tooltip: dateTime,
    ticks: (min, max) =>
      ticksBetween(
        min,
        max,
        (t) => nextHour(t, 4),
        (d) => d.setHours(d.getHours() + 4),
      ),
  },
  {
    label: '7D',
    days: 7,
    tick: day,
    tooltip: dateTime,
    ticks: (min, max) => ticksBetween(min, max, nextMidnight, (d) => d.setDate(d.getDate() + 1)),
  },
  {
    label: '30D',
    days: 30,
    tick: day,
    tooltip: dateTime,
    ticks: (min, max) => ticksBetween(min, max, nextMidnight, (d) => d.setDate(d.getDate() + 5)),
  },
  {
    label: '1Y',
    days: 365,
    tick: month,
    tooltip: date, // daily points, so a time of day would mean nothing
    ticks: (min, max) => ticksBetween(min, max, nextMonthStart, (d) => d.setMonth(d.getMonth() + 1)),
  },
];
