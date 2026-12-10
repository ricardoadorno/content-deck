// IERS Leap_Second.dat, updated through Bulletin C 72 (2026-07-06).
// https://hpiers.obspm.fr/iers/bul/bulc/Leap_Second.dat
// https://datacenter.iers.org/data/html/bulletinc-072.html
// Each row is the effective UTC midnight and the TAI−UTC difference.
const leapTable = [
  ["1972-01-01", 10],
  ["1972-07-01", 11],
  ["1973-01-01", 12],
  ["1974-01-01", 13],
  ["1975-01-01", 14],
  ["1976-01-01", 15],
  ["1977-01-01", 16],
  ["1978-01-01", 17],
  ["1979-01-01", 18],
  ["1980-01-01", 19],
  ["1981-07-01", 20],
  ["1982-07-01", 21],
  ["1983-07-01", 22],
  ["1985-07-01", 23],
  ["1988-01-01", 24],
  ["1990-01-01", 25],
  ["1991-01-01", 26],
  ["1992-07-01", 27],
  ["1993-07-01", 28],
  ["1994-07-01", 29],
  ["1996-01-01", 30],
  ["1997-07-01", 31],
  ["1999-01-01", 32],
  ["2006-01-01", 33],
  ["2009-01-01", 34],
  ["2012-07-01", 35],
  ["2015-07-01", 36],
  ["2017-01-01", 37],
] as const;

const confirmedUntil = Date.UTC(2027, 0, 1) / 1000;
const leapAdjustments = new Map(
  leapTable
    .slice(1)
    .map(([day, difference], index) => [
      Date.parse(day) / 1000 - 1,
      difference - leapTable[index][1],
    ]),
);

export const instantPattern =
  /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])[Tt]([01]\d|2[0-3]):([0-5]\d):([0-5]\d|60)(?:\.(\d+))?(?:[Zz]|([+-])([01]\d|2[0-3]):([0-5]\d))(?![\s\S])/;

export type InstantKey = {
  second: number;
  phase: 0 | 1;
  fraction: string;
};

export function parseInstant(
  value: string,
):
  | { kind: "valid"; key: InstantKey }
  | { kind: "invalid" | "unconfirmed-leap" } {
  const match = instantPattern.exec(value);
  if (!match) return { kind: "invalid" };
  const [
    ,
    year,
    month,
    day,
    hour,
    minute,
    second,
    fraction = "",
    sign,
    offsetHours = "0",
    offsetMinutes = "0",
  ] = match;
  const dayOfMonth = Number(day);
  const date = new Date(0);
  date.setUTCFullYear(Number(year), Number(month) - 1, dayOfMonth);
  if (date.getUTCDate() !== dayOfMonth) return { kind: "invalid" };

  const leap = second === "60";
  const offset =
    (Number(offsetHours) * 60 + Number(offsetMinutes)) *
    (sign === "-" ? -1 : 1);
  const anchor =
    date.getTime() / 1000 +
    (Number(hour) * 60 + Number(minute) - offset) * 60 +
    (leap ? 59 : Number(second));
  const adjustment = leapAdjustments.get(anchor);
  if (leap && adjustment !== 1) {
    return { kind: anchor >= confirmedUntil ? "unconfirmed-leap" : "invalid" };
  }
  if (!leap && adjustment === -1) return { kind: "invalid" };

  let fractionEnd = fraction.length;
  while (fractionEnd > 0 && fraction[fractionEnd - 1] === "0") fractionEnd--;

  return {
    kind: "valid",
    key: {
      second: anchor,
      phase: leap ? 1 : 0,
      fraction: fraction.slice(0, fractionEnd),
    },
  };
}

export function compareInstants(left: InstantKey, right: InstantKey) {
  // Without trailing zeros, lexical digit order matches decimal order.
  return (
    left.second - right.second ||
    left.phase - right.phase ||
    (left.fraction === right.fraction
      ? 0
      : left.fraction < right.fraction
        ? -1
        : 1)
  );
}

export function instantDate(key: InstantKey) {
  return new Date(key.second * 1000);
}

export function localDay(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year < 0 ? "-" : ""}${String(Math.abs(year)).padStart(4, "0")}-${month}-${day}`;
}

export function htmlLocalDay(date: Date) {
  return date.getFullYear() > 0 ? localDay(date) : undefined;
}
