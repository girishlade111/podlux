import { NextResponse } from "next/server";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(32),
  subject: z.enum(["First", "Second", "Third"], {
    message: "Please select a subject.",
  }),
  message: z
    .string()
    .trim()
    .min(5, "Please enter a short message.")
    .max(3000),
});

const rateWindow = new Map<string, number[]>();

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (rateWindow.get(ip) || []).filter((t) => now - t < 60_000);
    if (recent.length >= 8) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute before trying again." },
        { status: 429 }
      );
    }
    recent.push(now);
    rateWindow.set(ip, recent);

    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required fields." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forward = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, source: "podlux-contact" }),
      });
      if (!forward.ok) {
        return NextResponse.json(
          { error: "Contact delivery provider returned an error." },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        mode: "live",
        message: "Thank you for contacting us. We’ll get back to you shortly.",
      });
    }

    return NextResponse.json({
      ok: true,
      mode: "demo",
      message:
        "Message recorded in local preview mode (configure CONTACT_WEBHOOK_URL for live delivery).",
    });
  } catch {
    return NextResponse.json(
      { error: "Oops! Something went wrong while submitting the form." },
      { status: 400 }
    );
  }
}
