export interface ViewingRequest {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  message?: string;
}

function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

async function sendViaResend(payload: { to: string; replyTo?: string; subject: string; text: string }) {
  const apiKey = getRequiredEnv("RESEND_API_KEY");
  const from = process.env.RESEND_FROM ?? "Aurelia Heights <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [payload.to],
      reply_to: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend API error ${res.status}: ${body}`);
  }
}

export async function sendViewingRequestEmail(req: ViewingRequest) {
  const notifyTo = getRequiredEnv("NOTIFY_EMAIL");

  await sendViaResend({
    to: notifyTo,
    replyTo: req.email,
    subject: `New viewing request from ${req.name}`,
    text: [
      `Name: ${req.name}`,
      `Email: ${req.email}`,
      `Phone: ${req.phone}`,
      `Preferred date: ${req.preferredDate}`,
      `Message: ${req.message ?? "(none)"}`,
    ].join("\n"),
  });

  if (process.env.SEND_CONFIRMATION === "true") {
    try {
      await sendViaResend({
        to: req.email,
        subject: "We received your viewing request — Aurelia Heights",
        text: `Hi ${req.name},\n\nThanks for requesting a viewing at Aurelia Heights for ${req.preferredDate}. Our sales team will reach out shortly to confirm your appointment.\n\n— Aurelia Heights`,
      });
    } catch (err) {
      // Non-fatal: in Resend sandbox mode (no verified domain), this only succeeds when
      // req.email happens to match the account owner's address. The notification email
      // above is the one that matters for the booking flow, so don't fail the request over it.
      console.error("Failed to send visitor confirmation email (non-fatal)", err);
    }
  }
}
