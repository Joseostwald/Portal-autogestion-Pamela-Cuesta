import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileUp, Download, Eye } from "lucide-react"
import Link from "next/link"

export default function DocumentsPage() {
  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mis Documentos</h1>
            <p className="text-muted-foreground">Gestiona tus documentos justificativos</p>
          </div>
          <Button asChild>
            <Link href="/documents/upload">
              <FileUp className="mr-2 h-4 w-4" />
              Subir Documento
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Documentos Subidos</CardTitle>
            <CardDescription>Historial de documentos justificativos subidos al sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="border-b pb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">Certificado Médico.pdf</h3>
                    <p className="text-sm text-muted-foreground">
                      Subido el 10/04/2025 - Asociado a Permiso Médico (10/04/2025 - 12/04/2025)
                    </p>
                  </div>
                  <Badge className="bg-yellow-500">Pendiente de Revisión</Badge>
                </div>
                <div className="flex justify-end mt-2 space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar
                  </Button>
                </div>
              </div>
              <div className="border-b pb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">Constancia de Estudios.pdf</h3>
                    <p className="text-sm text-muted-foreground">
                      Subido el 14/02/2025 - Asociado a Permiso de Estudios (15/02/2025 - 16/02/2025)
                    </p>
                  </div>
                  <Badge className="bg-green-500">Revisado</Badge>
                </div>
                <div className="flex justify-end mt-2 space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar
                  </Button>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">Acta de Nacimiento - Ana Pérez.pdf</h3>
                    <p className="text-sm text-muted-foreground">Subido el 05/01/2025 - Documento de Dependiente</p>
                  </div>
                  <Badge className="bg-green-500">Revisado</Badge>
                </div>
                <div className="flex justify-end mt-2 space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="mr-2 h-4 w-4" />
                    Ver
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
