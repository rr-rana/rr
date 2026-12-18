import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { SiUpwork } from "react-icons/si";
import { profile } from "@/data/site";

const Brand = () => (
  <Link
    href="/"
    className="inline-flex items-center gap-2 sm:gap-3 text-[1.1rem] sm:text-[1.28rem] font-semibold tracking-[-.055em] whitespace-nowrap"
    aria-label="Masud Rana home"
  >
    <span
      aria-hidden
      className="-skew-x-[11deg] font-black text-[1.55rem] sm:text-[1.85rem] leading-none tracking-[-.165em] mr-1.5"
    >
      MR
    </span>
    <span>
      {profile.name}
      <span className="text-accent">.</span>
    </span>
  </Link>
);

const Availability = () =>
  profile.available && (
    <span className="inline-flex items-center gap-3 text-sm font-medium tracking-[-.012em]">
      <span className="ml-1 size-2 rounded-full bg-[#24a263] ring-[4px] ring-[#24a263]/15" />
      Available for new projects
    </span>
  );

const Socials = ({ expanded = false }: { expanded?: boolean }) => {
  const links = [
    { label: "GitHub", url: profile.github, Icon: FaGithub },
    { label: "LinkedIn", url: profile.linkedin, Icon: FaLinkedin },
    { label: "Upwork", url: profile.upwork, Icon: SiUpwork },
    {
      label: "WhatsApp",
      url: expanded ? profile.whatsapp : "",
      Icon: FaWhatsapp,
    },
    { label: "Email", url: "mailto:" + profile.email, Icon: Mail },
  ];
  return (
    <div className="flex gap-4.5 items-center">
      {links.map(
        ({ label, url, Icon }) =>
          url && (
            <a
              key={label}
              aria-label={label}
              title={label}
              href={url}
              className="grid place-items-center min-h-10 hover:text-link transition-transform motion-safe:hover:-translate-y-0.5"
            >
              <Icon size={21} />
            </a>
          ),
      )}
    </div>
  );
};

const PageIntro = ({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) => (
  <header className="wrap pt-16 pb-12 lg:pt-25 lg:pb-18">
    <p className="eyebrow">{label}</p>
    <h1 className="display max-w-5xl">
      {title}
      <span className="text-accent">.</span>
    </h1>
    <div className="copy max-w-2xl mt-6">{children}</div>
  </header>
);
export { Brand, Availability, Socials, PageIntro };
