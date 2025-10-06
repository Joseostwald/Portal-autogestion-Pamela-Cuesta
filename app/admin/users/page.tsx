"use client"

// Página de Gestión de Usuarios - Portal RRHH 911
// Versión: 1.1.0
// Fecha: 2025-01-09

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, UserPlus, Edit, Trash2 } from "lucide-react"

export default function UsersManagementPage() {
  const users = [
    { id: 1, name: "Juan Pérez", email: "juan.perez@institucion911.com", role: "Empleado", status: "Activo" },
    { id: 2, name: "María González", email: "maria.gonzalez@institucion911.com", role: "Supervisor", status: "Activo" },
    {
      id: 3,
      name: "Carlos Rodríguez",
      email: "carlos.rodriguez@institucion911.com",
      role: "Administrador",
      status: "Activo",
    },
    { id: 4, name: "Ana Martínez", email: "ana.martinez@institucion911.com", role: "Empleado", status: "Inactivo" },
  ]

  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
            <p className="text-muted-foreground">Administrar usuarios y roles del sistema</p>
          </div>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Nuevo Usuario
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Lista de Usuarios</span>
            </CardTitle>
            <CardDescription>Gestiona los usuarios del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary">{user.role}</Badge>
                      <Badge variant={user.status === "Activo" ? "default" : "outline"}>{user.status}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 bg-transparent">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
