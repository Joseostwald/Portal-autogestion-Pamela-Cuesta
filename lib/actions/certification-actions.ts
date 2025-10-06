"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"

// Server Action para solicitar una certificación
export async function requestCertification(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return { error: "No autorizado" }
    }

    // Extraer datos del formulario
    const type = formData.get("type") as string
    const purpose = formData.get("purpose") as string
    const includesSalary = formData.get("includesSalary") as string
    const bankName = formData.get("bankName") as string
    const destinationCountry = formData.get("destinationCountry") as string

    // Validación básica
    if (!type || !purpose) {
      return { error: "Datos incompletos" }
    }

    // En producción, aquí se registraría la solicitud en la base de datos
    // y se notificaría al personal de RRHH

    // Simulación de registro de solicitud
    const certificationRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: session.user.employeeId,
      type,
      purpose,
      status: "Pendiente de Firma",
      requestDate: new Date().toISOString(),
      signDate: null,
      signerId: null,
      documentPath: null,
      includesSalary: includesSalary === "yes",
      additionalData: {
        bankName: bankName || null,
        destinationCountry: destinationCountry || null,
      },
    }

    // Revalidar la página para mostrar los cambios
    revalidatePath("/requests")

    return {
      success: true,
      message: "Solicitud de certificación enviada correctamente",
      requestId: certificationRequest.id,
    }
  } catch (error) {
    console.error("Error al solicitar certificación:", error)
    return { error: "Error al procesar la solicitud" }
  }
}

// Server Action para firmar una certificación (para personal de RRHH)
export async function signCertification(certificationId: string) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !["rrhh-approver", "rrhh-admin"].includes(session.user.role)) {
      return { error: "No autorizado" }
    }

    // En producción, aquí se actualizaría el estado de la certificación en la base de datos,
    // se generaría el PDF firmado y se notificaría al empleado

    // Revalidar la página para mostrar los cambios
    revalidatePath("/rrhh")

    return {
      success: true,
      message: "Certificación firmada correctamente",
    }
  } catch (error) {
    console.error("Error al firmar certificación:", error)
    return { error: "Error al procesar la solicitud" }
  }
}
