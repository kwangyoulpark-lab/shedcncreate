export type DeptKey =
  | "planning"
  | "sales"
  | "it"
  | "purchase"
  | "design"
  | "marketing"
  | "hr"
  | "finance"
  | "dev"
  | "all"
  | "salesMkt"
  | "logistics"
  | "inventory"
  | "overseas"
  | "personal"
  | "holiday"

export interface ScheduleEvent {
  id: string
  date: string
  weekday: string
  time: string
  isAllDay: boolean
  title: string
  department: string
  deptKey: DeptKey
  completed: boolean
  note?: string
  isHoliday?: boolean
  isPersonal?: boolean
}

export type StatusFilter = "all" | "todo" | "done"
