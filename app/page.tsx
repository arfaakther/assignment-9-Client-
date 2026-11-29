import { Banner } from "@/components/banner"
import { Footer } from "@/components/footer"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-[#faf7f3]">
      <SiteHeader />
      <main className="flex-1">
        <Banner />
      </main>
      <Footer />
    </div>
  )
}
