import { Contact } from "@/components/contact";
import { FAQ } from "@/components/services";
import { pageMetadata } from "@/lib/metadata";
const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Tell me about a project, a partnership or a remote engineering opportunity. Send an enquiry or reach me by email and WhatsApp.",
);
const ContactPage = () => (
  <>
    <Contact page />
    <FAQ />
  </>
);
export { metadata };
export default ContactPage;
