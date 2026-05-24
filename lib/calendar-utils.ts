import {
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns"

import { REFERENCE_DATE, SCHEDULE_MONTH } from "./schedule-data"
import type { ScheduleEvent } from "./types"

export const WEEKDAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"]

export const TODAY = parseISO(REFERENCE_DATE)

export const MONTH_START = startOfMonth(
  new Date(SCHEDULE_MONTH.year, SCHEDULE_MONTH.month - 1, 1)
)
export const MONTH_END = endOfMonth(MONTH_START)

export function getMonthGridDays(): Date[] {
  const gridStart = startOfWeek(MONTH_START, { weekStartsOn: 0 })
  const gridEnd = endOfWeek(MONTH_END, { weekStartsOn: 0 })
  return eachDayOfInterval({ start: gridStart, end: gridEnd })
}

export function isSameDate(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function isInCurrentMonth(date: Date) {
  return date.getMonth() === MONTH_START.getMonth()
}

export function isToday(date: Date) {
  return isSameDate(date, TODAY)
}

export function formatISODate(date: Date) {
  return format(date, "yyyy-MM-dd")
}

export function groupEventsByDate(events: ScheduleEvent[]) {
  const map = new Map<string, ScheduleEvent[]>()
  for (const event of events) {
    const arr = map.get(event.date) ?? []
    arr.push(event)
    map.set(event.date, arr)
  }
  for (const list of map.values()) {
    list.sort((a, b) => {
      if (a.isAllDay && !b.isAllDay) return -1
      if (!a.isAllDay && b.isAllDay) return 1
      return a.time.localeCompare(b.time)
    })
  }
  return map
}

export function dDayLabel(targetDate: string) {
  const diff = differenceInCalendarDays(parseISO(targetDate), TODAY)
  if (diff === 0) return "D-DAY"
  if (diff > 0) return `D-${diff}`
  return `D+${Math.abs(diff)}`
}

export function getNextDay(date: Date) {
  return addDays(date, 1)
}

export function formatDateFull(dateStr: string) {
  const d = parseISO(dateStr)
  return format(d, "M월 d일")
}
