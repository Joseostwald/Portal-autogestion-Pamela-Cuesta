"use client"

import type React from "react"

import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface PermissionGuardProps {
  children: React.ReactNode
  requiredPermission?: string
  requiredRole?: "empleado" | "supervisor" | "admin"
  fallback?: React.ReactNode
}

export function PermissionGuard({ children, requiredPermission, requiredRole, fallback }: PermissionGuardProps) {
  const { user, isLoading, hasPermission } = useAuth()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/login")
        return
      }
      setIsChecking(false)
    }
  }, [user, isLoading, router])

  if (isLoading || isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Verificar rol requerido
  if (requiredRole && user.role !== requiredRole) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h2>
            <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
          </div>
        </div>
      )
    )
  }

  // Verificar permiso específico
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h2>
            <p className="text-gray-600">No tienes los permisos necesarios para ver este contenido.</p>
          </div>
        </div>
      )
    )
  }

  return <>{children}</>
}
