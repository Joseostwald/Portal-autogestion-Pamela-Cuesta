import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../auth/[...nextauth]/route"

// Endpoint para solicitar actualización de perfil
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const data = await req.json()

    // Validación básica
    if (!data.field || !data.currentValue || !data.proposedValue) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 })
    }

    // En producción, aquí se registraría la solicitud en la base de datos
    // y se notificaría al personal de RRHH

    // Simulación de registro de solicitud
    const updateRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: session.user.employeeId,
      field: data.field,
      currentValue: data.currentValue,
      proposedValue: data.proposedValue,
      status: "Pendiente",
      requestDate: new Date().toISOString(),
      resolutionDate: null,
      rejectionReason: null,
      approverId: null,
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud de actualización enviada correctamente",
      requestId: updateRequest.id,
    })
  } catch (error) {
    console.error("Error al solicitar actualización:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
