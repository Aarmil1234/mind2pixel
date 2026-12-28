"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { services } from "@/content/services";
import { site, whatsappLink } from "@/content/site";
import { track } from "@/lib/analytics";
import styles from "./contact.module.css";

const options = [...services.map((s) => ({ value: s.id as string, label: s.name })), { value: "multiple", label: "Multiple Services" }, { value: "other", label: "Other Enquiry" }];

export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [service, setService] = useState("");
  const [fallback, setFallback] = useState("");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (options.some((o) => o.value === wanted)) setService(wanted!);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    if (field("website")) return; // honeypot: only bots fill this in

    const serviceLabel = options.find((o) => o.value === field("service"))?.label ?? "";
    // The existing EmailJS template prints `message`, so it carries every extra field.
    const message = [
      `Business: ${field("business")}`,
      `Service: ${serviceLabel}`,
      `Budget: ${field("budget") || "Not provided"}`,
      "",
      field("details"),
    ].join("\n");

    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        { from_name: field("name"), from_email: field("email"), from_phone: field("phone"), reply_to: field("email"), to_email: site.email, message },
        { publicKey: site.emailjs.publicKey },
      );
      track("enquiry_submitted");
      router.push("/thank-you/");
    } catch {
      setFallback(whatsappLink(`Hi Mind2Pixel, I would like to discuss a project.\n\nName: ${field("name")}\n${message}`));
      setStatus("failed");
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>Full Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Business Name<input name="business" autoComplete="organization" required maxLength={120} /></label>
      <label>Email Address<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
      <label>Phone / WhatsApp Number<input name="phone" type="tel" autoComplete="tel" required maxLength={20} pattern="[0-9+\-\s\(\)]{8,20}" title="Enter a valid phone number, 8 digits or more" /></label>
      <label>Interested Service
        <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
          <option value="" disabled>Choose a service</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </label>
      <label>Project Budget (optional)<input name="budget" maxLength={60} /></label>
      <label className={styles.wide}>Project Details<textarea name="details" rows={5} required maxLength={3000} /></label>
      <label className={styles.trap} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className={styles.wide}>
        <button type="submit" className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send My Enquiry"}</button>
        <div role="alert">
          {status === "failed" && (
            <p className={styles.error}>
              Your enquiry was not sent. Please try again, or <a href={fallback}>send it on WhatsApp</a> with your details already filled in.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
