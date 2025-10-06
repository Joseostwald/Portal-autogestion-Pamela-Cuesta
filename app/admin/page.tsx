import { DashboardLayout } from "@/components/dashboard-layout"
import { PermissionGuard } from "@/components/auth/permission-guard"
import { PERMISSIONS } from "@/lib/auth/roles"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Settings, BarChart3 } from "lucide-react"

export default function AdminPage() {
  return (
    <DashboardLayout>
      <PermissionGuard
        permission={PERMISSIONS.MANAGE_USERS}
        fallback={
          <div className="container py-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-red-600">Acceso Denegado</h1>
              <p className="text-muted-foreground mt-2">No tienes permisos para acceder a esta página.</p>
              <p className="text-sm text-muted-foreground mt-1">
                Solo los administradores pueden acceder a esta sección.
              </p>
            </div>
          </div>
        }
      >
        <div className="container py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Panel de Administración</h1>
            <p className="text-muted-foreground">Gestiona configuraciones y reportes del sistema</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configuración del Sistema
                </CardTitle>
                <CardDescription>Configura parámetros generales del sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">• Configurar notificaciones</p>
                  <p className="text-sm text-muted-foreground">• Gestionar plantillas</p>
                  <p className="text-sm text-muted-foreground">• Parámetros del sistema</p>
                </div>
                <Button className="w-full mt-4">Configurar Sistema</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Reportes del Sistema
                </CardTitle>
                <CardDescription>Genera reportes y estadísticas del sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">• Reportes de actividad</p>
                  <p className="text-sm text-muted-foreground">• Estadísticas de uso</p>
                  <p className="text-sm text-muted-foreground">• Métricas del sistema</p>
                </div>
                <Button className="w-full mt-4">Generar Reportes</Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Actividad del Sistema</CardTitle>
                <CardDescription>Resumen de la actividad reciente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b pb-2">
                    <div>
                      <p className="font-medium">Sistema actualizado</p>
                      <p className="text-sm text-muted-foreground">Configuración general - Hace 2 horas</p>
                    </div>
                    <span className="text-green-600 text-sm">Completado</span>
                  </div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <div>
                      <p className="font-medium">Reporte generado</p>
                      <p className="text-sm text-muted-foreground">Estadísticas mensuales - Hace 4 horas</p>
                    </div>
                    <span className="text-green-600 text-sm">Completado</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Mantenimiento programado</p>
                      <p className="text-sm text-muted-foreground">Optimización del sistema - Hace 1 día</p>
                    </div>
                    <span className="text-blue-600 text-sm">Programado</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PermissionGuard>
    </DashboardLayout>
  )
}
