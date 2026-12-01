import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changePositive?: boolean
  icon: React.ReactNode
  variant?: "default" | "primary"
}

export function StatCard({
  title,
  value,
  change,
  changePositive = true,
  icon,
  variant = "default",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm transition hover:border-white/10",
        variant === "primary" && "border-[#5c53fe] bg-[#0a0a0f]/60"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white">
            {icon}
          </div>
          <h3 className="text-sm font-medium text-white/60">{title}</h3>
        </div>
        {change && (
          <span
            className={cn(
              "text-xs font-medium flex items-center gap-1",
              changePositive ? "text-green-400" : "text-red-400"
            )}
          >
            {changePositive ? <span className="text-xs">▲</span> : <span className="text-xs">▼</span>}
            {change}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-white">{value}</span>
      </div>
    </div>
  )
}
