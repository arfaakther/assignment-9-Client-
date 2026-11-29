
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

  const user = React.useMemo<AuthUser | null>(() => {
    if (!session?.user) {
      return isPending ? initialUser : null
    }

    const sessionUser = session.user as typeof session.user & {
      role?: UserRole
    }

    return {
      ...sessionUser,
      role: sessionUser.role || "user",
    } as AuthUser
  }, [session, isPending, initialUser])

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
  }, [])

  const value = React.useMemo(
    () => ({
      user,
      isLoading: isPending,
      login,
      logout,
    }),
    [user, isPending, login, logout]
  )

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
