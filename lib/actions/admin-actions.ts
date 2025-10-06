"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { revalidatePath } from "next/cache"

// Server Action para asignar un rol a un usuario
export async function assignRole(userId: string, role: string) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || session.user.role !== "rrhh-admin") {
      return { error: "No autorizado" }
    }

    // Validación básica
    if (!userId || !role) {
      return { error: "Datos incompletos" }
    }

    // Validar que el rol sea válido
    const validRoles = ["employee", "supervisor", "rrhh-approver", "rrhh-admin"]
    if (!validRoles.includes(role)) {
      return { error: "Rol no válido" }
    }

    // En producción, aquí se actualizaría el rol del usuario en la base de datos

    // Revalidar la página para mostrar los cambios
    revalidatePath("/admin")

    return {
      success: true,
      message: "Rol asignado correctamente",
    }
  } catch (error) {
    console.error("Error al asignar rol:", error)
    return { error: "Error al procesar la solicitud" }
  }
}

// Server Action para crear una nueva noticia
export async function createNews(formData: FormData) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || !session.user || !["rrhh-admin", "rrhh-approver"].includes(session.user.role)) {
      return { error: "No autorizado" }
    }

    // Extraer datos del formulario
    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const category = formData.get("category") as string
    const published = formData.get("published") === "true"

    // Validación básica
    if (!title || !content || !category) {
      return { error: "Datos incompletos" }
    }

    // En producción, aquí se registraría la noticia en la base de datos

    // Simulación de registro de noticia
    const news = {
      id: Math.floor(Math.random() * 10000),
      title,
      content,
      category,
      published,
      creationDate: new Date().toISOString(),
      publicationDate: published ? new Date().toISOString() : null,
      authorId: session.user.employeeId,
    }

    // Revalidar la página para mostrar los cambios
    revalidatePath("/admin")
    revalidatePath("/news")

    return {
      success: true,
      message: "Noticia creada correctamente",
      newsId: news.id,
    }
  } catch (error) {
    console.error("Error al crear noticia:", error)
    return { error: "Error al procesar la solicitud" }
  }
}
