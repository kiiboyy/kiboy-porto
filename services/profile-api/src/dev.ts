import { serve } from "@hono/node-server";
import app from "./index.js";

const port = Number(process.env.PORT ?? 4002);
serve({ fetch: app.fetch, port }, () => console.log(`profile-api → http://localhost:${port}`));
