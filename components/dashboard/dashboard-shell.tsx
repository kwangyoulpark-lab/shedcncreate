"use client"

import * as React from "react"

import { DashboardHeader } from "./dashboard-header"
import { KpiCards } from "./kpi-cards"
import { MonthCalendar } from "./month-calendar"
import { DepartmentFilter } from "./department-filter"
import { UpcomingList } from "./upcoming-list"
import { EventDetailDialog } from "./event-detail-dialog"
import { SCHEDULE_EVENTS } from "@/lib/schedule-data"
import { DEPT_ORDER } from "@/lib/dept-style"
import type { DeptKey, ScheduleEvent, StatusFilter } from "@/lib/types"

const ALL_DEPT_SET = new Set<DeptKey>(DEPT_ORDER)

export function DashboardShell() {
  const [selectedDepts, setSelectedDepts] = React.useState<Set<DeptKey>>(
    () => new Set(ALL_DEPT_SET)
  )
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all")
  const [search, setSearch] = React.useState("")
  const [dialogDate, setDialogDate] = React.useState<string | null>(null)

  const filtered: ScheduleEvent[] = React.useMemo(() => {
    const q = search.trim().toLowerCase()
    return SCHEDULE_EVENTS.filter((e) => {
      if (!selectedDepts.has(e.deptKey)) return false
      if (statusFilter === "todo" && e.completed) return false
      if (statusFilter === "done" && !e.completed) return false
      if (q) {
        const hay =
          `${e.title} ${e.department} ${e.note ?? ""}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [selectedDepts, statusFilter, search])

  const dialogEvents = React.useMemo(() => {
    if (!dialogDate) return []
    return SCHEDULE_EVENTS.filter((e) => e.date === dialogDate)
  }, [dialogDate])

  const toggleDept = (dept: DeptKey) => {
    setSelectedDepts((prev) => {
      const next = new Set(prev)
      if (next.has(dept)) next.delete(dept)
      else next.add(dept)
      return next
    })
  }

  const resetFilters = () => {
    setSelectedDepts(new Set(ALL_DEPT_SET))
    setStatusFilter("all")
    setSearch("")
  }

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-5 p-4 md:p-6">
      <DashboardHeader
        search={search}
        onSearchChange={setSearch}
        totalEvents={SCHEDULE_EVENTS.length}
      />

      <KpiCards events={SCHEDULE_EVENTS} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
        <MonthCalendar events={filtered} onSelectDate={setDialogDate} />

        <div className="flex flex-col gap-5">
          <DepartmentFilter
            allEvents={SCHEDULE_EVENTS}
            selectedDepts={selectedDepts}
            onToggleDept={toggleDept}
            onReset={resetFilters}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
          <UpcomingList
            events={SCHEDULE_EVENTS}
            onSelectDate={setDialogDate}
          />
        </div>
      </div>

      <EventDetailDialog
        date={dialogDate}
        events={dialogEvents}
        onOpenChange={(open) => {
          if (!open) setDialogDate(null)
        }}
      />
    </div>
  )
}
