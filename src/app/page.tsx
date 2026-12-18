import { Hero, Clients } from "@/components/hero";
import { Featured } from "@/components/projects";
import { About, Experience, Expertise } from "@/components/about";
import {
  Services,
  Benefits,
  Process,
  Testimonials,
  FAQ,
} from "@/components/services";
import { Contact } from "@/components/contact";
const Home = () => (
  <>
    <Hero />
    <Clients />
    <Featured />
    <Services />
    <About />
    <Experience />
    <Expertise />
    <Benefits />
    <Process />
    <Testimonials />
    <FAQ />
    <Contact />
  </>
);
export default Home;
