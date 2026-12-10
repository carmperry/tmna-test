// Placeholder sample data for the Compare view (matches the Figma screen).

import type { Unit } from "@/lib/delta"

export type ComparisonId = "chicago" | "cincinnati" | "national"
export type EntityId = "focus" | ComparisonId

export interface Comparison {
  id: ComparisonId
  series: 1 | 2 | 3
  name: string
  kind?: string
  live: string
}

export const focusEntity = {
  name: "St. Charles Toyota",
  detail: "Dealer · District 2 · Chicago",
}

export const comparisons: Comparison[] = [
  { id: "chicago", series: 1, name: "Chicago avg", kind: "Region", live: "5 of 114 live" },
  { id: "cincinnati", series: 2, name: "Cincinnati avg", kind: "Region", live: "7 of 96 live" },
  { id: "national", series: 3, name: "National avg", live: "38 of ~1,500 live" },
]

/* Headline metrics --------------------------------------------------- */

export type MetricKey =
  | "roAll"
  | "roMaintenance"
  | "roWarning"
  | "appointments"
  | "textBookingRate"
  | "callBookingRate"

export const metrics: Record<EntityId, Record<MetricKey, number>> = {
  focus: { roAll: 28.6, roMaintenance: 31.3, roWarning: 20.0, appointments: 47, textBookingRate: 3.5, callBookingRate: 77.4 },
  chicago: { roAll: 12.3, roMaintenance: 9.6, roWarning: 18.2, appointments: 72, textBookingRate: 4.1, callBookingRate: 71.2 },
  cincinnati: { roAll: 14.1, roMaintenance: 12.0, roWarning: 21.5, appointments: 58, textBookingRate: 3.2, callBookingRate: 68.9 },
  national: { roAll: 8.1, roMaintenance: 7.4, roWarning: 10.1, appointments: 64, textBookingRate: 3.9, callBookingRate: 70.4 },
}

export const roColumns: { key: MetricKey; label: string; detail: string[] }[] = [
  { key: "roAll", label: "All alerts", detail: ["6 of 21 cars converted · $403 avg spend", "15 missed opportunities"] },
  { key: "roMaintenance", label: "Maintenance", detail: ["5 of 16 cars converted · $310 avg spend", "11 missed opportunities"] },
  { key: "roWarning", label: "Warning light", detail: ["1 of 5 cars converted · $680 avg spend", "4 missed opportunities"] },
]

export const kpiCards: {
  key: MetricKey
  title: string
  icon: "calendar" | "message" | "phone"
  unit: Unit
  detail: string
  info: string
}[] = [
  { key: "appointments", title: "Appointments Created", icon: "calendar", unit: "count", detail: "Text 23 · Call 24", info: "Appointments booked through BDC Console texts and calls." },
  { key: "textBookingRate", title: "Text Booking Rate", icon: "message", unit: "rate", detail: "23 booked of 655 texts", info: "Share of outbound texts that led to a booked appointment." },
  { key: "callBookingRate", title: "Call Booking Rate", icon: "phone", unit: "rate", detail: "24 booked of 31 bookable calls", info: "Share of bookable calls that ended in a booked appointment." },
]

/* Breakdown by channel ------------------------------------------------ */

export type BreakdownKey =
  | "roConversion"
  | "avgSpend"
  | "smsAppointments"
  | "smsBookingRate"
  | "textsSent"
  | "callAppointments"
  | "callBookingRate"
  | "bookableCalls"

export const breakdownGroups: { label: string; columns: { key: BreakdownKey; label: string; unit: Unit }[] }[] = [
  {
    label: "Service Connect",
    columns: [
      { key: "roConversion", label: "RO conversion", unit: "rate" },
      { key: "avgSpend", label: "Avg spend / car", unit: "currency" },
    ],
  },
  {
    label: "SMS",
    columns: [
      { key: "smsAppointments", label: "Appts scheduled", unit: "count" },
      { key: "smsBookingRate", label: "Booking rate", unit: "rate" },
      { key: "textsSent", label: "Texts sent", unit: "count" },
    ],
  },
  {
    label: "Calls",
    columns: [
      { key: "callAppointments", label: "Appts scheduled", unit: "count" },
      { key: "callBookingRate", label: "Booking rate", unit: "rate" },
      { key: "bookableCalls", label: "Bookable calls", unit: "count" },
    ],
  },
]

export const breakdown: Record<EntityId, Record<BreakdownKey, number>> = {
  focus: { roConversion: 28.6, avgSpend: 403, smsAppointments: 23, smsBookingRate: 3.5, textsSent: 655, callAppointments: 24, callBookingRate: 77.4, bookableCalls: 31 },
  chicago: { roConversion: 12.3, avgSpend: 336, smsAppointments: 38, smsBookingRate: 4.1, textsSent: 925, callAppointments: 34, callBookingRate: 71.2, bookableCalls: 48 },
  cincinnati: { roConversion: 14.1, avgSpend: 298, smsAppointments: 31, smsBookingRate: 3.2, textsSent: 970, callAppointments: 29, callBookingRate: 68.9, bookableCalls: 42 },
  national: { roConversion: 8.1, avgSpend: 315, smsAppointments: 35, smsBookingRate: 3.9, textsSent: 900, callAppointments: 29, callBookingRate: 70.4, bookableCalls: 41 },
}

/** The focus dealer split by channel. null = not applicable. */
export const focusChannels: { name: string; values: Partial<Record<BreakdownKey, number | null>> }[] = [
  { name: "Service Connect", values: { roConversion: 28.6, avgSpend: 403, smsAppointments: 23, smsBookingRate: 3.5, textsSent: 655 } },
  { name: "Recalls", values: { smsAppointments: 0 } },
  { name: "Custom campaigns", values: { smsAppointments: 0 } },
  { name: "Voice AI", values: { callAppointments: 24, callBookingRate: 77.4, bookableCalls: 31 } },
]
