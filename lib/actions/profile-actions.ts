"use server"

import { revalidatePath } from "next/cache"

// Server Action para solicitar actualización de perfil
export async function requestProfileUpdate(formData: FormData) {
  try {
    // Extraer datos del formulario
    const field = formData.get("field") as string
    const currentValue = formData.get("currentValue") as string
    const proposedValue = formData.get("proposedValue") as string

    // Validación básica
    if (!field || !currentValue || !proposedValue) {
      return { error: "Datos incompletos" }
    }

    // Simulación de registro de solicitud
    const updateRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: "E001", // ID fijo para simulación
      field,
      currentValue,
      proposedValue,
      status: "Pendiente",
      requestDate: new Date().toISOString(),
      resolutionDate: null,
      rejectionReason: null,
      approverId: null,
    }

    // Revalidar la página para mostrar los cambios
    revalidatePath("/profile")

    return {
      success: true,
      message: "Solicitud de actualización enviada correctamente",
      requestId: updateRequest.id,
    }
  } catch (error) {
    console.error("Error al solicitar actualización:", error)
    return { error: "Error al procesar la solicitud" }
  }
}
