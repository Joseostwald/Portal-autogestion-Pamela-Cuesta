"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Send, Clock, AlertCircle } from "lucide-react"

const CERTIFICATION_TYPES = [
  "Certificación ordinaria mensual",
  "Certificación ordinaria (con todos los beneficios)",
  "Certificación ordinaria sin salario",
  "Certificación ordinaria militar",
  "Certificación consular (mensual)",
  "Certificación consular general",
  "Certificación dirigida a CAPGEFI",
  "Certificación dirigida al MIREX",
  "Certificación para concurso público",
  "Certificación para ex empleado",
  "Carta a colaboradores (Solicitud de horario laboral)",
]

export default function CertificationsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    type: "",
    reason: "",
    additionalInfo: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("Solicitud enviada exitosamente")
    setIsSubmitting(false)
    setFormData({ type: "", reason: "", additionalInfo: "" })
  }

  return (
    <DashboardLayout>
      <div className="container max-w-4xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Solicitar Certificación</h1>
          <p className="text-muted-foreground mt-2">Solicita certificaciones laborales y documentos oficiales</p>
        </div>

        <div className="grid gap-6">
          {/* Info Card */}
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-blue-900">Tiempo de procesamiento</p>
                  <p className="text-sm text-blue-700">
                    Las certificaciones se procesan en un plazo de 3 a 5 días laborables. Recibirás una notificación
                    cuando tu certificación esté lista para recoger o descargar.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <CardTitle>Formulario de Solicitud</CardTitle>
              </div>
              <CardDescription>Completa todos los campos requeridos</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Certification Type */}
                <div className="space-y-2">
                  <Label htmlFor="type">
                    Tipo de Certificación <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                    required
                  >
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Selecciona el tipo de certificación" />
                    </SelectTrigger>
                    <SelectContent>
                      {CERTIFICATION_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Reason */}
                <div className="space-y-2">
                  <Label htmlFor="reason">
                    Motivo de la solicitud <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="reason"
                    placeholder="Ej: Trámite bancario, visa, etc."
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    required
                  />
                </div>

                {/* Additional Info */}
                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Información Adicional</Label>
                  <Textarea
                    id="additionalInfo"
                    placeholder="Proporciona cualquier información adicional que consideres relevante para tu solicitud..."
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Opcional: Incluye detalles específicos si es necesario
                  </p>
                </div>

                {/* Warning */}
                <div className="flex gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-orange-800">
                    <p className="font-medium mb-1">Importante</p>
                    <p>
                      Asegúrate de que toda la información proporcionada sea correcta. Las certificaciones con
                      información incorrecta serán rechazadas.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting || !formData.type || !formData.reason}
                    className="flex-1"
                    size="lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Enviar Solicitud
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFormData({ type: "", reason: "", additionalInfo: "" })}
                    disabled={isSubmitting}
                  >
                    Limpiar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
