"use client";

import { useState, type FormEvent } from "react";
import { ASSETS } from "@/lib/assets";
import { Button } from "@/components/common/Button";

export function PasswordProtectionCard() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password.trim()) {
      setError(true);
      return;
    }
    // Demonstration-only feedback; never persist or log entered credentials
    setError(true);
    setPassword("");
  }

  return (
    <div className="utility-page-wrap">
      <div className="utility-page-card">
        <img
          src={ASSETS.lock401}
          width={72}
          height={72}
          alt=""
          aria-hidden="true"
        />

        <h1
          style={{
            color: "var(--color-white)",
            fontSize: "var(--type-h4)",
            lineHeight: "var(--lh-130)",
            fontWeight: 600,
          }}
        >
          Password Protected
        </h1>

        <p
          style={{
            color: "var(--color-text-inverse-muted)",
            fontSize: "var(--type-body)",
            lineHeight: "var(--lh-130)",
            fontWeight: 600,
          }}
        >
          This page is private. Enter the password shared by the host to keep listening.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-5)",
          }}
          noValidate
        >
          <input
            type="password"
            className="password-input"
            placeholder="Enter your password"
            aria-label="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(false);
            }}
          />

          <Button type="submit" variant="purple" fullWidth>
            Unlock Page
          </Button>
        </form>

        <p
          style={{
            color: "var(--color-text-muted)",
            fontSize: "var(--type-body-sm)",
            lineHeight: "var(--lh-140)",
          }}
        >
          Don&rsquo;t have access? Contact the host
        </p>

        {error && (
          <div
            className="form-feedback form-feedback--error"
            role="alert"
            style={{ width: "100%" }}
          >
            Incorrect password. Please try again.
          </div>
        )}
      </div>
    </div>
  );
}
