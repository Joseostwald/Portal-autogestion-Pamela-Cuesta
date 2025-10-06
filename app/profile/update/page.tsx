"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Save } from "lucide-react"
import Link from "next/link"

export default function ProfileUpdatePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de envío de solicitud
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Solicitud enviada",
        description: "Tu solicitud de actualización ha sido enviada y está pendiente de aprobación.",
      })
      router.push("/profile")
    }, 1500)
  }

  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex items-center">
          <Button variant="ghost" size="sm" className="mr-2" asChild>
            <Link href="/profile">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Solicitar Actualización de Perfil</h1>
            <p className="text-muted-foreground">Solicita cambios en tu información personal</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="contact" className="space-y-4">
            <TabsList>
              <TabsTrigger value="contact">Información de Contacto</TabsTrigger>
              <TabsTrigger value="personal">Datos Personales</TabsTrigger>
              <TabsTrigger value="address">Dirección</TabsTrigger>
              <TabsTrigger value="dependents">Dependientes</TabsTrigger>
              <TabsTrigger value="education">Formación Académica</TabsTrigger>
            </TabsList>

            <TabsContent value="contact" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Información de Contacto</CardTitle>
                  <CardDescription>Actualiza tus datos de contacto</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email-personal">Correo Personal</Label>
                      <Input id="email-personal" type="email" defaultValue="juanperez@gmail.com" />
                      <p className="text-xs text-muted-foreground">Valor actual: juanperez@gmail.com</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone-mobile">Teléfono Móvil</Label>
                      <Input id="phone-mobile" type="tel" defaultValue="809-555-1234" />
                      <p className="text-xs text-muted-foreground">Valor actual: 809-555-1234</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone-home">Teléfono Fijo</Label>
                      <Input id="phone-home" type="tel" defaultValue="809-555-5678" />
                      <p className="text-xs text-muted-foreground">Valor actual: 809-555-5678</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="extension">Extensión</Label>
                      <Input id="extension" type="text" defaultValue="4321" />
                      <p className="text-xs text-muted-foreground">Valor actual: 4321</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergency-contact">Contacto de Emergencia</Label>
                      <Input id="emergency-contact" type="text" defaultValue="María Rodríguez - 809-555-9876" />
                      <p className="text-xs text-muted-foreground">Valor actual: María Rodríguez - 809-555-9876</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="personal" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Datos Personales</CardTitle>
                  <CardDescription>Actualiza tu información personal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="birth-date">Fecha de Nacimiento</Label>
                      <Input id="birth-date" type="date" defaultValue="1985-03-15" />
                      <p className="text-xs text-muted-foreground">Valor actual: 15/03/1985</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="civil-status">Estado Civil</Label>
                      <Select defaultValue="married">
                        <SelectTrigger id="civil-status">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="single">Soltero/a</SelectItem>
                          <SelectItem value="married">Casado/a</SelectItem>
                          <SelectItem value="divorced">Divorciado/a</SelectItem>
                          <SelectItem value="widowed">Viudo/a</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">Valor actual: Casado</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="blood-type">Tipo de Sangre</Label>
                      <Select defaultValue="o-positive">
                        <SelectTrigger id="blood-type">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="a-positive">A+</SelectItem>
                          <SelectItem value="a-negative">A-</SelectItem>
                          <SelectItem value="b-positive">B+</SelectItem>
                          <SelectItem value="b-negative">B-</SelectItem>
                          <SelectItem value="ab-positive">AB+</SelectItem>
                          <SelectItem value="ab-negative">AB-</SelectItem>
                          <SelectItem value="o-positive">O+</SelectItem>
                          <SelectItem value="o-negative">O-</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground">Valor actual: O+</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="address" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Dirección</CardTitle>
                  <CardDescription>Actualiza tu información de domicilio</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Dirección Completa</Label>
                    <Input
                      id="address"
                      type="text"
                      defaultValue="Calle Principal #123, Residencial Las Flores, Apto. 4B"
                    />
                    <p className="text-xs text-muted-foreground">
                      Valor actual: Calle Principal #123, Residencial Las Flores, Apto. 4B
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="sector">Sector</Label>
                      <Input id="sector" type="text" defaultValue="Piantini" />
                      <p className="text-xs text-muted-foreground">Valor actual: Piantini</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">Ciudad</Label>
                      <Input id="city" type="text" defaultValue="Santo Domingo" />
                      <p className="text-xs text-muted-foreground">Valor actual: Santo Domingo</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="province">Provincia</Label>
                      <Input id="province" type="text" defaultValue="Distrito Nacional" />
                      <p className="text-xs text-muted-foreground">Valor actual: Distrito Nacional</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dependents" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Dependientes</CardTitle>
                  <CardDescription>Actualiza la información de tus dependientes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">Ana Pérez</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dependent1-relation">Relación</Label>
                        <Select defaultValue="daughter">
                          <SelectTrigger id="dependent1-relation">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="spouse">Cónyuge</SelectItem>
                            <SelectItem value="son">Hijo</SelectItem>
                            <SelectItem value="daughter">Hija</SelectItem>
                            <SelectItem value="father">Padre</SelectItem>
                            <SelectItem value="mother">Madre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dependent1-birth">Fecha de Nacimiento</Label>
                        <Input id="dependent1-birth" type="date" defaultValue="2015-12-05" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dependent1-id">Cédula/Acta</Label>
                        <Input id="dependent1-id" type="text" defaultValue="402-1234567-8" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Laura Martínez</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dependent2-relation">Relación</Label>
                        <Select defaultValue="spouse">
                          <SelectTrigger id="dependent2-relation">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="spouse">Cónyuge</SelectItem>
                            <SelectItem value="son">Hijo</SelectItem>
                            <SelectItem value="daughter">Hija</SelectItem>
                            <SelectItem value="father">Padre</SelectItem>
                            <SelectItem value="mother">Madre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dependent2-birth">Fecha de Nacimiento</Label>
                        <Input id="dependent2-birth" type="date" defaultValue="1987-07-18" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dependent2-id">Cédula</Label>
                        <Input id="dependent2-id" type="text" defaultValue="001-2345678-9" />
                      </div>
                    </div>
                  </div>
                  <Button type="button" variant="outline">
                    + Agregar Dependiente
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="education" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Formación Académica</CardTitle>
                  <CardDescription>Actualiza tu información académica</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">Ingeniería en Sistemas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="education1-institution">Institución</Label>
                        <Input
                          id="education1-institution"
                          type="text"
                          defaultValue="Universidad Autónoma de Santo Domingo"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="education1-period">Período</Label>
                        <Input id="education1-period" type="text" defaultValue="2005 - 2010" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="education1-level">Nivel</Label>
                        <Select defaultValue="bachelor">
                          <SelectTrigger id="education1-level">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="high-school">Bachillerato</SelectItem>
                            <SelectItem value="technical">Técnico</SelectItem>
                            <SelectItem value="bachelor">Licenciatura</SelectItem>
                            <SelectItem value="master">Maestría</SelectItem>
                            <SelectItem value="doctorate">Doctorado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Maestría en Gestión de Proyectos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="education2-institution">Institución</Label>
                        <Input id="education2-institution" type="text" defaultValue="INTEC" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="education2-period">Período</Label>
                        <Input id="education2-period" type="text" defaultValue="2012 - 2014" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="education2-level">Nivel</Label>
                        <Select defaultValue="master">
                          <SelectTrigger id="education2-level">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="high-school">Bachillerato</SelectItem>
                            <SelectItem value="technical">Técnico</SelectItem>
                            <SelectItem value="bachelor">Licenciatura</SelectItem>
                            <SelectItem value="master">Maestría</SelectItem>
                            <SelectItem value="doctorate">Doctorado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <Button type="button" variant="outline">
                    + Agregar Formación
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex justify-end space-x-4">
            <Button variant="outline" type="button" onClick={() => router.push("/profile")}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                "Enviando solicitud..."
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Enviar Solicitud
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
