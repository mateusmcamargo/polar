import { fileURLToPath } from "node:url";
import { config as loadEnvironment } from "dotenv";
import { defineConfig, env } from "prisma/config";

// the .env file lives at the repository root, shared by every package
loadEnvironment({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

// a suspended database can take over 30 seconds to wake up, and the cli gives up after 5 by default
const databaseUrl = new URL(env("DATABASE_URL"));
databaseUrl.searchParams.set("connect_timeout", "60");

export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    datasource: {
        // the cli needs a direct (non pooled) connection to run migrations
        url: databaseUrl.href,
    },
});