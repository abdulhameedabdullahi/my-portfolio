"use server";

import { Resend } from "resend";
import { site } from "@/data/site";

export type ContactState = {
  success: boolean;
  error: string | null;
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  if (message.length < 10) {
    return { success: false, error: "Message is too short." };
  }

  /* ── dev mode: log and pretend success ── */
  if (!process.env.RESEND_API_KEY) {
    console.log("[Contact form — no RESEND_API_KEY]", { name, email, message });
    return { success: true, error: null };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: `Portfolio Contact <onboarding@resend.dev>`,
      to: site.email,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <hr />
        <p style="white-space:pre-wrap">${message}</p>
      `,
    });
    return { success: true, error: null };
  } catch (err) {
    console.error("[Contact form error]", err);
    return {
      success: false,
      error: "Failed to send. Please email me directly.",
    };
  }
}
