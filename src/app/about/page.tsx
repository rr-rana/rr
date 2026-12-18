import { About, Experience, Expertise } from "@/components/about";
import { Benefits, Invite } from "@/components/services";
import { pageMetadata } from "@/lib/metadata";
const metadata = pageMetadata(
  "/about",
  "About",
  "Meet Masud Rana, a full-stack software engineer in Dhaka. Explore my background, experience, tools and résumé.",
);
const AboutPage = () => (
  <>
    <About full />
    <Experience />
    <Expertise />
    <Benefits />
    <Invite />
  </>
);
export { metadata };
export default AboutPage;
