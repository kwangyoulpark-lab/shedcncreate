"use client"

import { IconFilter, IconRefresh } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { DEPT_ORDER, DEPT_STYLES } from "@/lib/dept-style"
import type { DeptKey, ScheduleEvent, StatusFilter } from "@/lib/types"

interface DepartmentFilterProps {
  allEvents: ScheduleEvent[]
  selectedDepts: Set<DeptKey>
  onToggleDept: (dept: DeptKey) => void
  onReset: () => void
  statusFilter: StatusFilter
  onStatusChange: (status: StatusFilter) => void
}

export function DepartmentFilter({
  allEvents,
  selectedDepts,
  onToggleDept,
  onReset,
  statusFilter,
  onStatusChange,
}: DepartmentFilterProps) {
  const counts = new Map<DeptKey, number>()
  for (const event of allEvents) {
    counts.set(event.deptKey, (counts.get(event.deptKey) ?? 0) + 1)
  }

  const visibleDepts = DEPT_ORDER.filter((d) => (counts.get(d) ?? 0) > 0)

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-heading text-sm font-medium">
          <IconFilter className="size-4 text-primary" />
          필터
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={onReset}
        >
          <IconRefresh className="size-3.5" />
          초기화
        </Button>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          진행 상태
        </span>
        <Tabs
          value={statusFilter}
          onValueChange={(v) => onStatusChange(v as StatusFilter)}
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">전체</TabsTrigger>
            <TabsTrigger value="todo">예정만</TabsTrigger>
            <TabsTrigger value="done">완료만</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          담당 부서
        </span>
        <div className="flex flex-col gap-0.5">
          {visibleDepts.map((dept) => {
            const style = DEPT_STYLES[dept]
            const count = counts.get(dept) ?? 0
            const checked = selectedDepts.has(dept)
            return (
              <label
                key={dept}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent/50",
                  checked && "bg-accent/30"
                )}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => onToggleDept(dept)}
                />
                <span
                  className={cn("size-2.5 shrink-0 rounded-full", style.dotClass)}
                />
                <span className="flex-1 truncate">{style.label}</span>
                <span className="tabular-nums text-xs text-muted-foreground">
                  {count}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}
