import { Resend } from "resend";
import { enquiryText, readEnquiry, validate } from "@/data/enquiry";
import { profile } from "@/data/site";

const attempts = new Map<string, { count: number; expires: number }>();
const limited = (key: string) => {
  const now = Date.now();
  for (const [key, item] of attempts)
    if (item.expires <= now) attempts.delete(key);
  const entry = attempts.get(key) || { count: 0, expires: now + 15 * 60_000 };
  if (attempts.size >= 5000 && !attempts.has(key)) return true;
  attempts.set(key, entry);
  return ++entry.count > 5;
};
const error = (message: string, status = 400) =>
  Response.json({ error: message }, { status });

const POST = async (request: Request) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") || new URL(request.url).host;
  if (origin && origin !== "https://" + host && origin !== "http://" + host)
    return error("Invalid request origin.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return error("Expected JSON.", 415);
  if (Number(request.headers.get("content-length")) > 32000)
    return error("Request too large.", 413);
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body))
    return error("Invalid enquiry.");
  if ("website" in body && body.website)
    return error("Unable to accept this enquiry.", 400);
  const data = readEnquiry({ ...body });
  const message = validate(data);
  if (message) return error(message);
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "local";
  if (limited("ip:" + ip) || limited("address:" + data.email.toLowerCase()))
    return error(
      "Too many requests. Please wait 15 minutes or email me directly.",
      429,
    );
  const {
    RESEND_API_KEY: key,
    CONTACT_FROM: from,
    CONTACT_TO: to,
  } = process.env;
  if (!key || !from)
    return error(
      "Direct sending is unavailable. Open your enquiry in your email app to send it.",
      503,
    );
  try {
    const result = await new Resend(key).emails.send({
      from,
      to: to || profile.email,
      replyTo: data.email,
      subject: "Portfolio enquiry · " + data.type,
      text: enquiryText(data),
    });
    if (result.error || !result.data?.id) throw new Error("Email rejected");
    return Response.json({ ok: true });
  } catch {
    return error(
      "Your enquiry couldn’t be sent. Please retry or email me directly.",
      502,
    );
  }
};
export { POST };
