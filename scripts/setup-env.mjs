// Creates .env.local from .env.example, with a new random login secret.
// Never touches a file that already exists.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (!existsSync(".env.local")) {
  const secret = randomBytes(32).toString("base64");
  const example = readFileSync(".env.example", "utf8");
  writeFileSync(
    ".env.local",
    example.replace(/^BETTER_AUTH_SECRET=.*$/m, `BETTER_AUTH_SECRET=${secret}`),
  );
  console.log("Created .env.local for your settings.");
}
