import Hero from "@/components/Hero";
import VideoShowcase from "@/components/VideoShowcase";
import Discover from "@/components/Discover";
import Towers from "@/components/Towers";
import NorthGroveShowcase from "@/components/NorthGroveShowcase";
import TowerFeatures from "@/components/TowerFeatures";
import Services from "@/components/Services";
import AmenitiesGallery from "@/components/AmenitiesGallery";
import Testimonials from "@/components/Testimonials";
import PhotoGallery from "@/components/PhotoGallery";
import Process from "@/components/Process";
import ContactForm from "@/components/ContactForm";
import CTABanner from "@/components/CTABanner";
import LastPageImage from "@/components/LastPageImage";

export default function Home() {
  return (
    <>
      <Hero />
      <VideoShowcase />
      <Discover />
      <Towers />
      <NorthGroveShowcase />
      <TowerFeatures />
      <Services />
      <AmenitiesGallery />
      <Testimonials />
      <PhotoGallery />
      <Process />
      <ContactForm />
      <CTABanner />
      <LastPageImage />
    </>
  );
}
