import { jsPDF } from "jspdf"
import "jspdf-autotable"

// Función para generar una certificación laboral en PDF
export async function generateEmploymentCertification(employeeData: any, certificationData: any) {
  try {
    // Crear un nuevo documento PDF
    const doc = new jsPDF()

    // Agregar encabezado con logo institucional
    // En producción, aquí se cargaría el logo institucional
    doc.setFontSize(18)
    doc.setFont("helvetica", "bold")
    doc.text("INSTITUCIÓN 911", 105, 20, { align: "center" })

    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.text("DIRECCIÓN DE RECURSOS HUMANOS", 105, 30, { align: "center" })

    // Agregar título del documento
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    doc.text("CERTIFICACIÓN LABORAL", 105, 50, { align: "center" })

    // Agregar fecha
    const today = new Date()
    const formattedDate = `${today.getDate()} de ${getMonthName(today.getMonth())} de ${today.getFullYear()}`
    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    doc.text(`Santo Domingo, D.N.\n${formattedDate}`, 20, 70)

    // Agregar contenido de la certificación
    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")

    let content = `Por medio de la presente, la Dirección de Recursos Humanos de la Institución 911, certifica que ${employeeData.personal.fullName}, portador(a) de la cédula de identidad y electoral No. ${employeeData.personal.documentId}, labora en esta institución desde el ${formatDate(employeeData.work.startDate)}, desempeñando el cargo de ${employeeData.work.position} en el Departamento de ${employeeData.work.department}.`

    // Agregar información de salario si se solicitó
    if (certificationData.includesSalary) {
      content += `\n\nEl(La) mismo(a) devenga un salario mensual de RD$75,000.00 (Setenta y Cinco Mil Pesos Dominicanos con 00/100).`
    }

    // Agregar propósito de la certificación
    content += `\n\nLa presente certificación se expide a solicitud de la parte interesada para fines de ${certificationData.purpose}.`

    // Agregar texto de validez
    content += `\n\nEsta certificación tiene una validez de treinta (30) días a partir de la fecha de emisión.`

    // Agregar el contenido al PDF con formato de párrafo
    const splitContent = doc.splitTextToSize(content, 170)
    doc.text(splitContent, 20, 90)

    // Agregar firma
    const signatureY = 90 + splitContent.length * 7 + 30
    doc.setFontSize(12)
    doc.setFont("helvetica", "bold")
    doc.text("_______________________________", 105, signatureY, { align: "center" })
    doc.text("Lic. Carlos Rodríguez", 105, signatureY + 10, { align: "center" })
    doc.setFont("helvetica", "normal")
    doc.text("Director de Recursos Humanos", 105, signatureY + 20, { align: "center" })

    // Agregar pie de página
    doc.setFontSize(8)
    doc.text("Documento generado electrónicamente a través del Portal de Autogestión de RRHH", 105, 280, {
      align: "center",
    })

    // Retornar el documento como base64
    return doc.output("datauristring")
  } catch (error) {
    console.error("Error al generar certificación:", error)
    throw new Error("Error al generar la certificación")
  }
}

// Función auxiliar para obtener el nombre del mes
function getMonthName(month: number): string {
  const months = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ]
  return months[month]
}

// Función auxiliar para formatear fechas
function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return `${date.getDate()} de ${getMonthName(date.getMonth())} de ${date.getFullYear()}`
}
