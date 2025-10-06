"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

type UserRole = "Empleado" | "Supervisor" | "Administrador"

type User = {
  id: string
  username: string
  name: string
  email: string
  role: UserRole
  department: string
  position: string
  permissions: string[]
}

type AuthContextType = {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
  hasPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users database (ocultos pero funcionales)
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  empleado1: {
    password: "123456",
    user: {
      id: "1",
      username: "empleado1",
      name: "Juan Pérez",
      email: "juan.perez@911.gob.do",
      role: "Empleado",
      department: "Operaciones",
      position: "Operador de Emergencias",
      permissions: ["view_profile", "request_permission", "request_certification", "view_documents", "view_payroll"],
    },
  },
  supervisor1: {
    password: "123456",
    user: {
      id: "2",
      username: "supervisor1",
      name: "María García",
      email: "maria.garcia@911.gob.do",
      role: "Supervisor",
      department: "Operaciones",
      position: "Supervisora de Turno",
      permissions: [
        "view_profile",
        "request_permission",
        "request_certification",
        "view_documents",
        "view_payroll",
        "approve_requests",
        "view_team",
        "manage_team",
      ],
    },
  },
  admin1: {
    password: "123456",
    user: {
      id: "3",
      username: "admin1",
      name: "Carlos López",
      email: "carlos.lopez@911.gob.do",
      role: "Administrador",
      department: "Recursos Humanos",
      position: "Director de RRHH",
      permissions: [
        "view_profile",
        "request_permission",
        "request_certification",
        "view_documents",
        "view_payroll",
        "approve_requests",
        "view_team",
        "manage_team",
        "manage_users",
        "manage_system",
        "view_reports",
        "manage_security",
      ],
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const userRecord = MOCK_USERS[username]

    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user)
      localStorage.setItem("user", JSON.stringify(userRecord.user))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    router.push("/login")
  }

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    return user.permissions.includes(permission)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, hasPermission }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
