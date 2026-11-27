"use client";

import { useState, type FormEvent } from "react";
import { ASSETS } from "@/lib/assets";
import { DimensionalHeading } from "@/components/typography/DimensionalHeading";
import { Button } from "@/components/common/Button";

export function NewsletterPanel({ flushTop = true }: { flushTop?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Your submission couldn't be completed. Please try again.");
      } else {
        setStatus("success");
        setMessage(
          data.message ||
            "Subscribed in local preview mode. Configure a mailing provider to deliver emails."
        );
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage("Your submission couldn't be completed. Please try again.");
    }
  }

  return (
    <section
      className={`cta-section ${flushTop ? "cta-section--flush-top" : ""}`}
      aria-label="Newsletter Subscription"
    >
      <div className="container">
        <div className="cta-layout">
          <div className="cta-box-wrap">
            <img
              src={ASSETS.musicNotePurple}
              width={48}
              height={48}
              alt=""
              aria-hidden="true"
              className="left-icon"
            />
            <img
              src={ASSETS.musicNoteOrange}
              width={92}
              height={66}
              alt=""
              aria-hidden="true"
              className="right-icon"
            />

            <div className="cta-info-form-wrap">
              <div className="cta-title-text-wrap">
                <DimensionalHeading
                  as="h2"
                  variant="section"
                  text="Subscribe Today"
                  centered
                  className="dim-heading--cta"
                />
                <p className="cta-text">
                  Join thousands of curious minds who never miss an episode. Get fresh
                  conversations, stories, and insights delivered straight to your inbox.
                </p>
              </div>

              <div className="cta-form-wrap">
                <form onSubmit={handleSubmit} className="cta-box" noValidate>
                  <input
                    className="cta-input-box"
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-label="Email address"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Button
                    type="submit"
                    variant="purple"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Please wait..." : "Subscribe"}
                  </Button>
                </form>

                {status === "success" && (
                  <div className="form-feedback form-feedback--success" role="status">
                    {message}
                  </div>
                )}
                {status === "error" && (
                  <div className="form-feedback form-feedback--error" role="alert">
                    {message}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
