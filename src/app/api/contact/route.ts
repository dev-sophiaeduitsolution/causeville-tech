import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { isEmailConfigured, sendContactEnquiry } from "@/lib/email";
import { clientIpFrom, rateLimit } from "@/lib/rate-limit";
import { MIN_FILL_TIME_MS, contactFormSchema } from "@/lib/validations";
import type { ContactApiResponse } from "@/types";

/** Reject oversized bodies before parsing. */
const MAX_BODY_BYTES = 16 * 1024;

const GENERIC_SUCCESS =
  "Thank you — your message is on its way. We'll be in touch shortly.";

function json(body: ContactApiResponse, init?: ResponseInit) {
  return NextResponse.json(body, init);
}

export async function POST(request: NextRequest) {
  // --- 1. Size guard -------------------------------------------------------
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json(
      { ok: false, message: "That message is too large to send." },
      { status: 413 },
    );
  }

  // --- 2. Rate limit -------------------------------------------------------
  const ip = clientIpFrom(request.headers);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        message:
          "You've sent several messages already. Please try again a little later.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  // --- 3. Parse ------------------------------------------------------------
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json(
      { ok: false, message: "We couldn't read that submission." },
      { status: 400 },
    );
  }

  // --- 4. Validate (same schema the browser used) --------------------------
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    const { fieldErrors } = z_flatten(parsed.error);
    return json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { company, elapsedMs, ...fields } = parsed.data;

  // --- 5. Spam heuristics --------------------------------------------------
  // Honeypot: hidden from real users, so any content means a bot.
  // Timing: a genuine person cannot complete six fields in under 3 seconds.
  // Both respond with the success shape so bots learn nothing from the reply.
  const looksAutomated =
    (company && company.length > 0) ||
    (typeof elapsedMs === "number" && elapsedMs < MIN_FILL_TIME_MS);

  if (looksAutomated) {
    return json({ ok: true, message: GENERIC_SUCCESS });
  }

  // --- 6. Deliver ----------------------------------------------------------
  if (!isEmailConfigured()) {
    // Never pretend a message was delivered when it was not.
    console.error(
      "[contact] Email is not configured — enquiry was NOT delivered.",
    );
    return json(
      {
        ok: false,
        message:
          "Our contact form isn't connected to email yet. Please try again shortly.",
      },
      { status: 503 },
    );
  }

  const result = await sendContactEnquiry(fields, {
    submittedAt: new Date(),
    ip,
  });

  if (!result.ok) {
    console.error("[contact] Delivery failed:", result.error);
    return json(
      {
        ok: false,
        message:
          "Something went wrong sending your message. Please try again in a moment.",
      },
      { status: 502 },
    );
  }

  return json({ ok: true, message: GENERIC_SUCCESS });
}

/** Narrow helper so the import list stays explicit about what Zod is used for. */
function z_flatten(error: { issues: Array<{ path: PropertyKey[]; message: string }> }) {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return { fieldErrors };
}

/** Everything else on this route is not allowed. */
export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
