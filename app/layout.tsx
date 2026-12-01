import { cookies } from "next/headers"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { AuthProvider } from "@/components/auth-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { AUTH_ROLE_COOKIE, isUserRole } from "@/lib/auth-types"
import { cn } from "@/lib/utils";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const role = (await cookies()).get(AUTH_ROLE_COOKIE)?.value
  const initialUser = isUserRole(role) ? demoUsers[role] : null

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <AuthProvider initialUser={initialUser}>
             <SiteHeader />
            {children}
           <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
