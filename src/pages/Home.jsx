import CaseStudies from "../Components/CaseStudies";
import Contact from "../Components/Contact";
import Footer from "../Components/footer";
import Hero from "../Components/Hero";
import Navbar from "../Components/Navbar";
import Process from "../Components/Process";
import Service from "../Components/Service";
import Team from "../Components/Team";
import Testimonials from "../Components/Testimonial";


const Home = () => {
  return (
    <>
    <Navbar />
      <Hero />
      <Service />
      <Process />
      <CaseStudies />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
