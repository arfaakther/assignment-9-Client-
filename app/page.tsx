
import { Banner } from "@/components/banner";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
import CustomerReviews from "@/components/home/CustomerReviews";
import TrustedOwners from "@/components/home/TrustedOwners";
import { FeaturedEquipment } from "@/components/FeaturedEquipment";
import { Categories } from "@/components/Categories";

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-[#faf7f3]">
     

      <main className="flex-1">
        <Banner />
        <FeaturedEquipment />
      <Categories />
<WhyChooseUs />

        <HowItWorks />

        <CustomerReviews />

        <TrustedOwners />
      </main>

     
    </div>
  )
}
