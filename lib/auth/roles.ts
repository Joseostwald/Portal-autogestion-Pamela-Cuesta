// Sistema de Roles y Permisos - Portal RRHH 911
// Versión: 1.3.2
// Fecha: 2025-01-09
// Cambios: Corregidos permisos de supervisor

export const ROLES = {
  EMPLOYEE: "employee",
  SUPERVISOR: "supervisor",
  ADMIN: "admin",
} as const

export const PERMISSIONS = {
  // Permisos básicos
  VIEW_PROFILE: "view_profile",
  EDIT_PROFILE: "edit_profile",

  // Solicitudes
  REQUEST_PERMISSIONS: "request_permissions",
  REQUEST_CERTIFICATIONS: "request_certifications",

  // Documentos
  UPLOAD_DOCUMENTS: "upload_documents",
  VIEW_DOCUMENTS: "view_documents",

  // Supervisión
  APPROVE_REQUESTS: "approve_requests",
  VIEW_TEAM: "view_team",
  MANAGE_TEAM: "manage_team",

  // Administración
  MANAGE_USERS: "manage_users",
  SYSTEM_CONFIG: "system_config",
  VIEW_REPORTS: "view_reports",
  MANAGE_ROLES: "manage_roles",

  // Noticias
  VIEW_NEWS: "view_news",
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]
export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]

// Mapeo de roles a permisos - CORREGIDO
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [ROLES.EMPLOYEE]: [
    PERMISSIONS.VIEW_PROFILE,
    PERMISSIONS.EDIT_PROFILE,
    PERMISSIONS.REQUEST_PERMISSIONS,
    PERMISSIONS.REQUEST_CERTIFICATIONS,
    PERMISSIONS.UPLOAD_DOCUMENTS,
    PERMISSIONS.VIEW_DOCUMENTS,
    PERMISSIONS.VIEW_NEWS,
  ],
  [ROLES.SUPERVISOR]: [
    PERMISSIONS.VIEW_PROFILE,
    PERMISSIONS.EDIT_PROFILE,
    PERMISSIONS.REQUEST_PERMISSIONS,
    PERMISSIONS.REQUEST_CERTIFICATIONS,
    PERMISSIONS.UPLOAD_DOCUMENTS,
    PERMISSIONS.VIEW_DOCUMENTS,
    PERMISSIONS.APPROVE_REQUESTS,
    PERMISSIONS.VIEW_TEAM,
    PERMISSIONS.MANAGE_TEAM,
    PERMISSIONS.VIEW_NEWS,
  ],
  [ROLES.ADMIN]: [
    PERMISSIONS.VIEW_PROFILE,
    PERMISSIONS.EDIT_PROFILE,
    PERMISSIONS.REQUEST_PERMISSIONS,
    PERMISSIONS.REQUEST_CERTIFICATIONS,
    PERMISSIONS.UPLOAD_DOCUMENTS,
    PERMISSIONS.VIEW_DOCUMENTS,
    PERMISSIONS.APPROVE_REQUESTS,
    PERMISSIONS.VIEW_TEAM,
    PERMISSIONS.MANAGE_TEAM,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.SYSTEM_CONFIG,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.MANAGE_ROLES,
    PERMISSIONS.VIEW_NEWS,
  ],
}

export function hasPermission(userRole: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[userRole]?.includes(permission) || false
}

export function getRoleDisplayName(role: Role): string {
  const roleNames = {
    [ROLES.EMPLOYEE]: "Empleado",
    [ROLES.SUPERVISOR]: "Supervisor",
    [ROLES.ADMIN]: "Administrador",
  }
  return roleNames[role] || role
}
