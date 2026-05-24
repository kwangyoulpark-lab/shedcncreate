"use client"

import { IconCalendarStats, IconSearch, IconSparkles } from "@tabler/icons-react"

import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { SCHEDULE_MONTH } from "@/lib/schedule-data"

interface DashboardHeaderProps {
  search: string
  onSearchChange: (value: string) => void
  totalEvents: number
}

export function DashboardHeader({
  search,
  onSearchChange,
  totalEvents,
}: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-1">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <IconCalendarStats className="size-5" />
          </span>
          <div className="flex flex-col">
            <h1 className="font-heading text-xl font-semibold leading-tight tracking-tight">
              골든래빗 12월 일정 대시보드
            </h1>
            <p className="text-xs text-muted-foreground">
              {SCHEDULE_MONTH.label} · 전체 {totalEvents}건 일정 한눈에 보기
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Badge
          variant="outline"
          className="hidden h-8 gap-1 border-primary/30 bg-primary/5 px-2.5 text-xs text-primary md:inline-flex"
        >
          <IconSparkles className="size-3" />
          오늘: 12월 1일 (월)
        </Badge>
        <div className="relative">
          <IconSearch className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="제목·부서·메모 검색"
            className="w-64 pl-8"
          />
        </div>
      </div>
    </header>
  )
}
