import { Clock, CheckCircle2, XCircle, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

interface ActivityItem {
  title: string
  subtitle: string
  time: string
  status?: "applied" | "review" | "shortlisted" | "offered" | "rejected" | "info"
  avatar?: string
}

const statusIcon: Record<string, React.ReactNode> = {
  applied: <Mail size={16} className="text-blue-400" />,
  review: <Clock size={16} className="text-yellow-400" />,
  shortlisted: <CheckCircle2 size={16} className="text-green-400" />,
  offered: <CheckCircle2 size={16} className="text-emerald-500" />,
  rejected: <XCircle size={16} className="text-red-400" />,
  info: <Mail size={16} className="text-slate-400" />,
}

const statusColor: Record<string, string> = {
  applied: "text-blue-400",
  review: "text-yellow-400",
  shortlisted: "text-green-400",
  offered: "text-emerald-500",
  rejected: "text-red-400",
  info: "text-slate-400",
}

interface RecentActivityProps {
  items: ActivityItem[]
}

export function RecentActivity({ items }: RecentActivityProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
        Recent Activity
      </h2>
      <div className="flex flex-col gap-2.5 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-4 shadow-sm">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0"
          >
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border",
                statusColor[item.status || "info"]
              )}
            >
              {statusIcon[item.status || "info"]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{item.title}</p>
              <p className="text-xs text-white/50 truncate">{item.subtitle}</p>
            </div>
            <span className="text-xs font-mono text-white/40">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
