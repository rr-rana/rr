"use client";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CircleCheck, LoaderCircle } from "lucide-react";
import {
  budgets,
  timelines,
  projectTypes,
  readEnquiry,
  validate,
  enquiryText,
} from "@/data/enquiry";
import { profile } from "@/data/site";
import { packageOptions } from "@/data/pricing";

const control =
  "block w-full bg-paper rounded-lg border border-ink/20 p-3.5 mt-2 font-normal text-base tracking-normal focus:border-ink placeholder:text-subtle/85";
const Select = ({
  label,
  name,
  options,
  initial = "",
}: {
  label: string;
  name: string;
  options: string[];
  initial?: string;
}) => (
  <label>
    {label}
    <select name={name} required className={control} defaultValue={initial}>
      <option value="" disabled>
        Choose an option
      </option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  </label>
);

type Context = { slug: string; title: string; type: string };
const EnquiryForm = ({
  projects,
  direct,
}: {
  projects: Context[];
  direct: boolean;
}) => {
  const params = useSearchParams();
  const project = projects.find((p) => p.slug === params.get("project"));
  const service =
    project?.type || projectTypes.find((s) => s === params.get("service"));
  const selectedPackage = packageOptions.find(
    (option) => option.id === params.get("package"),
  );
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const data = readEnquiry(input);
    const issue = validate(data);
    setError(issue || "");
    setDraft("");
    if (issue) return;
    const mailto =
      "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent("Project enquiry · " + data.type) +
      "&body=" +
      encodeURIComponent(enquiryText(data));
    if (!direct) {
      setDraft(mailto);
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        setStatus("sent");
        return;
      }
      setError(result.error || "Please try again.");
    } catch {
      setError(
        "I couldn’t confirm delivery. Please try again or email me directly.",
      );
    }
    setDraft(mailto);
    setStatus("idle");
  };

  if (status === "sent")
    return (
      <div role="status" className="py-10 space-y-6">
        <CircleCheck size={40} className="text-link" />
        <h2 className="text-3xl font-semibold">Thanks for reaching out.</h2>
        <p>
          Your enquiry has been sent. I’ll follow up at the email address you
          provided.
        </p>
        <button className="inline-link" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  return (
    <form
      onSubmit={submit}
      onChange={() => {
        setDraft("");
        setError("");
      }}
      className="grid gap-6 sm:grid-cols-2 text-sm font-medium"
      key={`${project?.slug || service || ""}:${selectedPackage?.id || ""}`}
    >
      <label>
        Full name
        <input
          required
          className={control}
          name="name"
          autoComplete="name"
          maxLength={100}
          placeholder="Your name"
        />
      </label>
      <label>
        Email address
        <input
          required
          className={control}
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          placeholder="you@company.com"
        />
      </label>
      <label>
        Company <span className="font-normal text-subtle">(optional)</span>
        <input
          className={control}
          name="company"
          autoComplete="organization"
          maxLength={150}
          placeholder="Company name"
        />
      </label>
      <Select
        label="Project type"
        name="type"
        options={projectTypes}
        initial={service}
      />
      <Select label="Estimated budget (USD)" name="budget" options={budgets} />
      <Select label="Preferred timeline" name="timeline" options={timelines} />
      <label className="sm:col-span-2">
        Package <span className="font-normal text-subtle">(optional)</span>
        <select
          name="package"
          className={control}
          defaultValue={selectedPackage?.id || ""}
        >
          <option value="">No package selected</option>
          {packageOptions.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="sm:col-span-2">
        Required features <span className="font-normal text-subtle">(optional)</span>
        <textarea
          className={control}
          name="features"
          maxLength={2000}
          rows={3}
          placeholder="List the features, integrations, or improvements you need."
        />
      </label>
      <label className="sm:col-span-2">
        Project description
        <textarea
          className={control}
          required
          minLength={10}
          maxLength={4000}
          name="description"
          rows={5}
          defaultValue={
            project
              ? "I’m interested in a project similar to " + project.title + ". "
              : ""
          }
          placeholder="What are you building, who is it for and what should it do?"
        />
      </label>
      <label className="hidden" aria-hidden>
        Leave empty
        <input name="website" autoComplete="off" tabIndex={-1} />
      </label>
      {error && (
        <div className="sm:col-span-2" role="alert">
          <p className="text-link mb-2">{error}</p>
          {draft && (
            <a className="inline-link" href={draft}>
              Open prefilled email <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      )}
      {!direct && draft ? (
        <div className="sm:col-span-2" role="status">
          <p className="text-subtle mb-4">
            Your draft is ready. Review and send it in your email app.
          </p>
          <a className="btn" href={draft}>
            Open prefilled email <ArrowUpRight size={18} />
          </a>
        </div>
      ) : (
        <button
          type="submit"
          className="btn sm:col-span-2 justify-self-start disabled:opacity-70"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              Sending…{" "}
              <LoaderCircle className="motion-safe:animate-spin" size={18} />
            </>
          ) : (
            <>
              {direct ? "Send enquiry" : "Prepare email"}{" "}
              <ArrowUpRight size={18} />
            </>
          )}
        </button>
      )}
    </form>
  );
};
export { EnquiryForm };
