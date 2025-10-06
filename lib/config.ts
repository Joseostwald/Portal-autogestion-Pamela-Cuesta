// Configuración simplificada sin dependencias de variables de entorno

// URL base de la aplicación (para uso interno)
export const BASE_URL = "https://v0.dev"

// Configuración de la aplicación
export const appConfig = {
  name: "Portal de Autogestión RRHH - Institución 911",
  description: "Portal de autogestión para empleados de la Institución 911",
  isDevelopment: true, // Siempre en modo desarrollo para v0.dev
}

// Datos simulados para desarrollo
export const mockData = {
  // Configuración simulada para integraciones
  app2: {
    apiUrl: "https://api-mock.example.com",
    apiKey: "development-key-app2",
  },

  // Configuración simulada para correo
  email: {
    sender: "notificaciones-dev@example.com",
  },
}
