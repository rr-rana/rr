import Link from "next/link";
import Image from "next/image";
import {
  AppWindow,
  ContactRound,
  PanelsTopLeft,
  LayoutDashboard,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  Smartphone,
  ShoppingBag,
  Workflow,
  Wrench,
  Plus,
  Star,
} from "lucide-react";
import {
  services,
  type ServiceKey,
  processSteps,
  benefits,
  faqs,
  testimonials,
} from "@/data/site";

const icons = {
  saas: Blocks,
  crm: ContactRound,
  software: LayoutDashboard,
  ai: BrainCircuit,
  webApp: AppWindow,
  integrations: Workflow,
  ecommerce: ShoppingBag,
  mobile: Smartphone,
  website: PanelsTopLeft,
  support: Wrench,
};

const serviceKeys = Object.keys(services) as ServiceKey[];

const Services = ({ full = false }: { full?: boolean }) => (
  <section className={"section " + (full ? "pt-0 border-none" : "bg-wash")}>
    <div className="wrap grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <p className="eyebrow">Services</p>
        <h2 className="heading">
          What I build<span className="text-accent">.</span>
        </h2>
        {!full && (
          <Link href="/services" className="inline-link mt-6">
            Explore services <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
      <div>
        {serviceKeys.map((key, i) => {
          const { title, description, action } = services[key];
          const Icon = icons[key];
          const content = (
            <div className="ml-10 mt-3 max-w-xl">
              <p className="text-subtle leading-relaxed">{description}</p>
              <Link
                href={"/contact?service=" + encodeURIComponent(title)}
                className="inline-link mt-4 text-sm"
              >
                {action}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          );
          const heading = (
            <h3 className="flex items-center gap-4 font-semibold text-xl lg:text-2xl tracking-[-.038em]">
              <Icon size={23} strokeWidth={1.7} />
              {title}
            </h3>
          );
          return full ? (
            <article key={title} className="py-7 border-t">
              {heading}
              {content}
            </article>
          ) : (
            <details
              key={title}
              name="services"
              open={i === 0}
              className="group py-6 border-t last:border-b"
            >
              <summary className="list-none flex justify-between gap-3 items-center hover:text-link">
                {heading}
                <Plus
                  size={21}
                  className="transition-transform group-open:rotate-45"
                />
              </summary>
              {content}
            </details>
          );
        })}
      </div>
    </div>
  </section>
);

const Benefits = () => (
  <section className="bg-[#191918] text-[#faf9f6] py-16 lg:py-24">
    <div className="wrap">
      <p className="eyebrow text-white/70">Working together</p>
      <h2 className="heading">
        Why work with me<span className="text-accent">?</span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {benefits.map(([title, detail]) => (
          <div className="border-t border-white/25 pt-6" key={title}>
            <h3 className="text-xl font-medium tracking-tight">{title}</h3>
            <p className="text-white/70 leading-relaxed mt-3">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Process = () => (
  <section className="section">
    <div className="wrap">
      <p className="eyebrow">Process</p>
      <h2 className="heading">
        From idea to launch<span className="text-accent">.</span>
      </h2>
      <ol className="grid gap-x-10 gap-y-12 mt-14 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map(([name, detail], i) => (
          <li key={name}>
            <div className="flex items-center gap-5">
              <span className="font-serif italic text-accent text-5xl">
                0{i + 1}
              </span>
              <span className="grow border-t" />
            </div>
            <h3 className="mt-5 mb-2 font-semibold text-2xl tracking-[-.04em]">
              {name}
            </h3>
            <p className="text-subtle leading-relaxed">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const FAQ = () => (
  <section className="section">
    <div className="wrap grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 className="heading">
          Common questions<span className="text-accent">.</span>
        </h2>
      </div>
      <div>
        {faqs.map(([q, a]) => (
          <details
            name="faq"
            key={q}
            className="border-t last:border-b py-5 group"
          >
            <summary className="list-none flex gap-5 justify-between items-center text-lg font-medium tracking-tight hover:text-link">
              {q}
              <Plus
                size={19}
                className="transition-transform group-open:rotate-45"
              />
            </summary>
            <p className="copy mt-4 pr-7">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () =>
  testimonials.length ? (
    <section className="section wrap">
      <p className="eyebrow">Client reviews</p>
      {testimonials.map((t) => (
        <figure key={t.verification} className="py-10">
          <blockquote className="text-3xl tracking-tight max-w-4xl mb-6">
            “{t.review}”
          </blockquote>
          <figcaption className="flex flex-wrap gap-4 items-center">
            <Image
              src={t.photo}
              alt=""
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <strong>{t.name}</strong>
              <p>
                {t.company} · {t.country}
              </p>
            </div>
            <a href={t.verification} className="inline-link">
              <Star size={17} />
              {t.rating}/5 on Upwork <ArrowUpRight size={17} />
            </a>
          </figcaption>
        </figure>
      ))}
    </section>
  ) : null;

const Invite = () => (
  <section className="section bg-wash">
    <div className="wrap flex justify-between gap-8 flex-wrap items-center">
      <h2 className="heading max-w-3xl">
        Have a project in mind<span className="text-accent">?</span>
      </h2>
      <Link href="/contact" className="btn">
        Start a project <ArrowUpRight size={18} />
      </Link>
    </div>
  </section>
);
export { Services, Benefits, Process, FAQ, Testimonials, Invite };
