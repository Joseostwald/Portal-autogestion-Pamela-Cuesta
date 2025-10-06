import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"

// Endpoint para obtener las noticias
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 })
    }

    // Obtener parámetros de consulta
    const url = new URL(req.url)
    const category = url.searchParams.get("category") || "all"

    // En producción, aquí se realizaría la consulta a la base de datos
    // Por ahora, simulamos los datos para desarrollo

    const allNews = [
      {
        id: 4001,
        title: "Actualización de Políticas de Permisos",
        content: `<p>Estimados colaboradores,</p>
        <p>Nos complace informarles que hemos actualizado nuestras políticas de solicitud de permisos para hacerlas más eficientes y adaptadas a las necesidades de nuestro personal.</p>
        <p>A partir del 1 de mayo de 2025, todos los permisos deberán ser solicitados a través de este portal de autogestión, lo que permitirá un seguimiento más efectivo y una respuesta más rápida por parte de los supervisores y el departamento de Recursos Humanos.</p>
        <p>Los principales cambios incluyen:</p>
        <ul>
          <li>Nuevas categorías de permisos disponibles</li>
          <li>Plazos de solicitud más flexibles para emergencias</li>
          <li>Proceso de aprobación simplificado</li>
          <li>Notificaciones automáticas sobre el estado de las solicitudes</li>
        </ul>
        <p>Para más información, pueden consultar el documento completo de políticas en la sección de documentos institucionales o contactar directamente al departamento de Recursos Humanos.</p>
        <p>Atentamente,<br>Departamento de Recursos Humanos</p>`,
        category: "policies",
        published: true,
        creationDate: "2025-04-27",
        publicationDate: "2025-04-28",
        authorId: "HR001",
      },
      {
        id: 4002,
        title: "Nuevo Proceso de Certificaciones",
        content: `<p>Estimados colaboradores,</p>
        <p>Nos complace anunciar que a partir del 1 de mayo de 2025, todas las certificaciones laborales se tramitarán exclusivamente a través de este portal de autogestión.</p>
        <p>Este nuevo proceso permitirá:</p>
        <ul>
          <li>Solicitar certificaciones de manera rápida y sencilla</li>
          <li>Seguimiento en tiempo real del estado de su solicitud</li>
          <li>Descarga directa de los documentos firmados</li>
          <li>Reducción significativa en los tiempos de entrega</li>
        </ul>
        <p>Las certificaciones disponibles incluyen: certificación laboral general, carta para banco, carta para visa, certificación militar y certificación de ingresos.</p>
        <p>Para cualquier consulta sobre este nuevo proceso, no duden en contactar al departamento de Recursos Humanos.</p>
        <p>Atentamente,<br>Departamento de Recursos Humanos</p>`,
        category: "announcements",
        published: true,
        creationDate: "2025-04-24",
        publicationDate: "2025-04-25",
        authorId: "HR001",
      },
      {
        id: 4003,
        title: "Mantenimiento Programado",
        content: `<p>Estimados usuarios,</p>
        <p>Les informamos que el próximo domingo 4 de mayo de 2025, de 2:00 AM a 4:00 AM, se llevará a cabo un mantenimiento programado en nuestros sistemas.</p>
        <p>Durante este período, el portal de autogestión de Recursos Humanos no estará disponible. Les pedimos disculpas por cualquier inconveniente que esto pueda causar.</p>
        <p>Este mantenimiento es necesario para implementar mejoras en el rendimiento y la seguridad del sistema, lo que resultará en una mejor experiencia para todos los usuarios.</p>
        <p>Agradecemos su comprensión y colaboración.</p>
        <p>Atentamente,<br>Departamento de Tecnología</p>`,
        category: "announcements",
        published: true,
        creationDate: "2025-04-21",
        publicationDate: "2025-04-22",
        authorId: "IT001",
      },
      {
        id: 4004,
        title: "Jornada de Vacunación",
        content: `<p>Estimados colaboradores,</p>
        <p>Nos complace informarles que el próximo 20 de mayo de 2025 se llevará a cabo una jornada de vacunación contra la influenza en nuestras instalaciones.</p>
        <p>La jornada se realizará en el área de enfermería de 9:00 AM a 3:00 PM. No es necesario agendar cita previa.</p>
        <p>Requisitos:</p>
        <ul>
          <li>Presentar cédula de identidad</li>
          <li>Llevar carnet de vacunación (si lo tiene)</li>
        </ul>
        <p>Esta iniciativa forma parte de nuestro programa de bienestar y salud ocupacional.</p>
        <p>Atentamente,<br>Departamento de Recursos Humanos</p>`,
        category: "events",
        published: false,
        creationDate: "2025-04-15",
        publicationDate: null,
        authorId: "HR002",
      },
    ]

    // Filtrar por categoría si es necesario
    const news =
      category === "all"
        ? allNews.filter((item) => item.published)
        : allNews.filter((item) => item.category === category && item.published)

    return NextResponse.json(news)
  } catch (error) {
    console.error("Error al obtener noticias:", error)
    return NextResponse.json({ error: "Error al obtener noticias" }, { status: 500 })
  }
}
