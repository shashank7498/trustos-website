"use client";

import { FormEvent, useState } from "react";
import { CALENDLY_URL, CONTACT_ENDPOINT } from "@/lib/constants";

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "ok" | "error" | "";
    message: string;
  }>({ type: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [btnLabel, setBtnLabel] = useState("Send");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setBtnLabel("Sending…");
    setStatus({ type: "", message: "" });

    const data = new FormData(form);
    data.append("_template", "table");
    data.append("_captcha", "false");

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const payload = await res.json().catch(() => ({}));
      const ok =
        res.ok && (payload.success === true || payload.success === "true");

      if (!ok) {
        const needsActivation =
          typeof payload.message === "string" &&
          /activat/i.test(payload.message);
        setStatus({
          type: "error",
          message: needsActivation
            ? "Almost ready — check your inbox for FormSubmit’s Activate Form email, click the link once, then try again."
            : payload.message || "Couldn’t send. Please try again.",
        });
        setBtnLabel("Try again");
        setBusy(false);
        return;
      }

      setBtnLabel("Sent");
      setStatus({
        type: "ok",
        message: "Thanks — we’ll get back to you soon.",
      });
      form.reset();
      setTimeout(() => {
        setBtnLabel("Send");
        setBusy(false);
      }, 1800);
    } catch {
      setStatus({
        type: "error",
        message: "Couldn’t send. Please try again.",
      });
      setBtnLabel("Try again");
      setBusy(false);
    }
  }

  return (
    <div className="split contact">
      <div className="form-card" style={{ boxShadow: "none" }}>
        <form className="form" style={{ marginTop: 0 }} onSubmit={onSubmit}>
          <input type="hidden" name="_subject" value="TrustOS website inquiry" />
          <input
            type="text"
            name="_honey"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />
          <div className="field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Name"
              autoComplete="name"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="What would you like to know?"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary block" disabled={busy}>
            {btnLabel}
          </button>
          {status.message ? (
            <p
              className={`form-status ${status.type === "ok" ? "is-ok" : ""} ${status.type === "error" ? "is-error" : ""}`}
              aria-live="polite"
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
      <div className="side-stack">
        <div className="side-card soft">
          <div className="label">Faster</div>
          <div className="copy">
            If you&apos;d rather just see this against your own setup,{" "}
            <a
              className="linkish"
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              book a demo here
            </a>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
