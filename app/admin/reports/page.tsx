"use client"

// Página de Reportes - Portal RRHH 911
// Versión: 1.3.1
// Fecha: 2025-01-09

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { DashboardLayout } from "@/components/dashboard-layout"
import { BarChart3, Download, FileText, Calendar, Users, Clock, TrendingUp, Filter } from "lucide-react"

export default function ReportsPage() {
  const { toast } = useToast()
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedReport, setSelectedReport] = useState("")

  const handleGenerateReport = async () => {
    if (!selectedReport) {
      toast({
        title: "Error",
        description: "Por favor selecciona un tipo de reporte.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)
    // Simular generación de reporte
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsGenerating(false)

    toast({
      title: "Reporte generado",
      description: "El reporte se ha generado correctamente y está listo para descargar.",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Reportes y Análisis</h1>
          <p className="text-muted-foreground">Genera reportes detallados sobre el sistema y los usuarios.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Report Generator */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Generador de Reportes
              </CardTitle>
              <CardDescription>Configura y genera reportes personalizados</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="report-type">Tipo de Reporte</Label>
                <Select value={selectedReport} onValueChange={setSelectedReport}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un tipo de reporte" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="users">Reporte de Usuarios</SelectItem>
                    <SelectItem value="requests">Reporte de Solicitudes</SelectItem>
                    <SelectItem value="attendance">Reporte de Asistencia</SelectItem>
                    <SelectItem value="performance">Reporte de Rendimiento</SelectItem>
                    <SelectItem value="system">Reporte del Sistema</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date-from">Fecha Desde</Label>
                  <Input id="date-from" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date-to">Fecha Hasta</Label>
                  <Input id="date-to" type="date" />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Filtros Adicionales</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="include-inactive" />
                    <Label htmlFor="include-inactive" className="text-sm">
                      Incluir usuarios inactivos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="detailed-view" defaultChecked />
                    <Label htmlFor="detailed-view" className="text-sm">
                      Vista detallada
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="include-charts" defaultChecked />
                    <Label htmlFor="include-charts" className="text-sm">
                      Incluir gráficos
                    </Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="format">Formato de Salida</Label>
                <Select defaultValue="pdf">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="excel">Excel</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleGenerateReport} disabled={isGenerating} className="w-full">
                {isGenerating ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 mr-2" />
                    Generar Reporte
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Estadísticas Rápidas
              </CardTitle>
              <CardDescription>Resumen de métricas importantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Users className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="font-medium">Total Usuarios</p>
                      <p className="text-sm text-muted-foreground">Activos en el sistema</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-xs text-green-600">+12 este mes</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="font-medium">Solicitudes</p>
                      <p className="text-sm text-muted-foreground">Este mes</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">342</p>
                    <p className="text-xs text-green-600">+8% vs anterior</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="h-8 w-8 text-orange-500" />
                    <div>
                      <p className="font-medium">Tiempo Promedio</p>
                      <p className="text-sm text-muted-foreground">Procesamiento</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">2.4h</p>
                    <p className="text-xs text-red-600">+0.3h vs anterior</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="h-8 w-8 text-purple-500" />
                    <div>
                      <p className="font-medium">Satisfacción</p>
                      <p className="text-sm text-muted-foreground">Promedio general</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">4.7/5</p>
                    <p className="text-xs text-green-600">+0.2 vs anterior</p>
                  </div>
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <TrendingUp className="h-4 w-4 mr-2" />
                Ver Dashboard Completo
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Reportes Recientes
            </CardTitle>
            <CardDescription>Historial de reportes generados recientemente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium">Reporte de Usuarios - Enero 2025</p>
                    <p className="text-sm text-muted-foreground">Generado hace 2 horas</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="default">PDF</Badge>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Descargar
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <BarChart3 className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-medium">Reporte de Rendimiento - Diciembre 2024</p>
                    <p className="text-sm text-muted-foreground">Generado ayer</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Excel</Badge>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Descargar
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-8 w-8 text-orange-500" />
                  <div>
                    <p className="font-medium">Reporte de Asistencia - Diciembre 2024</p>
                    <p className="text-sm text-muted-foreground">Generado hace 3 días</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">CSV</Badge>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Descargar
                  </Button>
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Ver Historial Completo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
