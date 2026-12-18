import Link from "next/link";
import { ArrowLeft } from "lucide-react";
const NotFound = () => (
  <section className="wrap py-32">
    <p className="eyebrow">404</p>
    <h1 className="heading mb-10">Page not found.</h1>
    <Link className="btn" href="/">
      <ArrowLeft size={17} /> Go home
    </Link>
  </section>
);
export default NotFound;
