import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import ClientLayout from "./clientLayout"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Portal RRHH 911 - Sistema de Recursos Humanos",
  description:
    "Sistema integral de gestión de recursos humanos para empleados del Sistema Nacional de Emergencias 911. Accede para gestionar tus solicitudes de permisos, certificaciones, documentos laborales e información personal de manera segura y eficiente.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
