"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/common/Button";

const SUBJECT_OPTIONS = [
  { value: "First", label: "Podcast Production" },
  { value: "Second", label: "Audio Editing & Mixing" },
  { value: "Third", label: "Podcast Content Strategy" },
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [selectOpen, setSelectOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const selectRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setSelectOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function onSelectKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Escape") {
      setSelectOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!selectOpen) {
        setSelectOpen(true);
        return;
      }
      const curIdx = SUBJECT_OPTIONS.findIndex((o) => o.value === subject);
      const nextIdx =
        e.key === "ArrowDown"
          ? (curIdx + 1) % SUBJECT_OPTIONS.length
          : (curIdx - 1 + SUBJECT_OPTIONS.length) % SUBJECT_OPTIONS.length;
      setSubject(SUBJECT_OPTIONS[nextIdx].value);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Oops! Something went wrong while submitting the form.");
      } else {
        setStatus("success");
        setFeedback(
          data.message ||
            "Message recorded in local preview mode. Configure a delivery adapter for live notifications."
        );
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setFeedback("Oops! Something went wrong while submitting the form.");
    }
  }

  const selectedLabel =
    SUBJECT_OPTIONS.find((o) => o.value === subject)?.label ?? "Select Service";

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="form-field">
        <label htmlFor="contact-name" className="input-label">
          Name *
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          className="input-field"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="contact-grid">
        <div className="form-field">
          <label htmlFor="contact-email" className="input-label">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="input-field"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone" className="input-label">
            Phone *
          </label>
          <input
            id="contact-phone"
            name="Phone"
            type="tel"
            className="input-field"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-field" ref={selectRef}>
        <label id="contact-subject-label" className="input-label">
          Subject *
        </label>
        <div className="custom-select">
          <button
            type="button"
            className="custom-select__trigger"
            aria-labelledby="contact-subject-label"
            aria-haspopup="listbox"
            aria-expanded={selectOpen}
            data-placeholder={!subject ? "true" : "false"}
            onClick={() => setSelectOpen((o) => !o)}
            onKeyDown={onSelectKeyDown}
          >
            <span>{selectedLabel}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {selectOpen && (
            <ul
              role="listbox"
              aria-labelledby="contact-subject-label"
              className="custom-select__listbox"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={subject === opt.value}
                  className="custom-select__option"
                  onClick={() => {
                    setSubject(opt.value);
                    setSelectOpen(false);
                  }}
                >
                  {opt.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message" className="input-label">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="Message"
          className="message-textarea"
          placeholder="Example Text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <Button
        type="submit"
        variant="purple"
        fullWidth
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Please wait..." : "Submit message"}
      </Button>

      {status === "success" && (
        <div className="form-feedback form-feedback--success" role="status">
          {feedback}
        </div>
      )}
      {status === "error" && (
        <div className="form-feedback form-feedback--error" role="alert">
          {feedback}
        </div>
      )}
    </form>
  );
}
