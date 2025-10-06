import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"

// Endpoint para obtener los permisos del usuario
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    // En producción, aquí se realizaría la consulta a la base de datos
    // Por ahora, simulamos los datos para desarrollo

    const permissions = [
      {
        id: 1001,
        type: "Médico",
        startDate: "2025-04-10",
        endDate: "2025-04-12",
        reason: "Cita médica para exámenes de rutina",
        status: "Pendiente",
        requestDate: "2025-04-05",
        resolutionDate: null,
        rejectionReason: null,
        approverId: null,
      },
      {
        id: 1002,
        type: "Personal",
        startDate: "2025-03-25",
        endDate: "2025-03-25",
        reason: "Trámites personales",
        status: "Aprobado",
        requestDate: "2025-03-20",
        resolutionDate: "2025-03-22",
        rejectionReason: null,
        approverId: "S001",
      },
      {
        id: 1003,
        type: "Estudios",
        startDate: "2025-02-15",
        endDate: "2025-02-16",
        reason: "Examen final de maestría",
        status: "Aprobado",
        requestDate: "2025-02-10",
        resolutionDate: "2025-02-12",
        rejectionReason: null,
        approverId: "S001",
      },
    ]

    return NextResponse.json(permissions)
  } catch (error) {
    console.error("Error al obtener permisos:", error)
    return NextResponse.json({ error: "Error al obtener datos de permisos" }, { status: 500 })
  }
}

// Endpoint para solicitar un nuevo permiso
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    const data = await req.json()

    // Validación básica
    if (!data.type || !data.startDate || !data.endDate || !data.reason) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 })
    }

    // En producción, aquí se registraría la solicitud en la base de datos
    // y se notificaría al supervisor

    // Simulación de registro de solicitud
    const permissionRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: session.user.employeeId,
      type: data.type,
      startDate: data.startDate,
      endDate: data.endDate,
      startTime: data.startTime || null,
      endTime: data.endTime || null,
      reason: data.reason,
      status: "Pendiente",
      requestDate: new Date().toISOString(),
      resolutionDate: null,
      rejectionReason: null,
      approverId: null,
    }

    return NextResponse.json({
      success: true,
      message: "Solicitud de permiso enviada correctamente",
      requestId: permissionRequest.id,
    })
  } catch (error) {
    console.error("Error al solicitar permiso:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
