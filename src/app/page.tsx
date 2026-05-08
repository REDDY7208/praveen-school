import Navbar       from "@/components/Navbar";
import Hero         from "@/components/Hero";
import About        from "@/components/About";
import Programs     from "@/components/Programs";
import Gallery      from "@/components/Gallery";
import Library      from "@/components/Library";
import Testimonials from "@/components/Testimonials";
import Enquiry      from "@/components/Enquiry";
import Footer       from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <Library />
        <Testimonials />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
