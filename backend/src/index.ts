import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { sendViewingRequestEmail } from "./mailer";

const PORT = Number(process.env.PORT ?? 4000);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "*";

const app = new Elysia()
  .use(cors({ origin: ALLOWED_ORIGIN }))
  .get("/api/health", () => ({ status: "ok" }))
  .post(
    "/api/contact",
    async ({ body, set }) => {
      try {
        await sendViewingRequestEmail(body);
        return { success: true };
      } catch (err) {
        console.error("Failed to send viewing request email", err);
        set.status = 502;
        return { success: false, error: "Failed to send email. Please try again shortly." };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 200 }),
        email: t.String({ format: "email" }),
        phone: t.String({ minLength: 1, maxLength: 40 }),
        preferredDate: t.String({ minLength: 1 }),
        message: t.Optional(t.String({ maxLength: 2000 })),
      }),
    },
  )
  .listen(PORT);

console.log(`Aurelia Heights backend listening on http://localhost:${app.server?.port}`);
