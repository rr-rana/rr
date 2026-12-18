import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile, roles } from "@/data/site";
import { expertise } from "@/data/expertise";

const About = ({ full = false }: { full?: boolean }) => {
  const Heading = full ? "h1" : "h2";
  return (
    <section className={"section " + (full ? "border-none" : "")}>
      <div className="wrap grid md:grid-cols-[.82fr_1.18fr] items-center gap-10 lg:gap-24">
        <div className="relative aspect-[.86] rounded-xl overflow-hidden max-md:order-last max-md:max-w-sm w-full">
          <Image
            src={profile.headshot}
            alt="Masud Rana"
            fill
            sizes="(min-width:768px) 36vw,90vw"
            className="object-cover object-[50%_42%] grayscale"
            loading={full ? "eager" : "lazy"}
          />
        </div>
        <div>
          <p className="eyebrow">About me</p>
          <Heading className="heading">
            I’m Masud Rana<span className="text-accent">.</span>
          </Heading>
          <div className="copy mt-6 space-y-4">
            <p>
              I’m a full-stack software engineer in Dhaka, Bangladesh. I started
              in frontend development, paying attention to the small decisions
              that make a screen feel obvious to use.
            </p>
            <p>
              Working on checkout flows and customer accounts drew me into APIs,
              databases and deployment. Today I take products from the first
              sketch through release and look after them in production.
            </p>
            {full && (
              <>
                <p>
                  I work at Aline Global LTD and collaborate with international
                  clients, including US businesses. My projects range from a
                  Shopify delivery checker to a platform where families can
                  organize their final wishes.
                </p>
                <p>
                  I like to start with the part of the business that’s hard to
                  run today. Then we can choose what to build first, review
                  working software together and learn from how customers use it.
                  That’s how I keep improving both the product and my own
                  practice.
                </p>
                <p>
                  I’m open to freelance projects, long-term partnerships and
                  remote engineering roles.
                </p>
              </>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href={profile.resume} download className="btn">
              Download résumé <Download size={17} />
            </a>
            <Link href={full ? "/contact" : "/about"} className="inline-link">
              {full ? "Let’s talk" : "More about me"} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <p className="eyebrow">Career</p>
        <h2 className="heading">
          Experience<span className="text-accent">.</span>
        </h2>
      </div>
      <ol>
        {roles.map(({ company, title, detail, dates, current }) => (
          <li
            key={title}
            className="relative pl-8 border-l pb-11 last:pb-0 last:border-transparent"
          >
            <span
              className={
                "absolute top-2 size-3 -left-[6.5px] rounded-full ring-4 ring-paper " +
                (current ? "bg-accent" : "bg-ink")
              }
            />
            <div className="flex gap-3 flex-wrap justify-between items-center">
              <h3 className="font-semibold text-2xl tracking-[-.04em]">
                {company}
              </h3>
              <span className="text-sm font-medium text-link">
                {dates || (current ? "Current position" : "")}
              </span>
            </div>
            <p className="font-medium mt-1">{title}</p>
            <p className="text-subtle leading-relaxed mt-3">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Expertise = () => (
  <section className="section bg-wash">
    <div className="wrap">
      <p className="eyebrow">Technology</p>
      <h2 className="heading">
        Technical expertise<span className="text-accent">.</span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-7 mt-12">
        {expertise.map(({ title, Icon, tools }) => (
          <div key={title} className="border-t pt-6">
            <h3 className="flex items-center gap-3 font-semibold tracking-tight text-xl">
              <Icon size={25} />
              {title}
            </h3>
            <p className="mt-3 leading-relaxed text-subtle">{tools}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export { About, Experience, Expertise };
