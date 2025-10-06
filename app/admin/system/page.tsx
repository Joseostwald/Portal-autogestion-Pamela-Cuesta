"use client"

// Página de Configuración del Sistema - Portal RRHH 911
// Versión: 1.3.1
// Fecha: 2025-01-09

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Settings, Mail, Shield, Database, Save, RefreshCw, AlertTriangle } from "lucide-react"

export default function SystemConfigPage() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    // Simular guardado
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    toast({
      title: "Configuración guardada",
      description: "Los cambios se han aplicado correctamente.",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Configuración del Sistema</h1>
          <p className="text-muted-foreground">Gestiona la configuración general del portal RRHH.</p>
        </div>

        <Tabs defaultValue="general" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              General
            </TabsTrigger>
            <TabsTrigger value="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Seguridad
            </TabsTrigger>
            <TabsTrigger value="backup" className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              Backup
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración General</CardTitle>
                <CardDescription>Ajustes básicos del sistema y la aplicación.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="app-name">Nombre de la Aplicación</Label>
                    <Input id="app-name" defaultValue="Portal RRHH 911" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="app-version">Versión</Label>
                    <Input id="app-version" defaultValue="1.3.1" disabled />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="app-description">Descripción</Label>
                  <Textarea
                    id="app-description"
                    defaultValue="Sistema de autogestión para empleados de la Institución 911"
                    rows={3}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Modo Mantenimiento</Label>
                      <p className="text-sm text-muted-foreground">Activar para realizar mantenimiento del sistema</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Registros de Debug</Label>
                      <p className="text-sm text-muted-foreground">Habilitar logs detallados para depuración</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificaciones Push</Label>
                      <p className="text-sm text-muted-foreground">Enviar notificaciones en tiempo real</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración de Email</CardTitle>
                <CardDescription>Configurar el servidor SMTP para el envío de correos.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="smtp-host">Servidor SMTP</Label>
                    <Input id="smtp-host" placeholder="smtp.gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-port">Puerto</Label>
                    <Input id="smtp-port" placeholder="587" type="number" />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="smtp-user">Usuario</Label>
                    <Input id="smtp-user" placeholder="usuario@911.gov" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="smtp-pass">Contraseña</Label>
                    <Input id="smtp-pass" type="password" placeholder="••••••••" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="from-email">Email Remitente</Label>
                  <Input id="from-email" placeholder="noreply@911.gov" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>SSL/TLS</Label>
                      <p className="text-sm text-muted-foreground">Usar conexión segura</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificaciones Automáticas</Label>
                      <p className="text-sm text-muted-foreground">Enviar emails de confirmación automáticamente</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar Email de Prueba
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración de Seguridad</CardTitle>
                <CardDescription>Ajustes de seguridad y políticas de acceso.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout">Tiempo de Sesión (minutos)</Label>
                    <Input id="session-timeout" defaultValue="60" type="number" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-attempts">Intentos Máximos de Login</Label>
                    <Input id="max-attempts" defaultValue="3" type="number" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password-policy">Política de Contraseñas</Label>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Básica (6+ caracteres)</SelectItem>
                      <SelectItem value="medium">Media (8+ caracteres, números)</SelectItem>
                      <SelectItem value="high">Alta (12+ caracteres, símbolos)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Autenticación de Dos Factores</Label>
                      <p className="text-sm text-muted-foreground">Requerir 2FA para administradores</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Logs de Seguridad</Label>
                      <p className="text-sm text-muted-foreground">Registrar intentos de acceso</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Bloqueo por IP</Label>
                      <p className="text-sm text-muted-foreground">Bloquear IPs con intentos fallidos</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800">Estado de Seguridad</h4>
                      <p className="text-sm text-yellow-700 mt-1">Sistema seguro. Última verificación: hace 2 horas</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="backup" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Configuración de Backup</CardTitle>
                <CardDescription>Gestionar copias de seguridad automáticas del sistema.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Frecuencia</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Cada hora</SelectItem>
                        <SelectItem value="daily">Diario</SelectItem>
                        <SelectItem value="weekly">Semanal</SelectItem>
                        <SelectItem value="monthly">Mensual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="backup-time">Hora de Backup</Label>
                    <Input id="backup-time" type="time" defaultValue="02:00" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="backup-retention">Retención (días)</Label>
                  <Input id="backup-retention" defaultValue="30" type="number" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Backup Automático</Label>
                      <p className="text-sm text-muted-foreground">Realizar backups programados</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Compresión</Label>
                      <p className="text-sm text-muted-foreground">Comprimir archivos de backup</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificar Completado</Label>
                      <p className="text-sm text-muted-foreground">Enviar email cuando termine el backup</p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Último Backup</p>
                      <p className="text-sm text-muted-foreground">Hoy a las 02:00 AM</p>
                    </div>
                    <Badge variant="default">Exitoso</Badge>
                  </div>

                  <div className="grid gap-2 md:grid-cols-2">
                    <Button variant="outline" className="w-full bg-transparent">
                      <Database className="h-4 w-4 mr-2" />
                      Crear Backup Manual
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Restaurar Backup
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-2">
          <Button variant="outline">Cancelar</Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Guardar Cambios
              </>
            )}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
