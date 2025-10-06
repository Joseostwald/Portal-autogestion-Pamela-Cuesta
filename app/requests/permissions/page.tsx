"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Calendar, Clock, Send } from "lucide-react"
import Link from "next/link"

export default function PermissionRequestPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [permissionType, setPermissionType] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [reason, setReason] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de envío de solicitud
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Solicitud enviada",
        description: "Tu solicitud de permiso ha sido enviada y está pendiente de aprobación por tu supervisor.",
      })
      router.push("/requests")
    }, 1500)
  }

  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex items-center">
          <Button variant="ghost" size="sm" className="mr-2" asChild>
            <Link href="/requests">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Solicitud de Permiso</h1>
            <p className="text-muted-foreground">Solicita permisos o licencias</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Nueva Solicitud de Permiso</CardTitle>
            <CardDescription>Completa el formulario para solicitar un permiso o licencia</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="permission-type">Tipo de Permiso</Label>
                <Select value={permissionType} onValueChange={setPermissionType} required>
                  <SelectTrigger id="permission-type">
                    <SelectValue placeholder="Seleccionar tipo de permiso" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical">Médico</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="family">Familiar</SelectItem>
                    <SelectItem value="study">Estudios</SelectItem>
                    <SelectItem value="moving">Mudanza</SelectItem>
                    <SelectItem value="pediatric">Pediatría</SelectItem>
                    <SelectItem value="bereavement">Duelo</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="start-date">Fecha de Inicio</Label>
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date">Fecha de Fin</Label>
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="end-date"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="start-time">Hora de Inicio</Label>
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="start-time"
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-time">Hora de Fin</Label>
                  <div className="flex items-center">
                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                    <Input id="end-time" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Motivo</Label>
                <Textarea
                  id="reason"
                  placeholder="Describe el motivo de tu solicitud de permiso"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Documentos Justificativos</Label>
                <div className="border border-dashed rounded-md p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    Puedes adjuntar documentos justificativos después de enviar la solicitud
                  </p>
                  <p className="text-xs text-muted-foreground">Formatos aceptados: PDF, JPG, PNG (máx. 5MB)</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" type="button" onClick={() => router.push("/requests")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Enviando solicitud..."
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Solicitud
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  )
}
