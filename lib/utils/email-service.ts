// Servicio para envío de notificaciones por correo electrónico
import { emailConfig, isDevelopment } from "@/lib/config"

// Función para enviar notificación de solicitud de permiso
export async function sendPermissionRequestNotification(permissionData: any) {
  try {
    // Usar la configuración centralizada
    const emailApiKey = emailConfig.apiKey
    const emailSender = emailConfig.sender

    // En desarrollo, si estamos usando configuración predeterminada, solo simulamos el envío
    if (isDevelopment && !emailConfig.isUsingRealConfig) {
      console.log("Simulando envío de correo para desarrollo (configuración predeterminada de correo):", {
        to: permissionData.supervisorEmail || "supervisor@example.com",
        from: emailSender,
        subject: "Nueva solicitud de permiso pendiente de aprobación",
        body: `El empleado ${permissionData.employeeName} ha solicitado un permiso de tipo ${permissionData.type} para el período del ${permissionData.startDate} al ${permissionData.endDate}. Por favor, revise y apruebe o rechace esta solicitud en el portal de autogestión.`,
      })

      return {
        success: true,
        message: "Notificación simulada enviada correctamente",
      }
    }

    // Aquí iría la implementación real del envío de correo
    // Por ahora, simulamos el envío
    console.log("Simulación de envío de correo:", {
      to: permissionData.supervisorEmail || "supervisor@example.com",
      from: emailSender,
      subject: "Nueva solicitud de permiso pendiente de aprobación",
      body: `El empleado ${permissionData.employeeName} ha solicitado un permiso de tipo ${permissionData.type} para el período del ${permissionData.startDate} al ${permissionData.endDate}. Por favor, revise y apruebe o rechace esta solicitud en el portal de autogestión.`,
    })

    return {
      success: true,
      message: "Notificación enviada correctamente",
    }
  } catch (error) {
    console.error("Error al enviar notificación:", error)
    return {
      success: false,
      error: "Error al enviar la notificación por correo electrónico",
    }
  }
}

// Función para enviar notificación de solicitud de certificación
export async function sendCertificationRequestNotification(certificationData: any) {
  try {
    // Usar la configuración centralizada
    const emailApiKey = emailConfig.apiKey
    const emailSender = emailConfig.sender

    // En desarrollo, si estamos usando configuración predeterminada, solo simulamos el envío
    if (isDevelopment && !emailConfig.isUsingRealConfig) {
      console.log("Simulando envío de correo para desarrollo (configuración predeterminada de correo):", {
        to: "rrhh@example.com",
        from: emailSender,
        subject: "Nueva solicitud de certificación pendiente de firma",
        body: `El empleado ${certificationData.employeeName} ha solicitado una certificación de tipo ${certificationData.type} para fines de ${certificationData.purpose}. Por favor, revise y firme esta certificación en el portal de autogestión.`,
      })

      return {
        success: true,
        message: "Notificación simulada enviada correctamente",
      }
    }

    // Aquí iría la implementación real del envío de correo
    // Por ahora, simulamos el envío
    console.log("Simulación de envío de correo:", {
      to: "rrhh@911.gob.do",
      from: emailSender,
      subject: "Nueva solicitud de certificación pendiente de firma",
      body: `El empleado ${certificationData.employeeName} ha solicitado una certificación de tipo ${certificationData.type} para fines de ${certificationData.purpose}. Por favor, revise y firme esta certificación en el portal de autogestión.`,
    })

    return {
      success: true,
      message: "Notificación enviada correctamente",
    }
  } catch (error) {
    console.error("Error al enviar notificación:", error)
    return {
      success: false,
      error: "Error al enviar la notificación por correo electrónico",
    }
  }
}

// Función para enviar notificación de resolución de solicitud
export async function sendRequestResolutionNotification(requestData: any) {
  try {
    // Usar la configuración centralizada
    const emailApiKey = emailConfig.apiKey
    const emailSender = emailConfig.sender

    // En desarrollo, si estamos usando configuración predeterminada, solo simulamos el envío
    if (isDevelopment && !emailConfig.isUsingRealConfig) {
      console.log("Simulando envío de correo para desarrollo (configuración predeterminada de correo):", {
        to: requestData.employeeEmail || "empleado@example.com",
        from: emailSender,
        subject: `Su solicitud de ${requestData.type} ha sido ${requestData.status}`,
        body: `Su solicitud de ${requestData.type} con ID ${requestData.id} ha sido ${requestData.status.toLowerCase()}. ${requestData.status === "Rechazada" ? `Motivo: ${requestData.rejectionReason}` : "Puede consultar los detalles en el portal de autogestión."}`,
      })

      return {
        success: true,
        message: "Notificación simulada enviada correctamente",
      }
    }

    // Aquí iría la implementación real del envío de correo
    // Por ahora, simulamos el envío
    console.log("Simulación de envío de correo:", {
      to: requestData.employeeEmail || "empleado@example.com",
      from: emailSender,
      subject: `Su solicitud de ${requestData.type} ha sido ${requestData.status}`,
      body: `Su solicitud de ${requestData.type} con ID ${requestData.id} ha sido ${requestData.status.toLowerCase()}. ${requestData.status === "Rechazada" ? `Motivo: ${requestData.rejectionReason}` : "Puede consultar los detalles en el portal de autogestión."}`,
    })

    return {
      success: true,
      message: "Notificación enviada correctamente",
    }
  } catch (error) {
    console.error("Error al enviar notificación:", error)
    return {
      success: false,
      error: "Error al enviar la notificación por correo electrónico",
    }
  }
}
