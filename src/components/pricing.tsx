import Link from "next/link";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import {
  additionalServices,
  formatPrice,
  packageContactHref,
  pricingContent,
  pricingPackages,
} from "@/data/pricing";
import { Reveal } from "./interactive";

const Pricing = () => (
  <section id="pricing" aria-labelledby="pricing-heading" className="section">
    <div className="wrap">
      <Reveal>
        <div className="max-w-2xl">
          <p className="eyebrow">Pricing</p>
          <h2 id="pricing-heading" className="heading">
            {pricingContent.title}
          </h2>
          <p className="copy mt-5">{pricingContent.subtitle}</p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-5 lg:gap-y-0 xl:gap-x-6">
          {pricingPackages.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`package-${plan.id}`}
              className={
                "relative flex flex-col rounded-2xl border p-6 xl:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid transition-[border-color,transform] duration-300 motion-safe:hover:-translate-y-1 " +
                (plan.recommended
                  ? "border-accent bg-wash"
                  : "bg-paper hover:border-ink/35")
              }
            >
              {plan.recommended && (
                <span className="absolute -top-3.5 left-6 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-black xl:left-8">
                  {pricingContent.recommendedLabel}
                </span>
              )}
              <h3
                id={`package-${plan.id}`}
                className="text-2xl font-semibold tracking-[-.04em]"
              >
                {plan.name}
              </h3>
              <div className="border-b pt-5 pb-6">
                <p className="mb-2 text-xs text-subtle">
                  {pricingContent.startingAtLabel}
                </p>
                <p className="text-[3.25rem] leading-none font-semibold tracking-[-.065em] tabular-nums xl:text-6xl">
                  {formatPrice(plan.price)}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-subtle">
                  {plan.description}
                </p>
              </div>
              <ul className="space-y-3 py-7 text-sm leading-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      strokeWidth={1.8}
                      className="mt-1 text-link"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t pt-5">
                <p className="mb-5 flex items-center gap-2 text-xs text-subtle">
                  <Clock3 size={15} aria-hidden="true" />
                  {pricingContent.deliveryLabel} {plan.delivery}
                </p>
                <Link
                  href={packageContactHref(plan.id)}
                  aria-label={`${plan.cta} — ${plan.name}`}
                  className={"btn w-full " + (plan.recommended ? "" : "secondary")}
                >
                  {plan.cta}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <article
          aria-labelledby="package-custom"
          className="mt-8 grid gap-8 rounded-2xl border border-accent/35 bg-wash p-6 sm:p-8 lg:grid-cols-[.85fr_1.4fr] lg:gap-10 lg:p-10"
        >
          <div>
            <h3
              id="package-custom"
              className="text-2xl font-semibold tracking-[-.04em] sm:text-3xl"
            >
              {pricingContent.customQuote.title}
            </h3>
            <p className="mt-3 text-xl font-medium tracking-tight text-link">
              {pricingContent.customQuote.price}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-subtle">
              {pricingContent.customQuote.description}
            </p>
          </div>
          <ul className="grid content-center gap-x-6 gap-y-4 border-t pt-7 text-sm leading-6 sm:grid-cols-2 lg:row-span-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {pricingContent.customQuote.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  size={16}
                  strokeWidth={1.8}
                  className="mt-1 text-link"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Link
            href={packageContactHref(pricingContent.customQuote.id)}
            className="btn justify-self-start max-sm:w-full lg:col-start-1"
          >
            {pricingContent.customQuote.cta}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </article>
      </Reveal>

      <Reveal>
        <div className="mt-12 sm:mt-16">
          <h3 className="text-2xl font-semibold tracking-[-.04em]">
            {pricingContent.additionalServicesTitle}
          </h3>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service) => (
              <div
                key={service.name}
                className="flex items-baseline justify-between gap-4 border-t py-4 text-sm"
              >
                <dt className="font-medium">
                  {service.name}
                  {service.detail && (
                    <span className="mt-1 block text-xs font-normal text-subtle">
                      ({service.detail})
                    </span>
                  )}
                </dt>
                <dd className="shrink-0 text-subtle tabular-nums">
                  {!service.monthly && "From "}
                  <span className="font-medium text-ink">
                    {formatPrice(service.price)}
                  </span>
                  {service.monthly && "/month"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-subtle">
        {pricingContent.disclaimer}
      </p>
    </div>
  </section>
);

export { Pricing };
