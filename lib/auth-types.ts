// Demo auth types. Swap these for your better-auth session user when ready.
export const AUTH_ROLE_COOKIE = "gearloop-role"

export type UserRole = "admin" | "owner" | "user"

export type AuthUser = {
  id: string
  name: string
  email: string
  role: UserRole
  image: string
}



export function isUserRole(
  value: string | null | undefined
): value is UserRole {
  return value === "admin" || value === "owner"
}
