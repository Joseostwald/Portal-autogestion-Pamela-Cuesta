import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"

// Endpoint para obtener las certificaciones del usuario
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    // En producción, aquí se realizaría la consulta a la base de datos
    // Por ahora, simulamos los datos para desarrollo

    const certifications = [
      {
        id: 2001,
        type: "Certificación Laboral",
        purpose: "Trámites personales",
        status: "Pendiente de Firma",
        requestDate: "2025-04-20",
        signDate: null,
        signerId: null,
        documentPath: null,
        includesSalary: false,
      },
      {
        id: 2002,
        type: "Carta para Banco",
        purpose: "Solicitud de préstamo",
        status: "Firmada",
        requestDate: "2025-03-05",
        signDate: "2025-03-07",
        signerId: "HR001",
        documentPath: "/documents/certifications/2002.pdf",
        includesSalary: true,
      },
    ]

    return NextResponse.json(certifications)
  } catch (error) {
    console.error("Error al obtener certificaciones:", error)
    return NextResponse.json({ error: "Error al obtener datos de certificaciones" }, { status: 500 })
  }
}

// Endpoint para solicitar una nueva certificación
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const data = await req.json()

    // Validación básica
    if (!data.type || !data.purpose) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 })
    }

    // En producción, aquí se registraría la solicitud en la base de datos
    // y se notificaría al personal de RRHH

    // Simulación de registro de solicitud
    const certificationRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: session.user.employeeId,
      type: data.type,
      purpose: data.purpose,
      status: "Pendiente de Firma",
      requestDate: new Date().toISOString(),
      signDate: null,
      signerId: null,
      documentPath: null,
      includesSalary: data.includesSalary === "yes",
      additionalData: {
        bankName: data.bankName || null,
        destinationCountry: data.destinationCountry || null,
      },
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud de certificación enviada correctamente",
      requestId: certificationRequest.id,
    })
  } catch (error) {
    console.error("Error al solicitar certificación:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
