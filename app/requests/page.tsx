import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText } from "lucide-react"
import Link from "next/link"

export default function RequestsPage() {
  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mis Solicitudes</h1>
            <p className="text-muted-foreground">Gestiona tus solicitudes de permisos y certificaciones</p>
          </div>
          <div className="flex gap-4">
            <Button asChild>
              <Link href="/requests/permissions">
                <Calendar className="mr-2 h-4 w-4" />
                Solicitar Permiso
              </Link>
            </Button>
            <Button asChild>
              <Link href="/requests/certifications">
                <FileText className="mr-2 h-4 w-4" />
                Solicitar Certificación
              </Link>
            </Button>
          </div>
        </div>

        <Tabs defaultValue="permissions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="permissions">Permisos</TabsTrigger>
            <TabsTrigger value="certifications">Certificaciones</TabsTrigger>
            <TabsTrigger value="profile-updates">Actualizaciones de Perfil</TabsTrigger>
          </TabsList>

          <TabsContent value="permissions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Solicitudes de Permisos</CardTitle>
                <CardDescription>Historial de tus solicitudes de permisos y licencias</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Permiso Médico</h3>
                        <p className="text-sm text-muted-foreground">Del 10/04/2025 al 12/04/2025</p>
                      </div>
                      <Badge className="bg-yellow-500">Pendiente</Badge>
                    </div>
                    <p className="text-sm">Cita médica para exámenes de rutina</p>
                  </div>
                  <div className="border-b pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Permiso Personal</h3>
                        <p className="text-sm text-muted-foreground">Del 25/03/2025 al 25/03/2025</p>
                      </div>
                      <Badge className="bg-green-500">Aprobado</Badge>
                    </div>
                    <p className="text-sm">Trámites personales</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Permiso de Estudios</h3>
                        <p className="text-sm text-muted-foreground">Del 15/02/2025 al 16/02/2025</p>
                      </div>
                      <Badge className="bg-green-500">Aprobado</Badge>
                    </div>
                    <p className="text-sm">Examen final de maestría</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certifications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Solicitudes de Certificaciones</CardTitle>
                <CardDescription>Historial de tus solicitudes de certificaciones y cartas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Certificación Laboral</h3>
                        <p className="text-sm text-muted-foreground">Solicitada el 20/04/2025</p>
                      </div>
                      <Badge className="bg-yellow-500">Pendiente de Firma</Badge>
                    </div>
                    <div className="flex justify-end mt-2">
                      <Button variant="outline" size="sm" disabled>
                        Ver Documento
                      </Button>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Carta para Banco</h3>
                        <p className="text-sm text-muted-foreground">Solicitada el 05/03/2025</p>
                      </div>
                      <Badge className="bg-green-500">Firmada</Badge>
                    </div>
                    <div className="flex justify-end mt-2">
                      <Button variant="outline" size="sm">
                        Descargar PDF
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile-updates" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Solicitudes de Actualización de Perfil</CardTitle>
                <CardDescription>Historial de tus solicitudes de actualización de datos personales</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Actualización de Teléfono</h3>
                        <p className="text-sm text-muted-foreground">Solicitada el 15/04/2025</p>
                      </div>
                      <Badge className="bg-yellow-500">Pendiente</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Valor Actual</p>
                        <p className="text-sm">809-555-1234</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Valor Propuesto</p>
                        <p className="text-sm">809-555-9876</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">Actualización de Dirección</h3>
                        <p className="text-sm text-muted-foreground">Solicitada el 01/03/2025</p>
                      </div>
                      <Badge className="bg-green-500">Aprobado</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Valor Anterior</p>
                        <p className="text-sm">Calle 1ra #10, Sector Viejo</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Valor Actual</p>
                        <p className="text-sm">Calle Principal #123, Residencial Las Flores</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
