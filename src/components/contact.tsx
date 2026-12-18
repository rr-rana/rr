import { Suspense } from "react";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { profile, services } from "@/data/site";
import { projects } from "@/data/projects";
import { Availability, Socials } from "./common";
import { EnquiryForm } from "./enquiry-form";

const Contact = ({ page = false }: { page?: boolean }) => {
  const Heading = page ? "h1" : "h2";
  const options = projects.map(({ title, slug, screen, app }) => ({
    slug,
    title,
    type: services[
      app ? 4 : screen === "finalwish" ? 2 : screen === "arch" ? 0 : 3
    ][0],
  }));
  return (
    <section
      id="contact"
      className={"section bg-wash " + (page ? "border-none" : "")}
    >
      <div className="wrap grid gap-12 lg:gap-16 lg:grid-cols-[.86fr_1.14fr]">
        <div>
          <Availability />
          <Heading className="heading mt-6 mb-8">
            Have a project in mind? Let’s build it{" "}
            <em className="font-serif text-[1.15em] font-normal text-link tracking-[-.025em]">
              together.
            </em>
          </Heading>
          <a
            className="inline-link text-xl tracking-tight"
            href={"mailto:" + profile.email}
          >
            {profile.email}
            <ArrowUpRight size={20} />
          </a>
          <div className="flex flex-wrap gap-6 mt-8 mb-5">
            <a
              href={profile.whatsapp}
              className="flex gap-2 items-center hover:text-link"
            >
              <FaWhatsapp size={20} /> WhatsApp
            </a>
            <a
              href={
                profile.meeting ||
                "mailto:" +
                  profile.email +
                  "?subject=Meeting%20request&body=Here%20are%20some%20times%20that%20work%20for%20me%20and%20my%20time%20zone%3A%20"
              }
              className="flex items-center gap-2 hover:text-link"
            >
              <CalendarDays size={18} />
              {profile.meeting ? "Book a meeting" : "Request a call"}
            </a>
          </div>
          <Socials />
        </div>
        <Suspense fallback={<p>Loading enquiry form…</p>}>
          <EnquiryForm
            projects={options}
            direct={Boolean(
              process.env.RESEND_API_KEY && process.env.CONTACT_FROM,
            )}
          />
        </Suspense>
      </div>
    </section>
  );
};
export { Contact };
