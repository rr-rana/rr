import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { profile } from "@/data/site";
import { Availability, Socials } from "./common";

const Portrait = () => (
  <div className="@container relative isolate aspect-[.91] w-[92%] max-w-[490px] mx-auto self-end md:mx-0 md:w-full md:max-w-none md:max-xl:w-[108%] md:max-xl:-ml-[6%]">
    <div
      aria-hidden
      className="portrait-grid absolute -inset-x-[21%] -inset-y-[9%] opacity-[.095] -z-20"
    />
    <div
      aria-hidden
      className="grain absolute top-[13%] left-[2%] size-auto w-[96%] aspect-square bg-accent rounded-full -z-10 overflow-hidden"
    />
    <Plus
      aria-hidden
      strokeWidth={1.3}
      className="absolute top-[12%] left-[9%] size-[4%] opacity-50"
    />
    <Plus
      aria-hidden
      strokeWidth={1.3}
      className="absolute top-[78%] right-[-3%] size-[4%] opacity-50"
    />
    <Image
      src={profile.portrait}
      width={1110}
      height={1350}
      alt="Masud Rana"
      sizes="(max-width: 767px) 88vw, 42vw"
      preload
      className="absolute bottom-0 left-1/2 w-[94%] -translate-x-1/2"
    />
    <div
      aria-hidden
      className="font-hand absolute -top-[1%] -right-[2%] -rotate-[8deg] text-[5.65cqw] leading-none"
    >
      Hi, I’m Rana!
      <span className="block absolute w-[48%] h-[110%] top-[112%] right-1/2 border-b-2 border-r-2 rounded-br-[100%] rotate-[-8deg] border-ink">
        <span className="absolute -bottom-[5px] left-0 size-2.5 rotate-45 border-b-2 border-l-2 border-ink" />
      </span>
    </div>
  </div>
);

const Hero = () => (
  <section className="overflow-hidden">
    <div className="wrap grid items-center md:grid-cols-[55%_43%] gap-[2%] max-md:gap-16">
      <div className="relative z-10 py-12 md:py-[4.5vw] xl:py-[64px] max-md:pb-0">
        <Availability />
        <h1 className="mt-6 mb-6 text-[clamp(2rem,10.35vw,4.5rem)] md:text-[clamp(2rem,5.48vw,5rem)] tracking-[-.059em] leading-[1.035] font-semibold">
          I build digital
          <br /> products that help
          <br /> businesses{" "}
          <em className="font-serif ml-[.04em] text-[1.16em] leading-[.8] tracking-[-.035em] text-accent font-normal">
            grow.
          </em>
        </h1>
        <p className="text-subtle max-w-[32em] text-[clamp(1rem,1.29vw,1.19rem)] text-pretty leading-[1.65] tracking-[-.014em]">
          I’m <strong className="font-semibold text-ink">Masud Rana</strong>, a
          full-stack software engineer based in Bangladesh. I turn business
          ideas into fast, scalable web applications, mobile apps, and
          e-commerce experiences.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
          <Link
            href="/contact"
            className="btn max-sm:px-3.5 max-[345px]:px-2 max-[345px]:text-xs max-sm:text-sm max-sm:gap-2"
          >
            Start a Project <ArrowUpRight size={18} />
          </Link>
          <a
            href="#projects"
            className="btn secondary max-sm:px-3.5 max-[345px]:px-2 max-[345px]:text-xs max-sm:text-sm max-sm:gap-2"
          >
            View My Work <ArrowDown size={17} />
          </a>
        </div>
        <div className="mt-7 sm:mt-9 flex flex-wrap gap-5 sm:gap-6 items-center">
          <Socials />
          <span className="h-5 border-l border-ink/20" />
          <span className="flex items-center gap-2 text-sm text-subtle tracking-tight">
            <MapPin size={16} />
            {profile.location}
          </span>
        </div>
      </div>
      <Portrait />
    </div>
  </section>
);

const Clients = () => (
  <section
    aria-label="Selected clients and brands"
    className="border-y bg-wash/60"
  >
    <div className="wrap flex flex-wrap justify-center items-center gap-x-7 gap-y-6 py-9 lg:py-9 lg:justify-between">
      <h2 className="text-subtle text-[11px] uppercase font-medium tracking-[.15em] leading-[1.7] max-lg:w-full max-lg:text-center">
        Selected clients <br className="hidden lg:block" />
        &amp; brands
      </h2>
      <Image
        src="/brands/everlili.webp"
        width={116}
        height={49}
        alt="EverLili"
        className="brand w-24 xl:w-29 h-auto"
      />
      <div className="inline-flex items-center gap-1.5 brand">
        <Image
          src="/brands/alinemart.webp"
          width={31}
          height={36}
          alt=""
          className="h-9 w-auto"
        />
        <span className="font-[Georgia] text-xl xl:text-[1.55rem] tracking-[-.05em] whitespace-nowrap">
          AlineMart
        </span>
      </div>
      <div className="brand inline-flex gap-2 items-center">
        <Image
          src="/brands/arch.webp"
          width={80}
          height={31}
          alt="Aline"
          className="w-16 xl:w-20 h-auto"
        />
        <span className="leading-[.98] uppercase tracking-[.1em] font-bold text-[11px]">
          Arch
          <br />
          Lab
        </span>
      </div>
      <Image
        src="/brands/somoypay.webp"
        width={105}
        height={63}
        alt="SomoyPay"
        className="w-21 xl:w-25 h-auto grayscale contrast-150 mix-blend-multiply opacity-85 [[data-theme=dark]_&]:invert [[data-theme=dark]_&]:mix-blend-screen"
      />
      <Image
        src="/brands/propadya.webp"
        alt="Propadya LLC"
        width={150}
        height={39}
        className="brand w-31 xl:w-38 h-auto"
      />
    </div>
  </section>
);
export { Hero, Clients };
