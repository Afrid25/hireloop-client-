import { Building2, Briefcase, Users, BarChart3, Clock, Mail, Edit3 } from "lucide-react"
import Link from "next/link"
import { StatCard } from "@/components/dashboard/stat-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function RecruiterDashboardPage() {
  const company = {
    name: "Acme Corp",
    industry: "Fintech",
    location: "Remote",
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-white/50">Welcome back, {company.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/recruiter/jobs/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#5c53fe] px-4 py-2 text-sm font-medium text-white hover:bg-purple-600 transition-colors"
          >
            <Briefcase size={16} /> Post a Job
          </Link>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Job Posts"
          value="8"
          change="+1 this month"
          changePositive
          icon={<Building2 className="size-5" />}
        />
        <StatCard
          title="Total Applicants"
          value="42"
          change="+5 this week"
          changePositive
          icon={<Users className="size-5" />}
        />
        <StatCard
          title="Active Jobs"
          value="6"
          icon={<Briefcase className="size-5" />}
        />
        <StatCard
          title="Jobs Closed"
          value="2"
          changePositive
          icon={<Clock className="size-5" />}
        />
      </div>

      {/* Company Card + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Company Card */}
        <div className="lg:col-span-4 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <div className="flex flex-col items-center gap-3 mb-4">
            <div className="h-20 w-20 rounded-xl bg-white/10 flex items-center justify-center overflow-hidden border border-white/5">
              <Building2 size={40} className="text-white/40" />
            </div>
            <h2 className="text-base font-bold text-white">{company.name}</h2>
            <p className="text-xs text-white/50">{company.industry}</p>
            <span className="text-xs px-2 py-0.5 rounded bg-green-500/10 text-green-400 border border-green-500/20">
              Approved
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-white/50">
                <Briefcase size={14} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm">Industry</p>
                <p className="text-white/50 text-xs">{company.industry}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-white/50">
                <Clock size={14} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm">Location</p>
                <p className="text-white/50 text-xs">{company.location}</p>
              </div>
            </div>
          </div>
          <Link
            href="/dashboard/recruiter/company"
            className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            <Edit3 size={14} /> Edit Company
          </Link>
        </div>

        {/* Right: Applicants per Job Chart */}
        <div className="lg:col-span-8 rounded-xl border border-white/5 bg-[#0a0a0f]/40 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Applicants per Job (30 days)</h2>
          </div>
          <div className="flex items-end gap-3 h-48 px-2">
            {[
              { name: "Senior Frontend", count: 12 },
              { name: "Product Designer", count: 8 },
              { name: "Full-stack Engineer", count: 15 },
              { name: "DevOps Engineer", count: 6 },
              { name: "Mobile Engineer", count: 9 },
            ].map((job, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2"
                style={{ flexBasis: `${(job.count / 15) * 100}%` }}
              >
                <div
                  className="w-full rounded-t-lg"
                  style={{
                    height: `${(job.count / 15) * 160}px`,
                    background: "linear-gradient(to top, #5c53fe, #5c53fe60)",
                  }}
                />
                <span className="text-xs font-medium text-white">{job.count}</span>
                <span className="text-xs text-white/40 rotate-45 transform -translate-y-1">{job.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full bg-[#5c53fe]" />
            <span className="text-white/50">Applicants</span>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="lg:col-span-12">
        <RecentActivity
          items={[
            {
              title: "Sarah Chen applied",
              subtitle: "Senior Frontend Engineer",
              time: "30 minutes ago",
              status: "applied",
            },
            {
              title: "Marcus Boyd applied",
              subtitle: "Product Designer",
              time: "2 hours ago",
              status: "applied",
            },
            {
              title: "Elena Ruiz moved to shortlist",
              subtitle: "Full-stack Engineer",
              time: "5 hours ago",
              status: "shortlisted",
            },
            {
              title: "David Park applied",
              subtitle: "DevOps Engineer",
              time: "1 day ago",
              status: "applied",
            },
            {
              title: "Jessica Lin rejected",
              subtitle: "Mobile Engineer",
              time: "2 days ago",
              status: "rejected",
            },
          ]}
        />
      </div>
    </div>
  )
}
