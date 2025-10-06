"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, FileText, CreditCard, Info, Shield, Download } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function PayPage() {
  const { user } = useAuth()

  return (
    <DashboardLayout>
      <div className="container max-w-5xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Consulta de Nómina</h1>
          <p className="text-muted-foreground mt-2">
            Accede a tus volantes de pago a través del portal oficial del MAP
          </p>
        </div>

        <div className="grid gap-6">
          {/* Main Access Card */}
          <Card className="border-2 border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Portal MAP - Consulta de Volante de Pago</CardTitle>
                  <CardDescription className="text-base mt-1">
                    Sistema oficial del Ministerio de Administración Pública
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* User Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg border">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Tu Usuario</p>
                  <p className="text-lg font-semibold">Tu número de cédula</p>
                  <p className="text-xs text-muted-foreground mt-1">Sin guiones ni espacios</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border">
                  <p className="text-sm font-medium text-muted-foreground mb-1">Correo Institucional</p>
                  <p className="text-lg font-semibold">{user?.email || "tu-correo@911.gob.do"}</p>
                  <p className="text-xs text-muted-foreground mt-1">Registrado en SASP</p>
                </div>
              </div>

              {/* Instructions */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="space-y-2">
                    <p className="font-medium text-blue-900">Instrucciones de acceso:</p>
                    <ol className="space-y-2 text-sm text-blue-800 list-decimal list-inside">
                      <li>Haz clic en el botón "Acceder al Portal MAP" a continuación</li>
                      <li>Ingresa tu número de cédula (sin guiones) como usuario</li>
                      <li>Ingresa tu contraseña del sistema SASP</li>
                      <li>Busca la sección "Volante de Pago" o "Nómina"</li>
                      <li>Selecciona el mes y año que deseas consultar</li>
                      <li>Descarga o visualiza tu volante en formato PDF</li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Button size="lg" className="w-full text-lg h-14 bg-blue-600 hover:bg-blue-700" asChild>
                  <a href="https://map.gob.do/volantepago" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Acceder al Portal MAP
                    <Shield className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Help & Support Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-orange-600" />
                <CardTitle>¿Necesitas ayuda?</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <p className="font-medium">Si tienes problemas para acceder:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Verifica que tu número de cédula esté correcto (sin guiones ni espacios)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Si no recuerdas tu contraseña, usa la opción "Recuperar contraseña" en el portal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Asegúrate de estar usando un navegador actualizado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Si el problema persiste, contacta al departamento de RRHH</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border mt-4">
                <p className="font-semibold mb-3 flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Contacto RRHH - Sistema 911
                </p>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Correo:</span> rrhh@911.gob.do
                  </p>
                  <p>
                    <span className="font-medium">Teléfono:</span> (809) 200-0911 ext. 2250
                  </p>
                  <p>
                    <span className="font-medium">Horario:</span> Lunes a Viernes, 8:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200 mt-4">
                <p className="text-sm text-green-800">
                  <span className="font-medium">Nota:</span> También puedes solicitar una copia impresa de tu volante
                  directamente en la oficina de Recursos Humanos si lo prefieres.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
