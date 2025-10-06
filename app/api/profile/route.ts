import { type NextRequest, NextResponse } from "next/server"

// Endpoint para obtener los datos del perfil del usuario
export async function GET(req: NextRequest) {
  try {
    // Simulación de datos para desarrollo
    const profileData = {
      personal: {
        fullName: "Juan Carlos Pérez Rodríguez",
        documentId: "001-0123456-7",
        birthDate: "1985-03-15",
        gender: "Masculino",
        maritalStatus: "Casado",
        bloodType: "O+",
      },
      contact: {
        email: "juan.perez@911.gob.do",
        personalEmail: "juanperez@gmail.com",
        mobilePhone: "809-555-1234",
        homePhone: "809-555-5678",
        extension: "4321",
        emergencyContact: "María Rodríguez - 809-555-9876",
      },
      address: {
        fullAddress: "Calle Principal #123, Residencial Las Flores, Apto. 4B",
        sector: "Piantini",
        city: "Santo Domingo",
        province: "Distrito Nacional",
      },
      work: {
        position: "Analista de Sistemas",
        department: "Tecnología",
        supervisor: "María González - Gerente de Desarrollo",
        startDate: "2018-06-10",
        employeeType: "Fijo",
        status: "Activo",
      },
      dependents: [
        {
          name: "Ana Pérez",
          relationship: "Hija",
          birthDate: "2015-12-05",
          documentId: "402-1234567-8",
        },
        {
          name: "Laura Martínez",
          relationship: "Cónyuge",
          birthDate: "1987-07-18",
          documentId: "001-2345678-9",
        },
      ],
      education: [
        {
          degree: "Ingeniería en Sistemas",
          institution: "Universidad Autónoma de Santo Domingo",
          period: "2005 - 2010",
          level: "Licenciatura",
        },
        {
          degree: "Maestría en Gestión de Proyectos",
          institution: "INTEC",
          period: "2012 - 2014",
          level: "Postgrado",
        },
      ],
    }

    return NextResponse.json(profileData)
  } catch (error) {
    console.error("Error al obtener perfil:", error)
    return NextResponse.json({ error: "Error al obtener datos del perfil" }, { status: 500 })
  }
}
