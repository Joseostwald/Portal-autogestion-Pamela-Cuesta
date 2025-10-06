"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"

// Server Action para subir un documento
export async function uploadDocument(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return { error: "No autorizado" }
    }

    // Extraer datos del formulario
    const type = formData.get("type") as string
    const relatedRequest = formData.get("relatedRequest") as string
    const file = formData.get("file") as File

    // Validación básica
    if (!type || !file) {
      return { error: "Datos incompletos" }
    }

    // En producción, aquí se subiría el archivo a un almacenamiento (S3, Azure Blob, etc.)
    // y se registraría en la base de datos

    // Simulación de registro de documento
    const document = {
      id: Math.floor(Math.random() * 10000),
      employeeId: session.user.employeeId,
      name: file.name,
      type,
      uploadDate: new Date().toISOString(),
      status: "Pendiente de Revisión",
      reviewDate: null,
      reviewerId: null,
      filePath: `/documents/${Math.floor(Math.random() * 10000)}.pdf`,
      relatedRequest: relatedRequest || null,
      relatedRequestId: relatedRequest ? Number.parseInt(relatedRequest.split("-")[1]) : null,
    }

    // Revalidar la página para mostrar los cambios
    revalidatePath("/documents")

    return {
      success: true,
      message: "Documento subido correctamente",
      documentId: document.id,
    }
  } catch (error) {
    console.error("Error al subir documento:", error)
    return { error: "Error al procesar la solicitud" }
  }
}

// Server Action para revisar un documento (para supervisores y RRHH)
export async function reviewDocument(documentId: string, approved: boolean) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !["supervisor", "rrhh-approver", "rrhh-admin"].includes(session.user.role)) {
      return { error: "No autorizado" }
    }

    // En producción, aquí se actualizaría el estado del documento en la base de datos
    // y se notificaría al empleado

    // Revalidar la página para mostrar los cambios
    revalidatePath("/supervisor")
    revalidatePath("/rrhh")

    return {
      success: true,
      message: approved ? "Documento aprobado correctamente" : "Documento rechazado correctamente",
    }
  } catch (error) {
    console.error("Error al revisar documento:", error)
    return { error: "Error al procesar la solicitud" }
  }
}
