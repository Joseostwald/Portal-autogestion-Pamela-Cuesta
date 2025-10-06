"use client"

// Página de Configuración de Seguridad - Portal RRHH 911
// Versión: 1.1.0
// Fecha: 2025-01-09

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Lock, Key, AlertTriangle } from "lucide-react"

export default function SecurityConfigPage() {
  const securityOptions = [
    {
      title: "Políticas de Contraseña",
      description: "Configurar requisitos de contraseñas",
      icon: Lock,
      status: "Configurado",
    },
    {
      title: "Autenticación de Dos Factores",
      description: "Habilitar 2FA para administradores",
      icon: Key,
      status: "Pendiente",
    },
    {
      title: "Logs de Seguridad",
      description: "Revisar logs de acceso y seguridad",
      icon: Shield,
      status: "Activo",
    },
    {
      title: "Alertas de Seguridad",
      description: "Configurar alertas automáticas",
      icon: AlertTriangle,
      status: "Configurado",
    },
  ]

  return (
    <DashboardLayout>
      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Configuración de Seguridad</h1>
            <p className="text-muted-foreground">Gestionar configuraciones de seguridad del sistema</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {securityOptions.map((option, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <option.icon className="w-5 h-5" />
                  <span>{option.title}</span>
                </CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estado: {option.status}</span>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Configurar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
