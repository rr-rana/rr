import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { projects, otherWork, type Project } from "@/data/projects";
import { Reveal } from "./interactive";
import { Screenshot } from "./screenshot";
import { PhoneFrame } from "./phone-frame";

const Cover = ({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) => (
  <div
    className="relative grain overflow-hidden aspect-[1.46] rounded-xl sm:rounded-2xl flex justify-center items-center"
    style={{ backgroundColor: project.color }}
  >
    <div className="absolute inset-0 flex justify-center items-center gap-[4%] transition-transform duration-500 motion-safe:group-hover:scale-[1.035]">
      {project.app ? (
        [1, 0, 2].map((i) => {
          const src = "/work/" + project.app + i + ".webp";
          const alt = project.title + " App Store preview " + (i + 1);
          const layout = "w-[23%] " + (i === 0 ? "scale-110" : "");
          return project.app === "am" ? (
            <PhoneFrame
              key={i}
              src={src}
              alt={alt}
              large={large}
              native
              className={layout}
            />
          ) : (
            <Image
              key={i}
              src={src}
              loading={large ? "eager" : "lazy"}
              width={300}
              height={667}
              alt={alt}
              className={"rounded-md shadow-xl " + layout}
            />
          );
        })
      ) : (
        <>
          <Image
            src={"/work/" + project.screen + ".webp"}
            width={1440}
            height={960}
            sizes={large ? "90vw" : "(min-width: 768px) 43vw, 90vw"}
            alt={project.title + " on desktop"}
            className="w-[78%] -translate-x-[4%] rounded-md shadow-xl"
            loading={large ? "eager" : "lazy"}
          />
          <PhoneFrame
            src={"/work/" + project.screen + "-mobile.webp"}
            alt={project.title + " on mobile"}
            large={large}
            dark={project.screen === "arch"}
            className="absolute w-[20%] right-[6%] bottom-[7%]"
          />
        </>
      )}
    </div>
  </div>
);

const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="rounded-full text-[13px] border border-ink/15 py-1 px-3 text-subtle"
      >
        {item}
      </li>
    ))}
  </ul>
);

const ProjectGrid = ({ items }: { items: Project[] }) => (
  <div className="grid gap-x-8 gap-y-14 lg:gap-y-18 md:grid-cols-2">
    {items.map((p) => (
      <Reveal key={p.slug}>
        <article>
          <Link href={"/projects/" + p.slug} className="block group">
            <Cover project={p} />
            <div className="flex items-center justify-between gap-3 mt-6">
              <div>
                <p className="text-subtle text-sm">{p.category}</p>
                <h3 className="text-2xl lg:text-[1.9rem] font-semibold tracking-[-.045em] mt-1 leading-tight">
                  {p.title}
                </h3>
              </div>
              <span className="p-3 rounded-full border transition-colors group-hover:bg-ink group-hover:text-paper">
                <ArrowUpRight size={21} />
              </span>
            </div>
            <p className="mt-3 text-subtle leading-relaxed mb-5 max-w-lg">
              {p.overview}
            </p>
            <Tags items={p.stack.slice(0, 4)} />
            <span className="inline-link mt-5 group-hover:text-link text-sm">
              View case study <ArrowRight size={16} />
            </span>
          </Link>
        </article>
      </Reveal>
    ))}
  </div>
);

const Featured = () => (
  <section className="wrap py-16 md:py-23" id="projects">
    <div className="flex items-end gap-5 flex-wrap justify-between mb-10 lg:mb-13">
      <div>
        <p className="eyebrow">Selected work</p>
        <h2 className="heading">
          Featured projects<span className="text-accent">.</span>
        </h2>
      </div>
      <Link href="/projects" className="inline-link">
        All projects <ArrowUpRight size={18} />
      </Link>
    </div>
    <ProjectGrid items={[projects[0], projects[5], projects[3], projects[2]]} />
  </section>
);

const OtherProjects = () => (
  <section className="wrap section mt-18">
    <h2 className="heading mb-10">More work</h2>
    {otherWork.map(([name, href]) => (
      <a
        href={href}
        key={name}
        className="flex justify-between items-center py-5 border-t text-xl font-medium tracking-tight hover:text-link"
      >
        {name}
        <ArrowUpRight />
      </a>
    ))}
  </section>
);

const CaseStudy = ({ project: p }: { project: Project }) => {
  const related = projects
    .filter((other) => other !== p)
    .sort(
      (a, b) => Number(b.screen === p.screen) - Number(a.screen === p.screen),
    )
    .slice(0, 2);
  return (
    <article className="wrap pt-10 pb-20 lg:pt-15">
      <Link
        className="inline-flex gap-2 items-center text-sm hover:text-link"
        href="/projects"
      >
        <ArrowLeft size={16} /> All projects
      </Link>
      <header className="pt-12 pb-9">
        <p className="eyebrow">{p.category}</p>
        <h1 className="display">{p.title}</h1>
        <div className="flex justify-between flex-wrap gap-6 items-center mt-6">
          <p className="copy max-w-2xl">{p.overview}</p>
          <a className="btn" href={p.url}>
            {p.app ? "View on App Store" : "Visit website"}{" "}
            <ArrowUpRight size={18} />
          </a>
        </div>
      </header>
      <Cover project={p} large />
      <div className="grid lg:grid-cols-[1fr_1.65fr] gap-12 md:gap-16 py-16 md:py-22">
        <aside>
          <h2 className="eyebrow">My role</h2>
          <p className="copy">{p.role}</p>
          <h2 className="eyebrow mt-10">Technology stack</h2>
          <Tags items={p.stack} />
        </aside>
        <div>
          {[
            ["Business challenge", p.challenge],
            ["Solution", p.solution],
          ].map(([label, detail]) => (
            <section className="mb-10" key={label}>
              <h2 className="text-3xl tracking-tight font-semibold mb-4">
                {label}
              </h2>
              <p className="copy">{detail}</p>
            </section>
          ))}
          <h2 className="text-3xl tracking-tight font-semibold mb-5">
            Key features
          </h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {p.features.map((item) => (
              <li key={item} className="flex gap-2 items-start">
                <Check className="text-link mt-1" size={17} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <section>
        <h2 className="eyebrow">
          {p.app ? "Mobile app and companion website" : "Desktop and mobile"}
        </h2>
        <div className="flex gap-5 items-center max-sm:flex-col">
          <Screenshot
            src={"/work/" + p.screen + (p.app ? "" : "-detail") + ".webp"}
            alt={p.title + (p.app ? " companion website" : " desktop view")}
          />
          <Screenshot
            mobile
            src={
              "/work/" +
              (p.app ? p.app + "1" : p.screen + "-detail-mobile") +
              ".webp"
            }
            alt={p.title + " mobile view"}
          />
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-12 py-16 lg:py-22">
        <div>
          <h2 className="eyebrow">Technical challenge</h2>
          <p className="copy">{p.technical}</p>
        </div>
        <div>
          <h2 className="eyebrow">Outcome</h2>
          <p className="copy">{p.outcome}</p>
        </div>
        <Link
          className="btn justify-self-start"
          href={"/contact?project=" + p.slug}
        >
          Start a similar project <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className="pt-16 border-t">
        <h2 className="heading mb-10">Related projects</h2>
        <ProjectGrid items={related} />
      </section>
    </article>
  );
};
export { Featured, ProjectGrid, OtherProjects, CaseStudy };
