"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Calendar,
  CreditCard,
  User,
  Bell,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowRight,
  Upload,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth-provider"

export function EmployeeDashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-8 p-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">¡Bienvenido, {user?.name}!</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            {user?.position} • {user?.department}
          </p>
        </div>
        <div className="hidden md:block">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Último acceso</p>
            <p className="font-semibold">Hoy, 9:30 AM</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solicitudes Activas</CardTitle>
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="h-4 w-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">2 permisos, 1 certificación</p>
            <div className="mt-3">
              <Badge variant="secondary" className="text-xs">
                En proceso
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aprobadas</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <p className="text-xs text-muted-foreground mt-1">Este mes</p>
            <div className="mt-3 flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+2 vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documentos</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">Disponibles para descargar</p>
            <div className="mt-3">
              <Link href="/documents">
                <Button variant="ghost" size="sm" className="h-7 text-xs px-2">
                  Ver documentos <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notificaciones</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Bell className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2</div>
            <p className="text-xs text-muted-foreground mt-1">Nuevas notificaciones</p>
            <div className="mt-3">
              <Badge className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-100">Ver ahora</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Acciones Rápidas</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/requests/permissions" className="group">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 h-full">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-blue-100 rounded-2xl group-hover:bg-blue-200 transition-colors">
                    <Calendar className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Solicitar Permiso</h3>
                    <p className="text-sm text-muted-foreground mt-1">Permisos personales o licencias médicas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/requests/certifications" className="group">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 h-full">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-green-100 rounded-2xl group-hover:bg-green-200 transition-colors">
                    <FileText className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Certificaciones</h3>
                    <p className="text-sm text-muted-foreground mt-1">Certificados laborales y constancias</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/pay" className="group">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 h-full">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-purple-100 rounded-2xl group-hover:bg-purple-200 transition-colors">
                    <CreditCard className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Ver Nómina</h3>
                    <p className="text-sm text-muted-foreground mt-1">Consulta tus volantes de pago</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/profile/update" className="group">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 h-full">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-orange-100 rounded-2xl group-hover:bg-orange-200 transition-colors">
                    <User className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Mi Perfil</h3>
                    <p className="text-sm text-muted-foreground mt-1">Actualiza tu información personal</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Mis Solicitudes Recientes
            </CardTitle>
            <CardDescription>Estado de tus últimas solicitudes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg mt-1">
                  <Calendar className="h-4 w-4 text-yellow-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold">Permiso Personal</p>
                  <p className="text-sm text-muted-foreground">15-16 de Enero, 2025</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 2 horas</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                <Clock className="mr-1 h-3 w-3" />
                Pendiente
              </Badge>
            </div>

            <div className="flex items-start justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg mt-1">
                  <FileText className="h-4 w-4 text-green-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold">Certificación Laboral</p>
                  <p className="text-sm text-muted-foreground">Para trámite bancario</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 3 días</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Aprobada
              </Badge>
            </div>

            <div className="flex items-start justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg mt-1">
                  <Calendar className="h-4 w-4 text-blue-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold">Vacaciones</p>
                  <p className="text-sm text-muted-foreground">5-9 de Enero, 2025</p>
                  <p className="text-xs text-muted-foreground">Solicitado hace 1 semana</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Aprobada
              </Badge>
            </div>

            <Link href="/requests">
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Ver Todas las Solicitudes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-purple-600" />
              Notificaciones
            </CardTitle>
            <CardDescription>Actualizaciones importantes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-green-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-green-900">Solicitud Aprobada</p>
                  <p className="text-sm text-green-800">
                    Tu certificación laboral ha sido aprobada y está lista para descargar
                  </p>
                  <p className="text-xs text-green-700 mt-2">Hace 1 hora</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="h-4 w-4 text-blue-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-blue-900">Nuevo Documento</p>
                  <p className="text-sm text-blue-800">Tu volante de pago de enero está disponible</p>
                  <p className="text-xs text-blue-700 mt-2">Hace 2 días</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg border-2 border-orange-200">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Upload className="h-4 w-4 text-orange-700" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-orange-900">Recordatorio</p>
                  <p className="text-sm text-orange-800">Actualiza tu información de contacto en tu perfil</p>
                  <p className="text-xs text-orange-700 mt-2">Hace 1 semana</p>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-4 bg-transparent">
              Ver Todas las Notificaciones
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
