# Portal de Autogestión RRHH - Institución 911

Este proyecto implementa un portal de autogestión para empleados de la Institución 911, permitiendo la gestión de perfiles, solicitudes de permisos, certificaciones, documentos y más.

## Configuración del Entorno

### Variables de Entorno

El proyecto incluye valores predeterminados para desarrollo en el archivo `.env`, pero para entornos de producción, debes configurar estas variables con valores reales y seguros.

#### Configuración para Desarrollo

Para desarrollo local, puedes usar el archivo `.env` incluido que contiene valores predeterminados. Estos valores permiten que la aplicación funcione en modo de simulación sin necesidad de configuraciones adicionales.

#### Configuración para Producción

Para entornos de producción, debes crear un archivo `.env.production.local` (que no debe ser incluido en el control de versiones) con valores reales:

\`\`\`env
# Variables de autenticación
NEXTAUTH_SECRET=una_clave_secreta_larga_y_aleatoria
NEXTAUTH_URL=https://tu-dominio-de-produccion.com

# Variables de integración con App2 RRHH
APP2_API_URL=https://api.app2rrhh.911.gob.do
APP2_API_KEY=tu_clave_api_real_para_app2

# Variables para el servicio de correo electrónico
EMAIL_API_KEY=tu_clave_api_real_para_servicio_de_correo
EMAIL_SENDER=notificaciones@911.gob.do

# Otras variables de configuración
NODE_ENV=production
\`\`\`

### Variables Críticas

- **NEXTAUTH_SECRET**: Es especialmente importante para la seguridad de la autenticación. Debe ser una cadena aleatoria larga y segura en producción.
- **NEXTAUTH_URL**: URL base de la aplicación. En desarrollo, se detecta automáticamente, pero en producción debe configurarse explícitamente.
- **APP2_API_KEY**: Clave de API para autenticarse con el sistema App2 RRHH.
- **EMAIL_API_KEY**: Clave de API para el servicio de correo electrónico.

### Configuración de NEXTAUTH_URL

La variable `NEXTAUTH_URL` es especialmente importante para el funcionamiento correcto de NextAuth.js:

- **En desarrollo**: Si no se proporciona, se detecta automáticamente como `http://localhost:3000`.
- **En Vercel**: Si no se proporciona, se detecta automáticamente a partir de `VERCEL_URL`.
- **En otros entornos de producción**: Debe configurarse explícitamente con la URL base completa de la aplicación (por ejemplo, `https://portal-rrhh.911.gob.do`).

## Instalación y Ejecución

1. Clona el repositorio:
   \`\`\`bash
   git clone https://github.com/institucion911/portal-rrhh.git
   cd portal-rrhh
   \`\`\`

2. Instala las dependencias:
   \`\`\`bash
   npm install
   \`\`\`

3. Ejecuta el servidor de desarrollo:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Credenciales de Prueba

Para el entorno de desarrollo, puedes usar las siguientes credenciales de prueba:

| Usuario    | Contraseña | Rol          |
|------------|------------|--------------|
| admin      | admin      | rrhh-admin   |
| supervisor | supervisor | supervisor   |
| empleado   | empleado   | employee     |

## Comportamiento en Desarrollo vs. Producción

- **En desarrollo**: La aplicación utiliza valores predeterminados y simula las llamadas a APIs externas y el envío de correos. Verás advertencias en la consola indicando que se están utilizando configuraciones de desarrollo.
  
- **En producción**: La aplicación utiliza las variables de entorno configuradas para conectarse a sistemas reales. Todas las variables deben estar correctamente configuradas.

## Despliegue en Producción

Para desplegar en producción, sigue estos pasos:

1. Configura las variables de entorno de producción como se describió anteriormente.

2. Construye la aplicación:
   \`\`\`bash
   npm run build
   \`\`\`

3. Inicia el servidor de producción:
   \`\`\`bash
   npm start
   \`\`\`

### Despliegue en Vercel

Si despliegas en Vercel, configura las variables de entorno en la interfaz de Vercel. La aplicación detectará automáticamente la URL de despliegue a través de `VERCEL_URL`, pero es recomendable configurar explícitamente `NEXTAUTH_URL` para mayor seguridad.

## Documentación Adicional

Para más información sobre la arquitectura, integración con sistemas existentes y guías de usuario, consulta la documentación en la carpeta `docs/`.
