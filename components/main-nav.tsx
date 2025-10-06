"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Shield } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export function MainNav() {
  const pathname = usePathname()
  const { user } = useAuth()

  const routes = [
    {
      href: "/dashboard",
      label: "Dashboard",
      active: pathname === "/dashboard",
      roles: ["Empleado", "Supervisor", "Administrador"],
    },
    {
      href: "/requests",
      label: "Solicitudes",
      active: pathname?.startsWith("/requests"),
      roles: ["Empleado", "Supervisor", "Administrador"],
    },
    {
      href: "/documents",
      label: "Documentos",
      active: pathname?.startsWith("/documents"),
      roles: ["Empleado", "Supervisor", "Administrador"],
    },
    {
      href: "/pay",
      label: "Nómina",
      active: pathname === "/pay",
      roles: ["Empleado", "Supervisor", "Administrador"],
    },
    {
      href: "/profile",
      label: "Mi Perfil",
      active: pathname?.startsWith("/profile"),
      roles: ["Empleado", "Supervisor", "Administrador"],
    },
    {
      href: "/supervisor",
      label: "Supervisión",
      active: pathname === "/supervisor",
      roles: ["Supervisor"],
    },
    {
      href: "/rrhh",
      label: "RRHH",
      active: pathname?.startsWith("/rrhh"),
      roles: ["Administrador"],
    },
    {
      href: "/admin",
      label: "Administración",
      active: pathname?.startsWith("/admin"),
      roles: ["Administrador"],
    },
  ]

  const filteredRoutes = routes.filter((route) => user && route.roles.includes(user.role))

  return (
    <div className="flex items-center gap-6">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <span className="font-bold text-lg">Portal RRHH</span>
      </Link>
      <nav className="flex items-center space-x-1 lg:space-x-2">
        {filteredRoutes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-md",
              route.active ? "bg-blue-100 text-blue-700" : "text-muted-foreground",
            )}
          >
            {route.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
