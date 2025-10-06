import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Edit, User, Briefcase, Users, GraduationCap } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mi Perfil</h1>
            <p className="text-muted-foreground">Consulta y solicita actualización de tus datos personales</p>
          </div>
          <Button asChild>
            <Link href="/profile/update">
              <Edit className="mr-2 h-4 w-4" />
              Solicitar Actualización
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="personal" className="space-y-4">
          <TabsList>
            <TabsTrigger value="personal">
              <User className="mr-2 h-4 w-4" />
              Datos Personales
            </TabsTrigger>
            <TabsTrigger value="work">
              <Briefcase className="mr-2 h-4 w-4" />
              Información Laboral
            </TabsTrigger>
            <TabsTrigger value="dependents">
              <Users className="mr-2 h-4 w-4" />
              Dependientes
            </TabsTrigger>
            <TabsTrigger value="education">
              <GraduationCap className="mr-2 h-4 w-4" />
              Formación Académica
            </TabsTrigger>
          </TabsList>

          <TabsContent value="personal" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
                <CardDescription>Datos personales registrados en el sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Nombre Completo</h3>
                    <p>Juan Carlos Pérez Rodríguez</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Cédula</h3>
                    <p>001-0123456-7</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Fecha de Nacimiento</h3>
                    <p>15/03/1985</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Género</h3>
                    <p>Masculino</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Estado Civil</h3>
                    <p>Casado</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Tipo de Sangre</h3>
                    <p>O+</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información de Contacto</CardTitle>
                <CardDescription>Datos de contacto registrados en el sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Correo Electrónico</h3>
                    <p>juan.perez@911.gob.do</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Correo Personal</h3>
                    <p>juanperez@gmail.com</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Teléfono Móvil</h3>
                    <p>809-555-1234</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Teléfono Fijo</h3>
                    <p>809-555-5678</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Extensión</h3>
                    <p>4321</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Contacto de Emergencia</h3>
                    <p>María Rodríguez - 809-555-9876</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Dirección</CardTitle>
                <CardDescription>Información de domicilio registrada</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Dirección Completa</h3>
                    <p>Calle Principal #123, Residencial Las Flores, Apto. 4B</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Sector</h3>
                      <p>Piantini</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Ciudad</h3>
                      <p>Santo Domingo</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Provincia</h3>
                      <p>Distrito Nacional</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="work" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Información Laboral</CardTitle>
                <CardDescription>Datos laborales registrados en el sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Cargo</h3>
                    <p>Analista de Sistemas</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Departamento</h3>
                    <p>Tecnología</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Supervisor</h3>
                    <p>María González - Gerente de Desarrollo</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Fecha de Ingreso</h3>
                    <p>10/06/2018</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Tipo de Empleado</h3>
                    <p>Fijo</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">Estado</h3>
                    <p>Activo</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dependents" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Dependientes</CardTitle>
                <CardDescription>Información de dependientes registrados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="font-medium">Ana Pérez</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Relación</h4>
                        <p>Hija</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Fecha de Nacimiento</h4>
                        <p>05/12/2015</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Cédula/Acta</h4>
                        <p>402-1234567-8</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium">Laura Martínez</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Relación</h4>
                        <p>Cónyuge</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Fecha de Nacimiento</h4>
                        <p>18/07/1987</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Cédula</h4>
                        <p>001-2345678-9</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Formación Académica</CardTitle>
                <CardDescription>Información académica registrada</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="font-medium">Ingeniería en Sistemas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Institución</h4>
                        <p>Universidad Autónoma de Santo Domingo</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Período</h4>
                        <p>2005 - 2010</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Nivel</h4>
                        <p>Licenciatura</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium">Maestría en Gestión de Proyectos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Institución</h4>
                        <p>INTEC</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Período</h4>
                        <p>2012 - 2014</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Nivel</h4>
                        <p>Postgrado</p>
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
