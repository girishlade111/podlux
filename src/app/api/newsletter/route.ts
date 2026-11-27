import { NextResponse } from "next/server";
import { z } from "zod";

const NewsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

const seenEmails = new Set<string>();
const rateWindow = new Map<string, number[]>();

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (rateWindow.get(ip) || []).filter((t) => now - t < 60_000);
    if (recent.length >= 10) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }
    recent.push(now);
    rateWindow.set(ip, recent);

    const body = await request.json();
    const parsed = NewsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    const emailLower = parsed.data.email.toLowerCase();
    const duplicate = seenEmails.has(emailLower);
    seenEmails.add(emailLower);

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
    if (webhookUrl) {
      const forward = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailLower, source: "podlux-newsletter" }),
      });
      if (!forward.ok) {
        return NextResponse.json(
          { error: "Newsletter provider returned an error. Please try again." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "live", message: "You are subscribed!" });
    }

    return NextResponse.json({
      ok: true,
      mode: "demo",
      duplicate,
      message: duplicate
        ? "This email is already recorded in local preview mode."
        : "Subscribed in local preview mode (configure NEWSLETTER_WEBHOOK_URL for live delivery).",
    });
  } catch {
    return NextResponse.json(
      { error: "Your submission couldn't be completed. Please try again." },
      { status: 400 }
    );
  }
}
