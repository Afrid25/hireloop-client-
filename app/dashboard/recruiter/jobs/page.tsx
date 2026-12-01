import { Briefcase, Edit2, Trash2, Eye, Clock, Link as LinkIcon } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const statusConfig: Record<string, string> = {
  Active: "text-green-400 border-green-400/20 bg-green-400/10",
  Closed: "text-red-400 border-red-400/20 bg-red-400/10",
  Draft: "text-yellow-400 border-yellow-400/20 bg-yellow-400/10",
}

const jobs = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    status: "Active",
    applicants: 12,
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Product Designer",
    status: "Active",
    applicants: 8,
    posted: "1 week ago",
  },
  {
    id: 3,
    title: "Full-stack Engineer",
    status: "Active",
    applicants: 15,
    posted: "2 weeks ago",
  },
  {
    id: 4,
    title: "DevOps Engineer",
    status: "Closed",
    applicants: 6,
    posted: "3 weeks ago",
  },
  {
    id: 5,
    title: "Mobile Engineer",
    status: "Draft",
    applicants: 0,
    posted: "1 month ago",
  },
]

export default function RecruiterJobsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Jobs</h1>
          <p className="text-white/50">Overview of all your job posts and their performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs px-2.5 py-1 rounded bg-[#5c53fe]/10 text-[#5c53fe] border border-[#5c53fe]/20">
            6 / 10 active job posts
          </span>
          <Link
            href="/dashboard/recruiter/jobs/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#5c53fe] px-4 py-2 text-sm font-medium text-white hover:bg-purple-600 transition-colors"
          >
            <PlusIcon className="size-16" /> Post New Job
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#0a0a0f]/40 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Job Title
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider text-right">
                Applicants
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Date Posted
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-white/3 transition-colors group">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-white">{job.title}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm font-medium text-white">{job.applicants}</div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                      statusConfig[job.status]
                    )}
                  >
                    {job.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-white/50">{job.posted}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/dashboard/jobs/${job.id}/applicants`}
                      className="p-1.5 text-white/50 hover:text-white transition-colors"
                      title="View Applicants"
                    >
                      <Eye size={16} className="text-white/50" />
                    </Link>
                    <Link
                      href={`/dashboard/recruiter/jobs/${job.id}/edit`}
                      className="p-1.5 text-white/50 hover:text-[#5c53fe] transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={16} className="text-white/50" />
                    </Link>
                    <button
                      className="p-1.5 text-white/50 hover:text-red-400 transition-colors"
                      title="Close / Reopen"
                    >
                      <Clock size={16} className="text-white/50" />
                    </button>
                    <button
                      className="p-1.5 text-white/50 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} className="text-white/50" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PlusIcon({ className }: { className?: string }) {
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
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}
