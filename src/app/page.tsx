// app/page.tsx

import Navbar       from '@/components/Navbar/Navbar';
import Hero         from '@/components/Hero/Hero';
import Services     from '@/components/Services/Services';
import Destinations from '@/components/Destinations/Destinations';
import BookingSteps from '@/components/BookingSteps/BookingSteps';
import Testimonials from '@/components/Testimonials/Testimonials';
import Newsletter   from '@/components/Newsletter/Newsletter';
import Footer       from '@/components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <BookingSteps />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}