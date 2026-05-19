import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  email?: unknown;
  message?: unknown;
  name?: unknown;
  phone?: unknown;
  projectType?: unknown;
};

const requiredFieldMessage = "Please complete all required fields before sending.";

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Invalid request. Please try again." },
      { status: 400 }
    );
  }

  const name = getString(payload.name);
  const email = getString(payload.email);
  const phone = getString(payload.phone);
  const projectType = getString(payload.projectType);
  const message = getString(payload.message);

  if (!name || !email || !phone || !projectType || !message) {
    return NextResponse.json({ message: requiredFieldMessage }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "iceinteriorz@gmail.com";

  if (!apiKey) {
    return NextResponse.json(
      { message: "Email service is not configured yet." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeProjectType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    await resend.emails.send({
      from: "Ice Interior Website <onboarding@resend.dev>",
      to: receiverEmail,
      replyTo: email,
      subject: `New Ice Interior inquiry from ${name}`,
      text: [
        "New contact form inquiry",
        "",
        `Client name: ${name}`,
        `Client email: ${email}`,
        `Phone number: ${phone}`,
        `Project type: ${projectType}`,
        "",
        "Message:",
        message,
        "",
        "Source: Ice Interior Website"
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;color:#1f1d1a;line-height:1.6">
          <h2>New Ice Interior Website Inquiry</h2>
          <p><strong>Client name:</strong> ${safeName}</p>
          <p><strong>Client email:</strong> ${safeEmail}</p>
          <p><strong>Phone number:</strong> ${safePhone}</p>
          <p><strong>Project type:</strong> ${safeProjectType}</p>
          <p><strong>Message:</strong><br />${safeMessage}</p>
          <p><strong>Source:</strong> Ice Interior Website</p>
        </div>
      `
    });

    return NextResponse.json({
      message: "Thank you. Your inquiry has been sent successfully."
    });
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.error("Resend contact email failed:", error);
    }

    return NextResponse.json(
      { message: "We could not send your message right now. Please try again." },
      { status: 500 }
    );
  }
}
