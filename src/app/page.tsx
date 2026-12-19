import { Hero, Clients } from "@/components/hero";
import { Featured } from "@/components/projects";
import { About, Experience, Expertise } from "@/components/about";
import {
  Services,
  Benefits,
  Process,
  FAQ,
} from "@/components/services";
import { Contact } from "@/components/contact";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";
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
    <Pricing />
    <Testimonials />
    <FAQ />
    <Contact />
  </>
);
export default Home;
