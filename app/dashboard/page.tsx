"use client"

import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/dashboard-layout"
import { EmployeeDashboard } from "@/components/dashboard/employee-dashboard"
import { SupervisorDashboard } from "@/components/dashboard/supervisor-dashboard"
import { AdminDashboard } from "@/components/dashboard/admin-dashboard"

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const getDashboardComponent = () => {
    switch (user.role) {
      case "supervisor":
        return <SupervisorDashboard />
      case "admin":
        return <AdminDashboard />
      default:
        return <EmployeeDashboard />
    }
  }

  return <DashboardLayout>{getDashboardComponent()}</DashboardLayout>
}
