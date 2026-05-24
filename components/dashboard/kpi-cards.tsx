"use client"

import {
  IconBuildingSkyscraper,
  IconCalendar,
  IconCircleCheck,
  IconGiftFilled,
} from "@tabler/icons-react"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { ScheduleEvent } from "@/lib/types"

interface KpiCardsProps {
  events: ScheduleEvent[]
}

export function KpiCards({ events }: KpiCardsProps) {
  const total = events.length
  const completed = events.filter((e) => e.completed).length
  const todo = total - completed
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  const activeDepts = new Set(
    events
      .filter((e) => e.deptKey !== "holiday" && e.deptKey !== "personal")
      .map((e) => e.deptKey)
  )

  const allHands = events.filter(
    (e) => e.deptKey === "all" || e.deptKey === "holiday"
  ).length

  const cards = [
    {
      key: "total",
      label: "전체 일정",
      value: total,
      hint: `12월 등록 ${total}건`,
      icon: IconCalendar,
      iconClass: "bg-primary/10 text-primary",
    },
    {
      key: "progress",
      label: "완료 / 예정",
      value: `${completed} / ${todo}`,
      hint: `진행률 ${progress}%`,
      icon: IconCircleCheck,
      iconClass:
        "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
      extra: (
        <Progress
          value={progress}
          className="mt-3 h-1.5 bg-muted"
        />
      ),
    },
    {
      key: "depts",
      label: "참여 부서",
      value: activeDepts.size,
      hint: `${activeDepts.size}개 부서가 12월 일정 운영`,
      icon: IconBuildingSkyscraper,
      iconClass: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
    },
    {
      key: "events",
      label: "전사·휴무 이벤트",
      value: allHands,
      hint: "전 부서 또는 공휴일",
      icon: IconGiftFilled,
      iconClass: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.key} size="sm">
            <CardContent className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {card.label}
                </span>
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-lg",
                    card.iconClass
                  )}
                >
                  <Icon className="size-4" />
                </span>
              </div>
              <div className="font-heading text-2xl font-semibold tabular-nums">
                {card.value}
              </div>
              <div className="text-xs text-muted-foreground">{card.hint}</div>
              {card.extra}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
