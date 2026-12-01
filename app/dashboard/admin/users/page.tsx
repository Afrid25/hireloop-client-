import { Users, Edit2, Search, Filter, Mail } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const roleConfig: Record<string, string> = {
  Seeker: "text-blue-400 border-blue-400/20 bg-blue-400/10",
  Recruiter: "text-purple-400 border-purple-400/20 bg-purple-400/10",
  Admin: "text-emerald-400 border-emerald-400/20 bg-emerald-400/10",
}

const users = [
  { id: 1, name: "Alex Rivera", email: "alex.rivera@email.com", role: "Seeker", status: "Active", joined: "Mar 14, 2026" },
  { id: 2, name: "Sarah Chen", email: "sarah.chen@email.com", role: "Seeker", status: "Active", joined: "Feb 28, 2026" },
  { id: 3, name: "Marcus Boyd", email: "marcus.boyd@email.com", role: "Recruiter", status: "Active", joined: "Jan 20, 2026" },
  { id: 4, name: "Elena Ruiz", email: "elena.ruiz@email.com", role: "Recruiter", status: "Suspended", joined: "Dec 10, 2025" },
  { id: 5, name: "David Park", email: "david.park@email.com", role: "Seeker", status: "Active", joined: "Nov 05, 2025" },
  { id: 6, name: "Jessica Lin", email: "jessica.lin@email.com", role: "Admin", status: "Active", joined: "Oct 22, 2025" },
]

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Users</h1>
          <p className="text-white/50">Search, filter, and manage all platform users.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              placeholder="Search by email..."
              className="pl-9 pr-3 py-2 rounded-lg border border-white/10 bg-[#0a0a0f]/40 text-sm text-white focus:outline-none focus:border-[#5c53fe] w-64"
            />
          </div>
          <select className="px-3 py-2 rounded-lg border border-white/10 bg-[#0a0a0f]/40 text-sm text-white focus:outline-none focus:border-[#5c53fe]">
            <option>All Roles</option>
            <option>Seeker</option>
            <option>Recruiter</option>
            <option>Admin</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#0a0a0f]/40 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Join Date
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-xs font-medium text-white/50 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => {
              const cfg = roleConfig[user.role]
              return (
                <tr key={user.id} className="hover:bg-white/3 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/5">
                        <Mail size={20} className="text-white/40" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-white">{user.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                        cfg
                      )}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-white/50">{user.joined}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
                        user.status === "Active"
                          ? "text-green-400 border-green-400/20 bg-green-400/10"
                          : "text-red-400 border-red-400/20 bg-red-400/10"
                      )}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/dashboard/admin/users/${user.id}`}
                        className="p-1.5 text-white/50 hover:text-[#5c53fe] transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={16} className="text-white/50" />
                      </Link>
                      <button
                        className={cn(
                          "p-1.5 rounded text-white/50 transition-colors",
                          user.status === "Active"
                            ? "hover:text-red-400"
                            : "hover:text-green-400"
                        )}
                        title={user.status === "Active" ? "Suspend" : "Activate"}
                      >
                        {user.status === "Active" ? <XIcon className="size-16" /> : <CheckIcon className="size-16" />}
                      </button>
                    </div>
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

function XIcon({ className }: { className?: string }) {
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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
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
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
