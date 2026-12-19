import { Plus, Star } from "lucide-react";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { Reveal } from "./interactive";

const Rating = ({ value }: { value: number }) => (
  <div
    role="img"
    aria-label={`${value.toFixed(1)} out of 5 stars`}
    className="flex items-center gap-2.5"
  >
    <span aria-hidden="true" className="flex gap-1">
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className="relative block size-4">
          <Star size={16} className="text-ink/20" />
          <span
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${Math.min(1, Math.max(0, value - index)) * 100}%` }}
          >
            <Star size={16} className="fill-accent text-accent" />
          </span>
        </span>
      ))}
    </span>
    <span className="text-xs font-medium tabular-nums">
      {value.toFixed(1)}
      <span className="text-subtle"> / 5</span>
    </span>
  </div>
);

const ReviewCard = ({ review }: { review: Testimonial }) => {
  const initials =
    review.name === "Former Client (inactive)"
      ? "C"
      : review.name
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join("");

  return (
    <figure
      aria-labelledby={`review-${review.id}`}
      className={
        "flex h-full flex-col rounded-2xl border p-6 sm:p-7 " +
        (review.featured ? "border-accent/35 bg-wash lg:p-8" : "bg-paper")
      }
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Rating value={review.rating} />
        {review.date && (
          <time dateTime={review.date} className="text-xs text-subtle">
            {new Intl.DateTimeFormat("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            }).format(new Date(review.date))}
          </time>
        )}
      </div>
      <blockquote>
        <p
          className={
            review.featured
              ? "text-xl leading-relaxed tracking-[-.025em] sm:text-2xl"
              : "text-sm leading-relaxed"
          }
        >
          “{review.review[0]}”
        </p>
        {review.review.length > 1 && (
          <details className="group mt-5">
            <summary className="inline-flex list-none items-center gap-2 text-sm font-medium text-link">
              <span className="group-open:hidden">Read full review</span>
              <span className="hidden group-open:inline">Show less</span>
              <span className="sr-only">
                {" "}from {review.name}, {review.date}
              </span>
              <Plus
                size={16}
                aria-hidden="true"
                className="transition-transform group-open:rotate-45"
              />
            </summary>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-subtle">
              {review.review.slice(1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        )}
      </blockquote>
      <figcaption className="mt-auto pt-7">
        <div className="flex items-center gap-3 border-t pt-5">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-paper text-xs font-medium text-link"
          >
            {initials}
          </span>
          <p id={`review-${review.id}`} className="min-w-0 text-sm font-semibold">
            {review.name}
          </p>
        </div>
      </figcaption>
    </figure>
  );
};

const Testimonials = () => {
  if (!testimonials.length) return null;
  const featured = testimonials.filter((review) => review.featured);
  const otherReviews = testimonials.filter((review) => !review.featured);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="section"
    >
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Client reviews</p>
          <h2 id="testimonials-heading" className="heading">
            What clients say<span className="text-accent">.</span>
          </h2>
        </Reveal>
        {featured.length > 0 && (
          <Reveal>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {featured.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </Reveal>
        )}
        {otherReviews.length > 0 && (
          <Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export { Testimonials };
