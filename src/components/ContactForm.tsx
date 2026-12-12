"use client";
import { useState } from "react";
import { type Enquiry, type EnquiryErrors, validate } from "@/lib/validate";

const fields = [
  { name: "name", label: "Full Name", type: "text", auto: "name" },
  { name: "email", label: "Email Address", type: "email", auto: "email" },
  { name: "phone", label: "Phone Number", type: "tel", auto: "tel" },
  { name: "subject", label: "Subject", type: "text", auto: "off" },
  { name: "message", label: "Message", type: "textarea", auto: "off" },
] as const;

const empty: Enquiry = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "sent" | "failed"; text?: string }>({ state: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    setStatus({ state: "sending" });
    try {
      const company = (form.elements.namedItem("company") as HTMLInputElement).value;
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, company }) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(body.errors ?? {});
        setStatus({ state: "failed", text: body.message ?? "Your enquiry was not sent. Please try again." });
        return;
      }
      setValues(empty);
      setStatus({ state: "sent", text: "Your enquiry has been sent. We will get back to you." });
    } catch {
      setStatus({ state: "failed", text: "Your enquiry was not sent. Check your connection and try again." });
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => {
        const props = {
          id: f.name, name: f.name, className: "field", autoComplete: f.auto, value: values[f.name],
          "aria-invalid": Boolean(errors[f.name]), "aria-describedby": errors[f.name] ? `${f.name}-error` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues({ ...values, [f.name]: e.target.value }),
        };
        return (
          <div key={f.name} className={f.name === "message" || f.name === "subject" ? "sm:col-span-2" : ""}>
            <label htmlFor={f.name} className="mb-1.5 block text-sm font-semibold">{f.label}</label>
            {f.type === "textarea" ? <textarea rows={6} {...props} /> : <input type={f.type} {...props} />}
            {errors[f.name] && <p id={`${f.name}-error`} className="mt-1 text-sm text-chilli">{errors[f.name]}</p>}
          </div>
        );
      })}
      {/* Honeypot for bots */}
      <div aria-hidden className="absolute -left-[9999px]"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <button className="btn btn-chilli disabled:opacity-60" disabled={status.state === "sending"}>{status.state === "sending" ? "Sending…" : "Submit Enquiry"}</button>
        <div role="status" aria-live="polite">
          {status.text && <p className={`mt-4 border-l-4 bg-[#fffaf2] p-4 ${status.state === "sent" ? "border-herb" : "border-chilli"}`}>{status.text}</p>}
        </div>
      </div>
    </form>
  );
}
