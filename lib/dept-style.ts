import type { DeptKey } from "./types"

export interface DeptStyle {
  label: string
  shortLabel: string
  dotClass: string
  chipClass: string
  chipDoneClass: string
  borderClass: string
  badgeClass: string
}

export const DEPT_STYLES: Record<DeptKey, DeptStyle> = {
  planning: {
    label: "경영 기획팀",
    shortLabel: "기획",
    dotClass: "bg-indigo-500",
    chipClass:
      "bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 border-indigo-500/40",
    chipDoneClass:
      "bg-indigo-500/5 text-indigo-700/60 dark:text-indigo-200/60 border-indigo-500/20",
    borderClass: "border-l-indigo-500",
    badgeClass:
      "bg-indigo-500/15 text-indigo-700 dark:text-indigo-200 border-indigo-500/30",
  },
  sales: {
    label: "영업 1팀",
    shortLabel: "영업",
    dotClass: "bg-sky-500",
    chipClass:
      "bg-sky-500/15 text-sky-700 dark:text-sky-200 border-sky-500/40",
    chipDoneClass:
      "bg-sky-500/5 text-sky-700/60 dark:text-sky-200/60 border-sky-500/20",
    borderClass: "border-l-sky-500",
    badgeClass:
      "bg-sky-500/15 text-sky-700 dark:text-sky-200 border-sky-500/30",
  },
  it: {
    label: "IT 기술팀",
    shortLabel: "IT",
    dotClass: "bg-cyan-500",
    chipClass:
      "bg-cyan-500/15 text-cyan-700 dark:text-cyan-200 border-cyan-500/40",
    chipDoneClass:
      "bg-cyan-500/5 text-cyan-700/60 dark:text-cyan-200/60 border-cyan-500/20",
    borderClass: "border-l-cyan-500",
    badgeClass:
      "bg-cyan-500/15 text-cyan-700 dark:text-cyan-200 border-cyan-500/30",
  },
  purchase: {
    label: "구매/법무팀",
    shortLabel: "구매·법무",
    dotClass: "bg-amber-500",
    chipClass:
      "bg-amber-500/15 text-amber-700 dark:text-amber-200 border-amber-500/40",
    chipDoneClass:
      "bg-amber-500/5 text-amber-700/60 dark:text-amber-200/60 border-amber-500/20",
    borderClass: "border-l-amber-500",
    badgeClass:
      "bg-amber-500/15 text-amber-700 dark:text-amber-200 border-amber-500/30",
  },
  design: {
    label: "디자인/개발팀",
    shortLabel: "디자인",
    dotClass: "bg-pink-500",
    chipClass:
      "bg-pink-500/15 text-pink-700 dark:text-pink-200 border-pink-500/40",
    chipDoneClass:
      "bg-pink-500/5 text-pink-700/60 dark:text-pink-200/60 border-pink-500/20",
    borderClass: "border-l-pink-500",
    badgeClass:
      "bg-pink-500/15 text-pink-700 dark:text-pink-200 border-pink-500/30",
  },
  marketing: {
    label: "마케팅팀",
    shortLabel: "마케팅",
    dotClass: "bg-fuchsia-500",
    chipClass:
      "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-200 border-fuchsia-500/40",
    chipDoneClass:
      "bg-fuchsia-500/5 text-fuchsia-700/60 dark:text-fuchsia-200/60 border-fuchsia-500/20",
    borderClass: "border-l-fuchsia-500",
    badgeClass:
      "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-200 border-fuchsia-500/30",
  },
  hr: {
    label: "인사 총무팀",
    shortLabel: "인사",
    dotClass: "bg-emerald-500",
    chipClass:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-200 border-emerald-500/40",
    chipDoneClass:
      "bg-emerald-500/5 text-emerald-700/60 dark:text-emerald-200/60 border-emerald-500/20",
    borderClass: "border-l-emerald-500",
    badgeClass:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-200 border-emerald-500/30",
  },
  finance: {
    label: "재무 회계팀",
    shortLabel: "재무",
    dotClass: "bg-teal-500",
    chipClass:
      "bg-teal-500/15 text-teal-700 dark:text-teal-200 border-teal-500/40",
    chipDoneClass:
      "bg-teal-500/5 text-teal-700/60 dark:text-teal-200/60 border-teal-500/20",
    borderClass: "border-l-teal-500",
    badgeClass:
      "bg-teal-500/15 text-teal-700 dark:text-teal-200 border-teal-500/30",
  },
  dev: {
    label: "개발팀",
    shortLabel: "개발",
    dotClass: "bg-violet-500",
    chipClass:
      "bg-violet-500/15 text-violet-700 dark:text-violet-200 border-violet-500/40",
    chipDoneClass:
      "bg-violet-500/5 text-violet-700/60 dark:text-violet-200/60 border-violet-500/20",
    borderClass: "border-l-violet-500",
    badgeClass:
      "bg-violet-500/15 text-violet-700 dark:text-violet-200 border-violet-500/30",
  },
  all: {
    label: "전 부서",
    shortLabel: "전사",
    dotClass: "bg-orange-500",
    chipClass:
      "bg-orange-500/20 text-orange-800 dark:text-orange-100 border-orange-500/50",
    chipDoneClass:
      "bg-orange-500/5 text-orange-800/60 dark:text-orange-100/60 border-orange-500/20",
    borderClass: "border-l-orange-500",
    badgeClass:
      "bg-orange-500/15 text-orange-700 dark:text-orange-200 border-orange-500/30",
  },
  salesMkt: {
    label: "영업/마케팅팀",
    shortLabel: "영업·마케팅",
    dotClass: "bg-rose-500",
    chipClass:
      "bg-rose-500/15 text-rose-700 dark:text-rose-200 border-rose-500/40",
    chipDoneClass:
      "bg-rose-500/5 text-rose-700/60 dark:text-rose-200/60 border-rose-500/20",
    borderClass: "border-l-rose-500",
    badgeClass:
      "bg-rose-500/15 text-rose-700 dark:text-rose-200 border-rose-500/30",
  },
  logistics: {
    label: "생산/물류팀",
    shortLabel: "물류",
    dotClass: "bg-lime-500",
    chipClass:
      "bg-lime-500/15 text-lime-700 dark:text-lime-200 border-lime-500/40",
    chipDoneClass:
      "bg-lime-500/5 text-lime-700/60 dark:text-lime-200/60 border-lime-500/20",
    borderClass: "border-l-lime-500",
    badgeClass:
      "bg-lime-500/15 text-lime-700 dark:text-lime-200 border-lime-500/30",
  },
  inventory: {
    label: "생산/재고팀",
    shortLabel: "재고",
    dotClass: "bg-yellow-500",
    chipClass:
      "bg-yellow-500/15 text-yellow-700 dark:text-yellow-200 border-yellow-500/40",
    chipDoneClass:
      "bg-yellow-500/5 text-yellow-700/60 dark:text-yellow-200/60 border-yellow-500/20",
    borderClass: "border-l-yellow-500",
    badgeClass:
      "bg-yellow-500/15 text-yellow-700 dark:text-yellow-200 border-yellow-500/30",
  },
  overseas: {
    label: "해외 사업팀",
    shortLabel: "해외",
    dotClass: "bg-blue-500",
    chipClass:
      "bg-blue-500/15 text-blue-700 dark:text-blue-200 border-blue-500/40",
    chipDoneClass:
      "bg-blue-500/5 text-blue-700/60 dark:text-blue-200/60 border-blue-500/20",
    borderClass: "border-l-blue-500",
    badgeClass:
      "bg-blue-500/15 text-blue-700 dark:text-blue-200 border-blue-500/30",
  },
  personal: {
    label: "개인 일정",
    shortLabel: "개인",
    dotClass: "bg-slate-400",
    chipClass:
      "bg-slate-400/15 text-slate-700 dark:text-slate-200 border-slate-400/40",
    chipDoneClass:
      "bg-slate-400/5 text-slate-700/60 dark:text-slate-200/60 border-slate-400/20",
    borderClass: "border-l-slate-400",
    badgeClass:
      "bg-slate-400/15 text-slate-700 dark:text-slate-200 border-slate-400/30",
  },
  holiday: {
    label: "공휴일",
    shortLabel: "휴무",
    dotClass: "bg-red-500",
    chipClass:
      "bg-red-500/15 text-red-700 dark:text-red-200 border-red-500/40",
    chipDoneClass:
      "bg-red-500/10 text-red-700/80 dark:text-red-200/80 border-red-500/30",
    borderClass: "border-l-red-500",
    badgeClass:
      "bg-red-500/15 text-red-700 dark:text-red-200 border-red-500/30",
  },
}

export const DEPT_ORDER: DeptKey[] = [
  "planning",
  "sales",
  "salesMkt",
  "marketing",
  "hr",
  "finance",
  "it",
  "dev",
  "design",
  "purchase",
  "logistics",
  "inventory",
  "overseas",
  "all",
  "personal",
  "holiday",
]
