import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/common/Hero";
import TrustSection from "../components/common/TrustSection";
import FeaturedPosts from "../components/common/FeaturedPosts";
import WhyChoose from "../components/common/WhyChoose";
import FeaturedVenues from "../components/common/FeaturedVenues";
import FeaturedVendors from "../components/common/FeaturedVendors";
import Testimonials from "../components/common/Testimonials";
import CTA from "../components/common/CTA";

export default function Landing() {
  return (
    <>
      <Navbar />

      <Hero />

      <TrustSection />

      <FeaturedPosts />

      <WhyChoose />

      <FeaturedVenues />

      <FeaturedVendors />

      <Testimonials />

      <CTA />

      <Footer />
    </>
  );
}