"use client";

import { useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";
import { mail } from "./social";
import "./contact.css";

function draft(form: HTMLFormElement) {
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const email = String(data.get("email")).trim();
  const message = String(data.get("message")).trim();
  return {
    subject: `Portfolio enquiry from ${name}`,
    body: `${message}\n\n${name}\n${email}`,
  };
}

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { subject, body } = draft(event.currentTarget);
    const link = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Send the draft in your email app. If it didn’t open, copy your message and email me directly.",
    );
    window.location.href = link;
  }

  async function copyMessage(form: HTMLFormElement) {
    if (!form.reportValidity()) return;
    const { body } = draft(form);
    try {
      await navigator.clipboard.writeText(body);
      setStatus(
        "Message copied. You can paste it into an email to " + mail + ".",
      );
    } catch {
      setStatus(
        "Clipboard unavailable. Select the message and copy it manually.",
      );
    }
  }

  return (
    <form
      className="letterForm lead"
      aria-label="Contact Aryan"
      action={"mailto:" + mail}
      method="post"
      encType="text/plain"
      onSubmit={compose}
      onInput={() => setStatus("")}
    >
      <label>
        Your name
        <input
          name="name"
          placeholder="Full name"
          autoComplete="name"
          required
          maxLength={90}
          pattern={".*\\S.*"}
          title="Enter your name."
        />
      </label>
      <label>
        Email address
        <input
          name="email"
          placeholder="you@example.com"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label className="messageField">
        Message
        <textarea
          name="message"
          rows={3}
          maxLength={1500}
          required
          placeholder="What would you like to work on?"
          onChange={({ currentTarget: field }) =>
            field.setCustomValidity(
              field.value && !field.value.trim() ? "Enter a message." : "",
            )
          }
        />
      </label>
      <div className="letterActions">
        <button type="submit" className="btn">
          Open email draft <Send size={19} />
        </button>
        <button
          type="button"
          className="copyMessage"
          onClick={(e) => copyMessage(e.currentTarget.form!)}
        >
          <Copy size={17} /> Copy message
        </button>
      </div>
      <div className="letterStatus" role="status">
        {status}
      </div>
    </form>
  );
}
