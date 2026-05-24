"use client"

import { IconClock, IconFlag } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { dDayLabel, formatDateFull, TODAY } from "@/lib/calendar-utils"
import { DEPT_STYLES } from "@/lib/dept-style"
import type { ScheduleEvent } from "@/lib/types"
import { parseISO } from "date-fns"

interface UpcomingListProps {
  events: ScheduleEvent[]
  onSelectDate: (dateISO: string) => void
}

export function UpcomingList({ events, onSelectDate }: UpcomingListProps) {
  const upcoming = events
    .filter((e) => !e.completed)
    .filter((e) => parseISO(e.date) >= TODAY)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date)
      return a.time.localeCompare(b.time)
    })
    .slice(0, 7)

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-heading text-sm font-medium">
          <IconFlag className="size-4 text-primary" />
          다가오는 일정
        </div>
        <span className="text-xs text-muted-foreground">예정 {upcoming.length}건</span>
      </div>

      {upcoming.length === 0 ? (
        <div className="rounded-lg bg-muted/40 p-6 text-center text-xs text-muted-foreground">
          예정된 일정이 없습니다.
          <br />
          모두 완료되었거나, 다른 달입니다.
        </div>
      ) : (
        <ScrollArea className="max-h-[420px] pr-2">
          <div className="flex flex-col gap-2">
            {upcoming.map((event) => {
              const style = DEPT_STYLES[event.deptKey]
              const dday = dDayLabel(event.date)
              return (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onSelectDate(event.date)}
                  className={cn(
                    "group flex flex-col gap-1.5 rounded-xl border-l-4 bg-muted/30 p-2.5 text-left transition-colors hover:bg-accent/50",
                    style.borderClass
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {formatDateFull(event.date)} · {event.weekday}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "h-5 px-1.5 text-[10px] tabular-nums",
                        dday === "D-DAY"
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                          : "border-primary/30 bg-primary/10 text-primary"
                      )}
                    >
                      {dday}
                    </Badge>
                  </div>
                  <div className="font-medium leading-snug">
                    {event.title}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <IconClock className="size-3" />
                      <span className="tabular-nums">{event.time}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          style.dotClass
                        )}
                      />
                      {event.department}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      )}
    </div>
  )
}
