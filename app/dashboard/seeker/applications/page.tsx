import { Link as LinkIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const statusConfig: Record<string, { label: string; color: string }> = {
  Applied: { label: "Applied", color: "text-blue-400 border-blue-400/20 bg-blue-400/10" },
  "Under Review": { label: "Under Review", color: "text-yellow-400 border-yellow-400/20 bg-yellow-400/10" },
  Shortlisted: { label: "Shortlisted", color: "text-green-400 border-green-400/20 bg-green-400/10" },
  Rejected: { label: "Rejected", color: "text-red-400 border-red-400/20 bg-red-400/10" },
  Offered: { label: "Offered", color: "text-emerald-500 border-emerald-500/20 bg-emerald-500/10" },
}

const applications = [
  {
    id: 1,
    job: "Senior Frontend Engineer",
    company: "Acme Corp",
    applied: "3 days ago",
    status: "Under Review",
  },
  {
    id: 2,
    job: "Product Designer",
    company: "Stripe",
    applied: "1 week ago",
    status: "Shortlisted",
  },
  {
    id: 3,
    job: "Full-stack Engineer",
    company: "Vercel",
    applied: "2 weeks ago",
    status: "Offered",
  },
  {
    id: 4,
    job: "DevOps Engineer",
    company: "Shopify",
    applied: "3 weeks ago",
    status: "Rejected",
  },
  {
    id: 5,
    job: "Mobile Engineer",
    company: "Linear",
    applied: "1 month ago",
    status: "Applied",
  },
]

export default function SeekerApplicationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">My Applications</h1>
          <p className="text-white/50">Track the status of your submitted applications.</p>
        </div>
        <Link
          href="/dashboard/seeker/jobs"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
        >
          <LinkIcon size={16} /> Browse Jobs
        </Link>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#0a0a0f]/40 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Job Title
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Date Applied
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {applications.map((app) => {
              const cfg = statusConfig[app.status]
              return (
                <tr key={app.id} className="hover:bg-white/3 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-white">{app.job}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-white">{app.company}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-white/50">{app.applied}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                        cfg.color
                      )}
                    >
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/jobs/${app.id}`}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#5c53fe] hover:underline"
                    >
                      View Details <LinkIcon size={14} className="text-[#5c53fe]" />
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
