import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, FileText, Users, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-xl">Portal RRHH 911</span>
          </div>
          <Link href="/login">
            <Button>Iniciar Sesión</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="container">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Bienvenido al Portal de Recursos Humanos
            </h1>
            <p className="text-xl text-muted-foreground">
              Gestiona tus solicitudes, documentos e información personal de manera fácil y segura. Accede a todas las
              herramientas que necesitas para tu trabajo en el Sistema 911.
            </p>
            <Link href="/login">
              <Button size="lg" className="mt-4">
                Acceder al Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FileText className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">Gestión de Solicitudes</h3>
                  <p className="text-muted-foreground">
                    Solicita permisos, certificaciones y otros documentos de manera rápida y sencilla.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Solicitudes de permisos</li>
                    <li>• Certificaciones laborales</li>
                    <li>• Seguimiento en tiempo real</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold">Información Personal</h3>
                  <p className="text-muted-foreground">
                    Mantén actualizada tu información personal y consulta tu historial laboral.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Perfil personal</li>
                    <li>• Historial de solicitudes</li>
                    <li>• Documentos personales</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <Clock className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold">Acceso 24/7</h3>
                  <p className="text-muted-foreground">
                    Accede al portal en cualquier momento y desde cualquier dispositivo.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Disponible las 24 horas</li>
                    <li>• Acceso desde móvil</li>
                    <li>• Interfaz intuitiva</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl font-bold">¿Listo para comenzar?</h2>
          <p className="text-xl">
            Inicia sesión con tus credenciales para acceder a todas las funcionalidades del portal.
          </p>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              Iniciar Sesión Ahora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
