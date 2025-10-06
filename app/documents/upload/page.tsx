"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, File, Upload } from "lucide-react"
import Link from "next/link"

export default function DocumentUploadPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [documentType, setDocumentType] = useState("")
  const [relatedRequest, setRelatedRequest] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de carga de documento
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Documento subido",
        description: "Tu documento ha sido subido y está pendiente de revisión por tu supervisor.",
      })
      router.push("/documents")
    }, 1500)
  }

  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex items-center">
          <Button variant="ghost" size="sm" className="mr-2" asChild>
            <Link href="/documents">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Subir Documento</h1>
            <p className="text-muted-foreground">Sube documentos justificativos al sistema</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Nuevo Documento</CardTitle>
            <CardDescription>Completa el formulario para subir un documento justificativo</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="document-type">Tipo de Documento</Label>
                <Select value={documentType} onValueChange={setDocumentType} required>
                  <SelectTrigger id="document-type">
                    <SelectValue placeholder="Seleccionar tipo de documento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical">Certificado Médico</SelectItem>
                    <SelectItem value="study">Constancia de Estudios</SelectItem>
                    <SelectItem value="birth">Acta de Nacimiento</SelectItem>
                    <SelectItem value="marriage">Acta de Matrimonio</SelectItem>
                    <SelectItem value="id">Documento de Identidad</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="related-request">Solicitud Relacionada (Opcional)</Label>
                <Select value={relatedRequest} onValueChange={setRelatedRequest}>
                  <SelectTrigger id="related-request">
                    <SelectValue placeholder="Seleccionar solicitud relacionada" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical-10042025">Permiso Médico (10/04/2025 - 12/04/2025)</SelectItem>
                    <SelectItem value="personal-25032025">Permiso Personal (25/03/2025)</SelectItem>
                    <SelectItem value="study-15022025">Permiso de Estudios (15/02/2025 - 16/02/2025)</SelectItem>
                    <SelectItem value="none">Ninguna - Documento General</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="file-upload">Archivo</Label>
                <div className="border border-dashed rounded-md p-6">
                  <div className="flex flex-col items-center justify-center text-center">
                    {selectedFile ? (
                      <div className="flex items-center space-x-2">
                        <File className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{selectedFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground mb-2">
                          Arrastra y suelta tu archivo aquí, o haz clic para seleccionarlo
                        </p>
                        <p className="text-xs text-muted-foreground">Formatos aceptados: PDF, JPG, PNG (máx. 5MB)</p>
                      </>
                    )}
                    <Input
                      id="file-upload"
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      required
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="mt-4"
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      {selectedFile ? "Cambiar archivo" : "Seleccionar archivo"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" type="button" onClick={() => router.push("/documents")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting || !selectedFile}>
                {isSubmitting ? (
                  "Subiendo documento..."
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    Subir Documento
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
