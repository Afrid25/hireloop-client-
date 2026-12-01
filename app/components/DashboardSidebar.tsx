"use client"

import { useEffect, useState } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarInput,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"
import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  FileText,
  CreditCard,
  Settings,
  Building2,
  Users,
  LogOut,
  Search,
  Home,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"

type Role = "seeker" | "recruiter" | "admin"

interface MenuItem {
  name: string
  url: string
  icon: React.ReactNode
}

const ROLE_NAV: Record<Role, MenuItem[]> = {
  seeker: [
    { name: "Dashboard", url: "/dashboard/seeker", icon: <LayoutDashboard size={16} /> },
    { name: "Jobs", url: "/dashboard/seeker/jobs", icon: <Briefcase size={16} /> },
    { name: "Saved Jobs", url: "/dashboard/seeker/saved", icon: <Bookmark size={16} /> },
    { name: "Applications", url: "/dashboard/seeker/applications", icon: <FileText size={16} /> },
    { name: "Billing", url: "/dashboard/seeker/billing", icon: <CreditCard size={16} /> },
    { name: "Settings", url: "/dashboard/seeker/settings", icon: <Settings size={16} /> },
  ],
  recruiter: [
    { name: "Dashboard", url: "/dashboard/recruiter", icon: <LayoutDashboard size={16} /> },
    { name: "Manage Jobs", url: "/dashboard/recruiter/jobs", icon: <Briefcase size={16} /> },
    { name: "Applications", url: "/dashboard/recruiter/applications", icon: <FileText size={16} /> },
    { name: "Settings", url: "/dashboard/recruiter/settings", icon: <Settings size={16} /> },
  ],
  admin: [
    { name: "Dashboard", url: "/dashboard/admin", icon: <LayoutDashboard size={16} /> },
    { name: "Users", url: "/dashboard/admin/users", icon: <Users size={16} /> },
    { name: "Companies", url: "/dashboard/admin/companies", icon: <Building2 size={16} /> },
    { name: "Jobs", url: "/dashboard/admin/jobs", icon: <Briefcase size={16} /> },
    { name: "Payments", url: "/dashboard/admin/payments", icon: <CreditCard size={16} /> },
    { name: "Settings", url: "/dashboard/admin/settings", icon: <Settings size={16} /> },
  ],
}

const PUBLIC_NAV: MenuItem[] = [
  { name: "Home", url: "/", icon: <Home size={16} /> },
  { name: "Browse Jobs", url: "/jobs", icon: <Briefcase size={16} /> },
  { name: "Companies", url: "/companies", icon: <Building2 size={16} /> },
  { name: "Pricing", url: "/pricing", icon: <CreditCard size={16} /> },
]

export function DashboardSidebar() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const user = session?.user
  const role = mounted ? (((user as any)?.role as Role) ?? "seeker") : "seeker"
  const navItems = ROLE_NAV[role]
  const isActive = (url: string) => pathname === url || pathname.startsWith(url + "/")

  return (
    <Sidebar className="w-[16rem]">
      <SidebarHeader className="px-4 py-6 flex flex-col gap-1">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Hireloop"
            width={32}
            height={32}
            priority
            className="h-8 w-8 object-contain"
          />
          <span className="text-sm font-bold text-white tracking-tight">HireLoop</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-1 flex flex-col">
        {/* User Profile */}
        <div className="px-4 py-4 flex flex-col gap-2 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image
                src={user?.image || "/images/logo.png"}
                alt="Avatar"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover border border-white/10"
              />
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#5c53fe] text-white text-[10px] border border-[#010103]">
                <span className="sr-only">Online</span>
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name || "User"}</p>
              <p className="text-xs text-white/50 truncate">{user?.email || ""}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-xs text-white/70">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
          </div>
        </div>

        {/* Role Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  isActive={isActive(item.url)}
                  render={
                    <Link
                      href={item.url}
                      className="flex items-center gap-2.5 w-full"
                    >
                      {item.icon}
                      <span>{item.name}</span>
                      <ChevronRight size={14} className="ml-auto text-white/30" />
                    </Link>
                  }
                />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator className="my-3" />

        {/* Public Pages */}
        

        
      </SidebarContent>

      <SidebarFooter className="px-4 py-4 border-t border-white/5">
        <button
          onClick={() => {
            // signOut handled by better-auth; redirect to sign-in
            window.location.href = "/api/auth/sign-out"
          }}
          className="flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/5 hover:text-white transition-colors"
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </button>
      </SidebarFooter>
    </Sidebar>
  )
}
