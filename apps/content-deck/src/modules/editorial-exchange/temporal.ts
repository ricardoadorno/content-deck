import { instantFromMilliseconds, parseCivilDate, parseInstant, serializeInstant } from '../editorial-dates/dates'

/** Adapter for the shared Temporal policy; the date itself stays a civil day. */
export const exchangeTemporal = {
  Instant: {
    fromEpochMilliseconds(value: number) {
      const instant = instantFromMilliseconds(value)
      return { epochMilliseconds: instant.epochMilliseconds, toString: () => serializeInstant(instant) }
    },
    from(value: string) {
      const instant = parseInstant(value)
      return { epochMilliseconds: instant.epochMilliseconds, toString: () => serializeInstant(instant) }
    },
  },
  PlainDate: { from(value: string) { return parseCivilDate(value) } },
}
