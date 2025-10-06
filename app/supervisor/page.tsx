"use client"

import { PermissionGuard } from "@/components/auth/permission-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { SupervisorDashboard } from "@/components/dashboard/supervisor-dashboard"

export default function SupervisorPage() {
  return (
    <PermissionGuard requiredRole="supervisor">
      <DashboardLayout>
        <SupervisorDashboard />
      </DashboardLayout>
    </PermissionGuard>
  )
}
