import { User, Edit3, PieChart, BarChart3, Briefcase, Clock, Award, Mail } from "lucide-react"
import Link from "next/link"
import { StatCard } from "@/components/dashboard/stat-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function SeekerDashboardPage() {
  const user = {
    name: "Alex Rivera",
    email: "alex.rivera@email.com",
    role: "Seeker",
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-white/50">Welcome back, {user.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/seeker/jobs"
            className="inline-flex items-center gap-2 rounded-lg bg-[#5c53fe] px-4 py-2 text-sm font-medium text-white hover:bg-purple-600 transition-colors"
          >
            <Briefcase size={16} /> Browse Jobs
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Saved Jobs"
          value="12"
          change="+2 this week"
          changePositive
          icon={<BookmarkIcon className="size-5" />}
        />
        <StatCard
          title="Applications"
          value="24"
          change="+3 this week"
          changePositive
          icon={<Briefcase className="size-5" />}
        />
        <StatCard
          title="Interviews"
          value="3"
          change="+1 this week"
          changePositive
          icon={<Clock className="size-5" />}
        />
        <StatCard
          title="Offers Received"
          value="1"
          changePositive
          icon={<Award className="size-5" />}
        />
      </div>

      {/* Profile Card + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Profile Card */}
        <div className="lg:col-span-4 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <div className="flex flex-col items-center gap-3 mb-4">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/5">
                <User size={40} className="text-white/40" />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#5c53fe] text-white text-[10px] border border-[#010103]" />
            </div>
            <h2 className="text-base font-bold text-white">{user.name}</h2>
            <p className="text-xs text-white/50">{user.email}</p>
            <span className="text-xs px-2 py-0.5 rounded bg-[#5c53fe]/10 text-[#5c53fe]">
              {user.role}
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-white/50">
                <Mail size={14} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm">Email</p>
                <p className="text-white/50 text-xs">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-white/50">
                <Briefcase size={14} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm">Role</p>
                <p className="text-white/50 text-xs">{user.role}</p>
              </div>
            </div>
          </div>
          <Link
            href="/dashboard/seeker/settings"
            className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            <Edit3 size={14} /> Edit Profile
          </Link>
        </div>

        {/* Right: Application Status Chart */}
        <div className="lg:col-span-8 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-white mb-4">Application Status</h2>
          <div className="flex items-end gap-2 h-48 px-2">
            {[25, 40, 15, 12, 8].map((pct, i) => {
              const labels = ["Applied", "Under Review", "Shortlisted", "Rejected", "Offered"]
              const colors = ["#5c53fe", "#f59e0b", "#10b981", "#ef4444", "#22c55e"]
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1.5"
                  style={{ flexBasis: `${pct}%` }}
                >
                  <div
                    className="w-full rounded-t-lg"
                    style={{
                      height: `${pct * 2}px`,
                      background:
                        "linear-gradient(to top, " + colors[i] + ", " + colors[i] + "80)",
                    }}
                  />
                  <span className="text-xs text-white/50">{pct}%</span>
                  <span className="text-xs text-white/40 rotate-45 transform -translate-y-1">{labels[i]}</span>
                </div>
              )
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-xs">
            {[
              { label: "Applied", color: "#5c53fe" },
              { label: "Under Review", color: "#f59e0b" },
              { label: "Shortlisted", color: "#10b981" },
              { label: "Rejected", color: "#ef4444" },
              { label: "Offered", color: "#22c55e" },
            ].map((s) => (
              <span key={s.label} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="lg:col-span-12">
        <RecentActivity
          items={[
            {
              title: "Application reviewed",
              subtitle: "Senior Frontend Engineer at Acme Corp",
              time: "2 hours ago",
              status: "review",
            },
            {
              title: "New job saved",
              subtitle: "Product Designer at Stripe",
              time: "5 hours ago",
              status: "info",
            },
            {
              title: "Interview scheduled",
              subtitle: "Full-stack Engineer at Vercel",
              time: "1 day ago",
              status: "shortlisted",
            },
            {
              title: "Application submitted",
              subtitle: "Software Engineer at Shopify",
              time: "3 days ago",
              status: "applied",
            },
            {
              title: "Offer received",
              subtitle: "Frontend Engineer at Linear",
              time: "1 week ago",
              status: "offered",
            },
          ]}
        />
      </div>
    </div>
  )
}

function BookmarkIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  )
}
