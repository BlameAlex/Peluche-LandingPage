import NavBar from '@/components/sections/NavBar/NavBar'
import HeroSection from '@/components/sections/HeroSection/HeroSection'
import BadgesRow from '@/components/sections/BadgesRow/BadgesRow'
import ServicesGrid from '@/components/sections/ServicesGrid/ServicesGrid'
import BeforeAfter from '@/components/sections/BeforeAfter/BeforeAfter'
import Testimonials from '@/components/sections/Testimonials/Testimonials'
import BookingSection from '@/components/sections/BookingSection/BookingSection'
import FaqSection from '@/components/sections/FaqSection/FaqSection'
import Footer from '@/components/sections/Footer/Footer'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <BadgesRow />
        <ServicesGrid />
        <BeforeAfter />
        <Testimonials />
        <BookingSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
