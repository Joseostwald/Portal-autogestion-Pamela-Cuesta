"use client"

import { PermissionGuard } from "@/components/auth/permission-guard"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Users, FileText, BarChart3, Settings, Download, Calendar, CheckCircle, Clock } from "lucide-react"

export default function RRHHPage() {
  return (
    <PermissionGuard requiredPermission="VIEW_REPORTS">
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Portal RRHH</h1>
            <p className="text-muted-foreground">Panel completo de gestión de recursos humanos del Sistema 911</p>
          </div>

          {/* Métricas Generales */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Empleados</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">247</div>
                <p className="text-xs text-muted-foreground">+12 este mes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Solicitudes Pendientes</CardTitle>
                <Clock className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">Requieren atención</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Solicitudes Procesadas</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156</div>
                <p className="text-xs text-muted-foreground">Este mes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Reportes Generados</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">Este mes</p>
              </CardContent>
            </Card>
          </div>

          {/* Herramientas RRHH */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Gestión de Personal
                </CardTitle>
                <CardDescription>Administra empleados y departamentos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Crear, editar y gestionar información de empleados</p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Solicitudes y Permisos
                </CardTitle>
                <CardDescription>Gestiona todas las solicitudes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Revisar, aprobar y gestionar solicitudes de empleados
                </p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Reportes y Estadísticas
                </CardTitle>
                <CardDescription>Análisis detallado del personal</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Genera reportes personalizados y estadísticas</p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Gestión de Horarios
                </CardTitle>
                <CardDescription>Administra horarios y turnos</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Planifica y gestiona horarios de trabajo</p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Documentos y Certificaciones
                </CardTitle>
                <CardDescription>Gestiona documentos oficiales</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Genera y gestiona certificaciones laborales</p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configuración RRHH
                </CardTitle>
                <CardDescription>Configuración del sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Configura políticas y parámetros del sistema</p>
                <Button className="w-full">Acceder</Button>
              </CardContent>
            </Card>
          </div>

          {/* Solicitudes Recientes */}
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes Recientes</CardTitle>
              <CardDescription>Últimas solicitudes que requieren atención</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Juan Pérez - Permiso médico</p>
                      <p className="text-sm text-muted-foreground">Solicitado hace 2 horas - Operaciones</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Pendiente</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium">María García - Certificación laboral</p>
                      <p className="text-sm text-muted-foreground">Solicitado hace 4 horas - Comunicaciones</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Pendiente</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="font-medium">Carlos López - Vacaciones</p>
                      <p className="text-sm text-muted-foreground">Solicitado hace 1 día - Despacho</p>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    Aprobado
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resumen de Departamentos */}
          <Card>
            <CardHeader>
              <CardTitle>Resumen por Departamentos</CardTitle>
              <CardDescription>Estado actual de cada departamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Operaciones</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Total empleados:</span>
                      <span className="font-medium">85</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Solicitudes pendientes:</span>
                      <span className="font-medium">8</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Comunicaciones</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Total empleados:</span>
                      <span className="font-medium">62</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Solicitudes pendientes:</span>
                      <span className="font-medium">5</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Despacho</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Total empleados:</span>
                      <span className="font-medium">45</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Solicitudes pendientes:</span>
                      <span className="font-medium">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </PermissionGuard>
  )
}
