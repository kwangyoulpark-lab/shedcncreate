"use client"

import {
  IconCalendarEvent,
  IconCheck,
  IconClock,
  IconNote,
  IconUsers,
} from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { DEPT_STYLES } from "@/lib/dept-style"
import { formatDateFull } from "@/lib/calendar-utils"
import type { ScheduleEvent } from "@/lib/types"

interface EventDetailDialogProps {
  date: string | null
  events: ScheduleEvent[]
  onOpenChange: (open: boolean) => void
}

export function EventDetailDialog({
  date,
  events,
  onOpenChange,
}: EventDetailDialogProps) {
  const open = date !== null
  const weekday = events[0]?.weekday

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IconCalendarEvent className="size-5 text-primary" />
            {date && formatDateFull(date)}
            {weekday && (
              <span className="text-sm font-normal text-muted-foreground">
                {weekday}
              </span>
            )}
          </DialogTitle>
          <DialogDescription>
            {events.length === 0
              ? "이 날짜에는 등록된 일정이 없습니다."
              : `총 ${events.length}건의 일정`}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {events.map((event, i) => {
            const style = DEPT_STYLES[event.deptKey]
            return (
              <div key={event.id} className="flex flex-col gap-2">
                {i > 0 && <Separator className="my-1" />}
                <div
                  className={cn(
                    "flex flex-col gap-2 rounded-xl border-l-4 bg-muted/30 p-3",
                    style.borderClass
                  )}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant="outline"
                      className={cn("h-5 gap-1", style.badgeClass)}
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          style.dotClass
                        )}
                      />
                      {event.department}
                    </Badge>
                    {event.completed ? (
                      <Badge
                        variant="outline"
                        className="h-5 gap-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      >
                        <IconCheck className="size-3" strokeWidth={3} />
                        완료
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="h-5 border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                      >
                        예정
                      </Badge>
                    )}
                    {event.isHoliday && (
                      <Badge
                        variant="outline"
                        className="h-5 border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                      >
                        법정 공휴일
                      </Badge>
                    )}
                  </div>

                  <h3
                    className={cn(
                      "font-heading text-base font-semibold",
                      event.completed &&
                        "text-muted-foreground line-through opacity-70"
                    )}
                  >
                    {event.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <IconClock className="size-3.5" />
                      <span className="tabular-nums">{event.time}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <IconUsers className="size-3.5" />
                      {event.department}
                    </span>
                  </div>

                  {event.note && (
                    <div className="flex items-start gap-1.5 rounded-md bg-background/60 p-2 text-xs text-muted-foreground">
                      <IconNote className="mt-0.5 size-3.5 shrink-0" />
                      <span>{event.note}</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
