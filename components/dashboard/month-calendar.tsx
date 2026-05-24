"use client"

import * as React from "react"
import { IconCheck } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { DEPT_STYLES } from "@/lib/dept-style"
import {
  formatISODate,
  getMonthGridDays,
  groupEventsByDate,
  isInCurrentMonth,
  isToday,
  WEEKDAY_LABELS,
} from "@/lib/calendar-utils"
import type { ScheduleEvent } from "@/lib/types"

interface MonthCalendarProps {
  events: ScheduleEvent[]
  onSelectDate: (dateISO: string) => void
}

const MAX_VISIBLE = 3

export function MonthCalendar({ events, onSelectDate }: MonthCalendarProps) {
  const days = React.useMemo(() => getMonthGridDays(), [])
  const grouped = React.useMemo(() => groupEventsByDate(events), [events])

  return (
    <TooltipProvider delayDuration={200}>
      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
        <div className="grid grid-cols-7 border-b bg-muted/30">
          {WEEKDAY_LABELS.map((label, i) => (
            <div
              key={label}
              className={cn(
                "px-3 py-2 text-center text-xs font-medium tracking-wide uppercase",
                i === 0 && "text-rose-500",
                i === 6 && "text-sky-500",
                i !== 0 && i !== 6 && "text-muted-foreground"
              )}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const iso = formatISODate(day)
            const inMonth = isInCurrentMonth(day)
            const today = isToday(day)
            const dayEvents = grouped.get(iso) ?? []
            const visible = dayEvents.slice(0, MAX_VISIBLE)
            const overflow = dayEvents.length - visible.length
            const weekday = day.getDay()
            const hasHoliday = dayEvents.some((e) => e.isHoliday)
            const dayNum = day.getDate()

            return (
              <button
                key={iso}
                type="button"
                onClick={() => onSelectDate(iso)}
                className={cn(
                  "group relative flex min-h-[124px] flex-col gap-1.5 border-r border-b p-2 text-left transition-colors last:border-r-0",
                  (idx + 1) % 7 === 0 && "border-r-0",
                  idx >= days.length - 7 && "border-b-0",
                  !inMonth && "bg-muted/20",
                  hasHoliday && "bg-rose-500/[0.04]",
                  "hover:bg-accent/40 focus-visible:bg-accent/50 focus-visible:outline-none"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums",
                      !inMonth && "text-muted-foreground/40",
                      inMonth &&
                        weekday === 0 &&
                        !today &&
                        "text-rose-500",
                      inMonth &&
                        weekday === 6 &&
                        !today &&
                        "text-sky-500",
                      today &&
                        "bg-primary text-primary-foreground ring-2 ring-primary/30"
                    )}
                  >
                    {dayNum}
                  </span>
                  {hasHoliday && inMonth && (
                    <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-medium text-rose-600 dark:text-rose-300">
                      휴무
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  {visible.map((event) => {
                    const style = DEPT_STYLES[event.deptKey]
                    return (
                      <Tooltip key={event.id}>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] leading-tight",
                              event.completed
                                ? cn(style.chipDoneClass, "opacity-80")
                                : style.chipClass,
                              !event.completed && "font-medium"
                            )}
                          >
                            {event.completed ? (
                              <IconCheck
                                className="size-2.5 shrink-0"
                                strokeWidth={3}
                              />
                            ) : (
                              <span
                                className={cn(
                                  "size-1.5 shrink-0 rounded-full",
                                  style.dotClass
                                )}
                              />
                            )}
                            <span
                              className={cn(
                                "truncate",
                                event.completed && "line-through"
                              )}
                            >
                              {!event.isAllDay && (
                                <span className="mr-1 tabular-nums opacity-70">
                                  {event.time}
                                </span>
                              )}
                              {event.title}
                            </span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs">
                          <div className="flex flex-col gap-1">
                            <span className="font-medium">{event.title}</span>
                            <span className="text-xs opacity-80">
                              {event.time} · {event.department}
                            </span>
                            {event.note && (
                              <span className="text-xs opacity-70">
                                {event.note}
                              </span>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    )
                  })}
                  {overflow > 0 && (
                    <div className="px-1 text-[11px] font-medium text-muted-foreground">
                      +{overflow}건 더보기
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </TooltipProvider>
  )
}
