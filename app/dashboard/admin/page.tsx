import { Users, Building2, Briefcase, CreditCard, BarChart3, Activity, Mail } from "lucide-react"
import Link from "next/link"
import { StatCard } from "@/components/dashboard/stat-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-white/50">Platform overview and moderation</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/admin/users"
            className="inline-flex items-center gap-2 rounded-lg bg-[#5c53fe] px-4 py-2 text-sm font-medium text-white hover:bg-purple-600 transition-colors"
          >
            <Users size={16} /> Manage Users
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Users"
          value="1,240"
          change="+12% this month"
          changePositive
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="Recruiters"
          value="86"
          change="+4 this week"
          changePositive
          icon={<Building2 className="size-5" />}
        />
        <StatCard
          title="Companies"
          value="142"
          change="+6 this week"
          changePositive
          icon={<Building2 className="size-5" />}
        />
        <StatCard
          title="Jobs Posted"
          value="312"
          change="+18 this week"
          changePositive
          icon={<Briefcase className="size-5" />}
        />
        <StatCard
          title="Platform Revenue"
          value="$42.6K"
          change="+22% this month"
          changePositive
          icon={<CreditCard className="size-5" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Job posts per category (Bar chart) */}
        <div className="lg:col-span-6 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-white mb-4">Job Posts by Category</h2>
          <div className="flex items-end gap-2 h-48 px-2">
            {[
              { cat: "Engineering", count: 45 },
              { cat: "Design", count: 32 },
              { cat: "Marketing", count: 28 },
              { cat: "Sales", count: 22 },
              { cat: "Product", count: 19 },
              { cat: "Ops", count: 14 },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2"
                style={{ flexBasis: `${(item.count / 45) * 100}%` }}
              >
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${(item.count / 45) * 160}px`,
                    background: "linear-gradient(to top, #5c53fe, #5c53fe60)",
                  }}
                />
                <span className="text-xs font-medium text-white">{item.count}</span>
                <span className="text-xs text-white/40 rotate-45 transform -translate-y-1">{item.cat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: New user registrations (Line chart) */}
        <div className="lg:col-span-6 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-white mb-4">New User Registrations (30 days)</h2>
          <div className="flex items-end gap-1 h-48 px-2">
            {[
              { day: "Mon", val: 12 },
              { day: "Tue", val: 18 },
              { day: "Wed", val: 15 },
              { day: "Thu", val: 24 },
              { day: "Fri", val: 30 },
              { day: "Sat", val: 22 },
              { day: "Sun", val: 16 },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2"
                style={{ flexBasis: `${(item.val / 30) * 100}%` }}
              >
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${(item.val / 30) * 160}px`,
                    background: "linear-gradient(to top, #10b981, #10b98160)",
                  }}
                />
                <span className="text-xs font-medium text-white">{item.val}</span>
                <span className="text-xs text-white/40 rotate-45 transform -translate-y-1">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="lg:col-span-12">
        <RecentActivity
          items={[
            {
              title: "Pro subscription payment",
              subtitle: "alex.rivera@email.com · $19.00",
              time: "1 hour ago",
              status: "offered",
            },
            {
              title: "Growth plan payment",
              subtitle: "Acme Corp · $49.00",
              time: "3 hours ago",
              status: "applied",
            },
            {
              title: "Premium subscription payment",
              subtitle: "sarah.chen@email.com · $39.00",
              time: "5 hours ago",
              status: "offered",
            },
            {
              title: "Enterprise plan payment",
              subtitle: "Vercel Inc · $149.00",
              time: "1 day ago",
              status: "applied",
            },
            {
              title: "Pro subscription payment",
              subtitle: "marcus.boyd@email.com · $19.00",
              time: "2 days ago",
              status: "review",
            },
          ]}
        />
      </div>
    </div>
  )
}
