import { Temporal } from '@js-temporal/polyfill'

// The exchange profile uses four-digit years and requires an explicit offset.
const CIVIL_DATE = /^\d{4}-\d{2}-\d{2}$/
const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:([0-5]\d)(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/

/** A civil day is never interpreted as a moment in a timezone. */
export function parseCivilDate(value: string): Temporal.PlainDate {
  if (!CIVIL_DATE.test(value)) throw new RangeError('Invalid civil date')
  return Temporal.PlainDate.from(value, { overflow: 'reject' })
}

export function isCivilDate(value: string): boolean {
  try { parseCivilDate(value); return true } catch { return false }
}

/** Accept only offset-qualified instants exactly representable in milliseconds. */
export function parseInstant(value: string): Temporal.Instant {
  if (!INSTANT.test(value) || value.endsWith('-00:00')) throw new RangeError('Invalid instant')
  const instant = Temporal.Instant.from(value)
  if (instant.epochNanoseconds % 1_000_000n !== 0n) throw new RangeError('Instant precision exceeds milliseconds')
  return instant
}

export function isInstant(value: string): boolean {
  try { serializeInstant(parseInstant(value)); return true } catch { return false }
}

/** Reject expanded-year instants rather than losing or misrepresenting legacy data. */
export function serializeInstant(instant: Temporal.Instant): string {
  if (instant.epochNanoseconds % 1_000_000n !== 0n) throw new RangeError('Instant precision exceeds milliseconds')
  const result = instant.toString({ fractionalSecondDigits: 3 })
  if (!/^\d{4}-/.test(result)) throw new RangeError('Instant outside exchange profile')
  return result
}

export function instantFromMilliseconds(value: number): Temporal.Instant {
  if (!Number.isSafeInteger(value)) throw new RangeError('Invalid milliseconds')
  return Temporal.Instant.fromEpochMilliseconds(value)
}

/** Presentation uses the device's local timezone without changing the stored instant. */
export function formatInstant(value: number, locale = 'pt-BR'): string {
  const instant = instantFromMilliseconds(value)
  return new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' }).format(instant.epochMilliseconds)
}
