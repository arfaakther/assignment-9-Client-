"use client"

import * as React from "react"

import {
  AUTH_ROLE_COOKIE,
  demoUsers,
  type AuthUser,
  type UserRole,
} from "@/lib/auth-types"

type AuthContextValue = {
  user: AuthUser | null
  login: (role: UserRole) => void
  logout: () => void
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function AuthProvider({
  children,
  initialUser = null,
}: {
  children: React.ReactNode
  initialUser?: AuthUser | null
}) {
  const [user, setUser] = React.useState<AuthUser | null>(initialUser)

  const login = React.useCallback((role: UserRole) => {
    // Demo auth only — replace this with your real sign-in flow.
    setUser(demoUsers[role])

    const secure = window.location.protocol === "https:" ? "; secure" : ""
    document.cookie = `${AUTH_ROLE_COOKIE}=${role}; path=/; max-age=${
      60 * 60 * 24 * 7
    }; samesite=lax${secure}`
  }, [])

  const logout = React.useCallback(() => {
    setUser(null)
    document.cookie = `${AUTH_ROLE_COOKIE}=; path=/; max-age=0; samesite=lax`
  }, [])

  const value = React.useMemo(
    () => ({ user, login, logout }),
    [user, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
