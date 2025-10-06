"use server"

import { revalidatePath } from "next/cache"

// Server Action para solicitar un permiso
export async function requestPermission(formData: FormData) {
  try {
    // Extraer datos del formulario
    const type = formData.get("type") as string
    const startDate = formData.get("startDate") as string
    const endDate = formData.get("endDate") as string
    const startTime = formData.get("startTime") as string
    const endTime = formData.get("endTime") as string
    const reason = formData.get("reason") as string

    // Validación básica
    if (!type || !startDate || !endDate || !reason) {
      return { error: "Datos incompletos" }
    }

    // Simulación de registro de solicitud
    const permissionRequest = {
      id: Math.floor(Math.random() * 10000),
      employeeId: "E001", // ID fijo para simulación
      type,
      startDate,
      endDate,
      startTime: startTime || null,
      endTime: endTime || null,
      reason,
      status: "Pendiente",
      requestDate: new Date().toISOString(),
      resolutionDate: null,
      rejectionReason: null,
      approverId: null,
    }

    // Revalidar la página para mostrar los cambios
    revalidatePath("/requests")

    return {
      success: true,
      message: "Solicitud de permiso enviada correctamente",
      requestId: permissionRequest.id,
    }
  } catch (error) {
    console.error("Error al solicitar permiso:", error)
    return { error: "Error al procesar la solicitud" }
  }
}

// Server Action para aprobar un permiso (para supervisores)
export async function approvePermission(permissionId: string) {
  try {
    // Simulación de aprobación
    // Revalidar la página para mostrar los cambios
    revalidatePath("/supervisor")

    return {
      success: true,
      message: "Permiso aprobado correctamente",
    }
  } catch (error) {
    console.error("Error al aprobar permiso:", error)
    return { error: "Error al procesar la solicitud" }
  }
}

// Server Action para rechazar un permiso (para supervisores)
export async function rejectPermission(permissionId: string, reason: string) {
  try {
    if (!reason) {
      return { error: "Debe proporcionar un motivo de rechazo" }
    }

    // Simulación de rechazo
    // Revalidar la página para mostrar los cambios
    revalidatePath("/supervisor")

    return {
      success: true,
      message: "Permiso rechazado correctamente",
    }
  } catch (error) {
    console.error("Error al rechazar permiso:", error)
    return { error: "Error al procesar la solicitud" }
  }
}
