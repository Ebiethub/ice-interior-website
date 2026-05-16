"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { projectTypes } from "@/data/contact";
import { Button } from "@/components/ui/Button";

type FormStatus = {
  message: string;
  type: "error" | "success" | null;
};

const initialStatus: FormStatus = {
  message: "",
  type: null
};

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>(initialStatus);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(initialStatus);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      name: String(formData.get("name") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      projectType: String(formData.get("projectType") || "").trim()
    };

    if (
      !payload.name ||
      !payload.email ||
      !payload.phone ||
      !payload.projectType ||
      !payload.message
    ) {
      setStatus({
        message: "Please complete all required fields before sending.",
        type: "error"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify(payload),
        headers: {
          "Content-Type": "application/json"
        },
        method: "POST"
      });
      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "We could not send your message right now.");
      }

      form.reset();
      setStatus({
        message: data.message || "Thank you. Your inquiry has been sent successfully.",
        type: "success"
      });
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "We could not send your message right now. Please try again.",
        type: "error"
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fade-in-up relative border border-[var(--line)] bg-surface p-6 shadow-sm md:p-10">
      <div className="absolute left-0 top-0 h-10 w-10 border-l border-t border-bronze" />
      <div className="absolute bottom-0 right-0 h-10 w-10 border-b border-r border-bronze" />

      <h2 className="font-heading text-4xl text-charcoal">Send a Message</h2>
      <p className="mt-3 leading-7 text-taupe">
        Share a few details about your project and Ice Interior will respond
        through your preferred contact details.
      </p>

      <form className="mt-9 grid gap-7" aria-label="Project inquiry form" onSubmit={handleSubmit}>
        <div className="grid gap-7 md:grid-cols-2">
          <Field
            autoComplete="name"
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            required
          />
          <Field
            autoComplete="email"
            label="Email"
            name="email"
            placeholder="Your email address"
            required
            type="email"
          />
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          <Field
            autoComplete="tel"
            label="Phone Number"
            name="phone"
            placeholder="+234..."
            required
            type="tel"
          />
          <label className="group grid gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-taupe transition group-focus-within:text-bronze">
              Project Type
            </span>
            <select
              id="projectType"
              name="projectType"
              autoComplete="off"
              className="border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-charcoal outline-none transition focus:border-bronze"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select a service
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="group grid gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-taupe transition group-focus-within:text-bronze">
            Message
          </span>
          <textarea
            id="message"
            name="message"
            autoComplete="off"
            rows={5}
            placeholder="Tell us about your project, location, timeline, and preferred style..."
            className="resize-none border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-charcoal outline-none transition placeholder:text-taupe/60 focus:border-bronze"
            required
          />
        </label>
        {status.message ? (
          <p
            className={`border px-4 py-3 text-sm ${
              status.type === "success"
                ? "border-turquoise/40 bg-cyan-soft text-charcoal"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
            aria-live="polite"
            role="status"
          >
            {status.message}
          </p>
        ) : null}
        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            className="w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            disabled={isSubmitting}
            icon={<Send size={17} />}
          >
            {isSubmitting ? "Sending..." : "Send Inquiry"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  placeholder,
  required = false,
  type = "text",
  autoComplete
}: {
  autoComplete?: string;
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="group grid gap-2">
      <span className="text-xs font-bold uppercase tracking-[0.22em] text-taupe transition group-focus-within:text-bronze">
        {label}
      </span>
      <input
        id={name}
        name={name}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        type={type}
        className="border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-charcoal outline-none transition placeholder:text-taupe/60 focus:border-bronze"
      />
    </label>
  );
}
