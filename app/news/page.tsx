import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarDays } from "lucide-react"

export default function NewsPage() {
  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Noticias Internas</h1>
          <p className="text-muted-foreground">Mantente informado sobre las novedades institucionales</p>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">Todas</TabsTrigger>
            <TabsTrigger value="announcements">Anuncios</TabsTrigger>
            <TabsTrigger value="events">Eventos</TabsTrigger>
            <TabsTrigger value="policies">Políticas</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Actualización de Políticas de Permisos</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      28 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Políticas</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados colaboradores,</p>
                  <p>
                    Nos complace informarles que hemos actualizado nuestras políticas de solicitud de permisos para
                    hacerlas más eficientes y adaptadas a las necesidades de nuestro personal.
                  </p>
                  <p>
                    A partir del 1 de mayo de 2025, todos los permisos deberán ser solicitados a través de este portal
                    de autogestión, lo que permitirá un seguimiento más efectivo y una respuesta más rápida por parte de
                    los supervisores y el departamento de Recursos Humanos.
                  </p>
                  <p>Los principales cambios incluyen:</p>
                  <ul>
                    <li>Nuevas categorías de permisos disponibles</li>
                    <li>Plazos de solicitud más flexibles para emergencias</li>
                    <li>Proceso de aprobación simplificado</li>
                    <li>Notificaciones automáticas sobre el estado de las solicitudes</li>
                  </ul>
                  <p>
                    Para más información, pueden consultar el documento completo de políticas en la sección de
                    documentos institucionales o contactar directamente al departamento de Recursos Humanos.
                  </p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Recursos Humanos
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Nuevo Proceso de Certificaciones</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      25 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Anuncios</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados colaboradores,</p>
                  <p>
                    Nos complace anunciar que a partir del 1 de mayo de 2025, todas las certificaciones laborales se
                    tramitarán exclusivamente a través de este portal de autogestión.
                  </p>
                  <p>Este nuevo proceso permitirá:</p>
                  <ul>
                    <li>Solicitar certificaciones de manera rápida y sencilla</li>
                    <li>Seguimiento en tiempo real del estado de su solicitud</li>
                    <li>Descarga directa de los documentos firmados</li>
                    <li>Reducción significativa en los tiempos de entrega</li>
                  </ul>
                  <p>
                    Las certificaciones disponibles incluyen: certificación laboral general, carta para banco, carta
                    para visa, certificación militar y certificación de ingresos.
                  </p>
                  <p>
                    Para cualquier consulta sobre este nuevo proceso, no duden en contactar al departamento de Recursos
                    Humanos.
                  </p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Recursos Humanos
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Mantenimiento Programado</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      22 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Anuncios</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados usuarios,</p>
                  <p>
                    Les informamos que el próximo domingo 4 de mayo de 2025, de 2:00 AM a 4:00 AM, se llevará a cabo un
                    mantenimiento programado en nuestros sistemas.
                  </p>
                  <p>
                    Durante este período, el portal de autogestión de Recursos Humanos no estará disponible. Les pedimos
                    disculpas por cualquier inconveniente que esto pueda causar.
                  </p>
                  <p>
                    Este mantenimiento es necesario para implementar mejoras en el rendimiento y la seguridad del
                    sistema, lo que resultará en una mejor experiencia para todos los usuarios.
                  </p>
                  <p>Agradecemos su comprensión y colaboración.</p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Tecnología
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="announcements" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Nuevo Proceso de Certificaciones</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      25 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Anuncios</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados colaboradores,</p>
                  <p>
                    Nos complace anunciar que a partir del 1 de mayo de 2025, todas las certificaciones laborales se
                    tramitarán exclusivamente a través de este portal de autogestión.
                  </p>
                  <p>Este nuevo proceso permitirá:</p>
                  <ul>
                    <li>Solicitar certificaciones de manera rápida y sencilla</li>
                    <li>Seguimiento en tiempo real del estado de su solicitud</li>
                    <li>Descarga directa de los documentos firmados</li>
                    <li>Reducción significativa en los tiempos de entrega</li>
                  </ul>
                  <p>
                    Las certificaciones disponibles incluyen: certificación laboral general, carta para banco, carta
                    para visa, certificación militar y certificación de ingresos.
                  </p>
                  <p>
                    Para cualquier consulta sobre este nuevo proceso, no duden en contactar al departamento de Recursos
                    Humanos.
                  </p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Recursos Humanos
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Mantenimiento Programado</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      22 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Anuncios</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados usuarios,</p>
                  <p>
                    Les informamos que el próximo domingo 4 de mayo de 2025, de 2:00 AM a 4:00 AM, se llevará a cabo un
                    mantenimiento programado en nuestros sistemas.
                  </p>
                  <p>
                    Durante este período, el portal de autogestión de Recursos Humanos no estará disponible. Les pedimos
                    disculpas por cualquier inconveniente que esto pueda causar.
                  </p>
                  <p>
                    Este mantenimiento es necesario para implementar mejoras en el rendimiento y la seguridad del
                    sistema, lo que resultará en una mejor experiencia para todos los usuarios.
                  </p>
                  <p>Agradecemos su comprensión y colaboración.</p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Tecnología
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="policies" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Actualización de Políticas de Permisos</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      28 de abril, 2025
                    </CardDescription>
                  </div>
                  <Badge>Políticas</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <p>Estimados colaboradores,</p>
                  <p>
                    Nos complace informarles que hemos actualizado nuestras políticas de solicitud de permisos para
                    hacerlas más eficientes y adaptadas a las necesidades de nuestro personal.
                  </p>
                  <p>
                    A partir del 1 de mayo de 2025, todos los permisos deberán ser solicitados a través de este portal
                    de autogestión, lo que permitirá un seguimiento más efectivo y una respuesta más rápida por parte de
                    los supervisores y el departamento de Recursos Humanos.
                  </p>
                  <p>Los principales cambios incluyen:</p>
                  <ul>
                    <li>Nuevas categorías de permisos disponibles</li>
                    <li>Plazos de solicitud más flexibles para emergencias</li>
                    <li>Proceso de aprobación simplificado</li>
                    <li>Notificaciones automáticas sobre el estado de las solicitudes</li>
                  </ul>
                  <p>
                    Para más información, pueden consultar el documento completo de políticas en la sección de
                    documentos institucionales o contactar directamente al departamento de Recursos Humanos.
                  </p>
                  <p>
                    Atentamente,
                    <br />
                    Departamento de Recursos Humanos
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <div className="flex items-center justify-center p-8 text-center">
              <p className="text-muted-foreground">No hay eventos publicados actualmente.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
