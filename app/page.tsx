import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import VideoShowcase from "@/components/VideoShowcase";
import Discover from "@/components/Discover";
import Services from "@/components/Services";
import Process from "@/components/Process";
import NorthGroveShowcase from "@/components/NorthGroveShowcase";
import AmenitiesGallery from "@/components/AmenitiesGallery";
import LivingSpaces from "@/components/LivingSpaces";
import Testimonials from "@/components/Testimonials";
import PromoSection from "@/components/PromoSection";
import PhotoGallery from "@/components/PhotoGallery";
import CTABanner from "@/components/CTABanner";
import LastPageImage from "@/components/LastPageImage";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <VideoShowcase />
      <Discover />
      <Services />
      <Process />
      <NorthGroveShowcase />
      <AmenitiesGallery />
      <LivingSpaces />
      <Testimonials />
      <PromoSection />
      <PhotoGallery />
      <CTABanner />
      <LastPageImage />
      <Footer />
      <BackToTop />
    </>
  );
}
