"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import { Users, FileText, Shield, Settings, TrendingUp, AlertTriangle } from "lucide-react"
import Link from "next/link"

export function AdminDashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Panel de Administración</h1>
        <p className="text-muted-foreground">
          Bienvenido, {user?.name}. Administra el sistema y supervisa todas las operaciones
        </p>
      </div>

      {/* Métricas del Sistema */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">+12 este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solicitudes Totales</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+89 esta semana</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eficiencia Sistema</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">uptime del sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas Activas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">requieren atención</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Gestión de Usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Gestión de Usuarios</CardTitle>
            <CardDescription>Administrar usuarios y permisos del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Empleados</span>
                <Badge>120</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Supervisores</span>
                <Badge>25</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Administradores</span>
                <Badge>11</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Usuarios Activos Hoy</span>
                <Badge className="bg-green-100 text-green-800">142</Badge>
              </div>
            </div>
            <Link href="/admin/users">
              <Button className="w-full mt-4">
                <Users className="mr-2 h-4 w-4" />
                Gestionar Usuarios
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Estado del Sistema */}
        <Card>
          <CardHeader>
            <CardTitle>Estado del Sistema</CardTitle>
            <CardDescription>Monitoreo y configuración del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Servidor Principal</span>
                <Badge className="bg-green-100 text-green-800">Operativo</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Base de Datos</span>
                <Badge className="bg-green-100 text-green-800">Operativo</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Servicios API</span>
                <Badge className="bg-green-100 text-green-800">Operativo</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Último Backup</span>
                <Badge variant="outline">Hace 2 horas</Badge>
              </div>
            </div>
            <Link href="/admin/system">
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                <Settings className="mr-2 h-4 w-4" />
                Configurar Sistema
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Herramientas de Administración */}
      <Card>
        <CardHeader>
          <CardTitle>Herramientas de Administración</CardTitle>
          <CardDescription>Acceso rápido a funciones administrativas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/admin/users">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Gestión de Usuarios
              </Button>
            </Link>
            <Link href="/admin/reports">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Reportes del Sistema
              </Button>
            </Link>
            <Link href="/admin/security">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Shield className="mr-2 h-4 w-4" />
                Configuración de Seguridad
              </Button>
            </Link>
            <Link href="/admin/system">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Configuración del Sistema
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
