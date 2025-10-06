"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  Calendar,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

export function SupervisorDashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-8 p-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Panel de Supervisión</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            {user?.name} • {user?.position} • {user?.department}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mi Equipo</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">Empleados supervisados</p>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">
                  JP
                </div>
                <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">
                  MG
                </div>
                <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">
                  CR
                </div>
                <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">
                  +9
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solicitudes Pendientes</CardTitle>
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-4 w-4 text-yellow-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-muted-foreground mt-1">Requieren tu aprobación</p>
            <div className="mt-4">
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                3 urgentes
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rendimiento</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground mt-1">Eficiencia del equipo</p>
            <div className="mt-4 flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+3% vs mes anterior</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Requests */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-orange-600" />
                Solicitudes Pendientes de Aprobación
              </CardTitle>
              <CardDescription className="mt-2">Solicitudes que requieren tu revisión inmediata</CardDescription>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              8 pendientes
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Calendar className="h-6 w-6 text-blue-700" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg">Juan Pérez</h3>
                    <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Permiso Personal</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">15-16 de Enero, 2025 • 2 días</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 2 horas</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <XCircle className="h-4 w-4" />
                  Rechazar
                </Button>
                <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Aprobar
                </Button>
              </div>
            </div>
          </div>

          <div className="p-5 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <FileText className="h-6 w-6 text-purple-700" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg">María González</h3>
                    <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Certificación Laboral</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Para trámite bancario</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 5 horas</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <XCircle className="h-4 w-4" />
                  Rechazar
                </Button>
                <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Aprobar
                </Button>
              </div>
            </div>
          </div>

          <div className="p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Calendar className="h-6 w-6 text-green-700" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg">Carlos Rodríguez</h3>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Vacaciones</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">20-24 de Enero, 2025 • 5 días</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 1 día</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                  <XCircle className="h-4 w-4" />
                  Rechazar
                </Button>
                <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Aprobar
                </Button>
              </div>
            </div>
          </div>

          <Link href="/supervisor">
            <Button variant="outline" size="lg" className="w-full mt-4 bg-transparent">
              Ver Todas las Solicitudes (5 más)
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Team Overview */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-600" />
            Estado del Equipo
          </CardTitle>
          <CardDescription>Vista general de tu equipo de trabajo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-lg">
                  JP
                </div>
                <div>
                  <p className="font-bold">Juan Pérez</p>
                  <p className="text-xs text-muted-foreground">Operador</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Activo
              </Badge>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  MG
                </div>
                <div>
                  <p className="font-bold">María González</p>
                  <p className="text-xs text-muted-foreground">Operadora</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Activo
              </Badge>
            </div>

            <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg border-2 border-orange-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg">
                  CR
                </div>
                <div>
                  <p className="font-bold">Carlos Rodríguez</p>
                  <p className="text-xs text-muted-foreground">Técnico</p>
                </div>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                <Clock className="mr-1 h-3 w-3" />
                En Permiso
              </Badge>
            </div>
          </div>

          <Link href="/supervisor">
            <Button variant="outline" size="lg" className="w-full mt-6 bg-transparent">
              Ver Equipo Completo (9 más)
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
