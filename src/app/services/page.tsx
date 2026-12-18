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
  "Development services",
  "Custom websites, SaaS platforms, e-commerce stores, mobile apps, integrations and ongoing product support.",
);
const ServicesPage = () => (
  <>
    <PageIntro label="Development services" title="How I can help">
      Bring me an idea, a workflow that’s slowing you down or a product that
      needs a new feature. I’ll help you decide where to start.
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
