// Entry untuk Vercel (zero-config Hono): default export = aplikasi Hono.
import { createApp } from "./app.js";
import { readEnv } from "./env.js";
import { createResendMailer } from "./mailer.js";

const env = readEnv();
const app = createApp({ env, mailer: createResendMailer(env) });

export default app;
