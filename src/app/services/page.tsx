import {
  Services,
  Process,
  Benefits,
  FAQ,
  Invite,
} from "@/components/services";
import { PageIntro } from "@/components/common";
import { pageMetadata } from "@/lib/metadata";
const metadata = pageMetadata(
  "/services",
  "SaaS, CRM & Custom Software Development",
  "SaaS development, custom CRM systems, business software and AI integration for founders and teams managing sales, support and operations.",
);
const ServicesPage = () => (
  <>
    <PageIntro
      label="Development services"
      title="SaaS platforms, CRMs & custom software"
    >
      I help founders launch subscription products and teams manage sales and
      operations. Tell me what your customers need or where your team loses
      time, and we’ll map out the first release.
    </PageIntro>
    <Services full />
    <Benefits />
    <Process />
    <FAQ />
    <Invite />
  </>
);
export { metadata };
export default ServicesPage;
