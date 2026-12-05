import nodemailer from "nodemailer";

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

export function createTransport() {
  return nodemailer.createTransport({
    host: getRequiredEnv("SMTP_HOST"),
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: getRequiredEnv("SMTP_USER"),
      pass: getRequiredEnv("SMTP_APP_PASSWORD"),
    },
  });
}

export async function sendViewingRequestEmail(req: ViewingRequest) {
  const transport = createTransport();
  const notifyTo = process.env.NOTIFY_EMAIL ?? getRequiredEnv("SMTP_USER");

  await transport.sendMail({
    from: `"Aurelia Heights" <${getRequiredEnv("SMTP_USER")}>`,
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
    await transport.sendMail({
      from: `"Aurelia Heights" <${getRequiredEnv("SMTP_USER")}>`,
      to: req.email,
      subject: "We received your viewing request — Aurelia Heights",
      text: `Hi ${req.name},\n\nThanks for requesting a viewing at Aurelia Heights for ${req.preferredDate}. Our sales team will reach out shortly to confirm your appointment.\n\n— Aurelia Heights`,
    });
  }
}
