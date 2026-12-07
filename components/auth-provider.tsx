
"use client"

import * as React from "react"
import { authClient } from "@/lib/auth-client"
import type { AuthUser, UserRole } from "@/lib/auth-types"

type AuthContextValue = {
  user: AuthUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function AuthProvider({
  children,
  initialUser = null,
}: {
  children: React.ReactNode
  initialUser?: AuthUser | null
}) {
  const { data: session, isPending } = authClient.useSession()

  const user: AuthUser | null = session?.user
    ? ({
        ...session.user,
        role:
          (session.user as typeof session.user & {
            role?: UserRole
          }).role || "user",
      } as AuthUser)
    : isPending
      ? initialUser
      : null

  const login = React.useCallback(
    async (email: string, password: string) => {
      const { error } = await authClient.signIn.email({
        email,
        password,
      })

      if (error) {
        throw new Error(error.message || "Login failed. Please try again.")
      }
    },
    []
  )

  const logout = React.useCallback(async () => {
    const { error } = await authClient.signOut()

    if (error) {
      throw new Error(error.message || "Logout failed. Please try again.")
    }

    window.location.href = "/login"
  }, [])

  const value = {
    user,
    isLoading: isPending,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }

  return context
}
