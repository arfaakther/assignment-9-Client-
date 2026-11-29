// Demo auth types. Swap these for your better-auth session user when ready.
export const AUTH_ROLE_COOKIE = "gearloop-role"

export type UserRole = "admin" | "owner"

export type AuthUser = {
  id: string
  name: string
  email: string
  role: UserRole
}

export const demoUsers: Record<UserRole, AuthUser> = {
  admin: {
    id: "demo-admin",
    name: "Demo Admin",
    email: "admin@gearloop.com",
    role: "admin",
  },
  owner: {
    id: "demo-owner",
    name: "Demo Owner",
    email: "owner@gearloop.com",
    role: "owner",
  },
}

export function isUserRole(
  value: string | null | undefined
): value is UserRole {
  return value === "admin" || value === "owner"
}
