import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"

// Endpoint para obtener los documentos del usuario
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    // En producción, aquí se realizaría la consulta a la base de datos
    // Por ahora, simulamos los datos para desarrollo

    const documents = [
      {
        id: 3001,
        name: "Certificado Médico.pdf",
        type: "medical",
        uploadDate: "2025-04-10",
        status: "Pendiente de Revisión",
        reviewDate: null,
        reviewerId: null,
        filePath: "/documents/3001.pdf",
        relatedRequest: "Permiso Médico (10/04/2025 - 12/04/2025)",
        relatedRequestId: 1001,
      },
      {
        id: 3002,
        name: "Constancia de Estudios.pdf",
        type: "study",
        uploadDate: "2025-02-14",
        status: "Revisado",
        reviewDate: "2025-02-14",
        reviewerId: "S001",
        filePath: "/documents/3002.pdf",
        relatedRequest: "Permiso de Estudios (15/02/2025 - 16/02/2025)",
        relatedRequestId: 1003,
      },
      {
        id: 3003,
        name: "Acta de Nacimiento - Ana Pérez.pdf",
        type: "birth",
        uploadDate: "2025-01-05",
        status: "Revisado",
        reviewDate: "2025-01-06",
        reviewerId: "HR001",
        filePath: "/documents/3003.pdf",
        relatedRequest: "Documento de Dependiente",
        relatedRequestId: null,
      },
    ]

    return NextResponse.json(documents)
  } catch (error) {
    console.error("Error al obtener documentos:", error)
    return NextResponse.json({ error: "Error al obtener datos de documentos" }, { status: 500 })
  }
}
