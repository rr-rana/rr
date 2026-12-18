import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navigation, profile } from "@/data/site";
import { Brand, Availability, Socials } from "./common";
import { DhakaClock } from "./interactive";

const Footer = () => (
  <footer className="bg-wash border-t">
    <div className="wrap">
      <div className="grid gap-9 md:grid-cols-[1fr_1fr_auto] py-14">
        <div>
          <Brand />
          <p className="text-subtle mt-4 max-w-xs text-sm leading-relaxed">
            {profile.title} building web and mobile products from Dhaka,
            Bangladesh.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-4 text-sm">
          {navigation.map(([name, href]) => (
            <Link key={name} className="hover:text-link" href={href}>
              {name}
            </Link>
          ))}
        </nav>
        <div>
          <Availability />
          <div className="mt-4">
            <Socials expanded />
          </div>
        </div>
      </div>
      <div className="border-t py-6 flex flex-wrap justify-between items-center gap-5 text-sm text-subtle">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <DhakaClock />
        <a
          href="#top"
          className="inline-flex items-center gap-2 hover:text-link"
        >
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </div>
  </footer>
);
export { Footer };
