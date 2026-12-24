// npm run admin
// Creates the only admin account. Run it again to reset a lost password or
// lost phone: it signs out every device and turns two-step login off, so the
// next sign-in has to set it up again.
import { randomBytes, randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { account, session, twoFactor, user } from "@/db/schema";

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  if (!email) throw new Error("Set ADMIN_EMAIL first.");

  const password = randomBytes(18).toString("base64url");
  const hash = await hashPassword(password);
  const existing = await db.query.user.findFirst({
    where: eq(user.email, email),
  });
  const id = existing?.id ?? randomUUID();

  await db.transaction(async (tx) => {
    if (existing) {
      await tx.delete(session).where(eq(session.userId, id));
      await tx.delete(twoFactor).where(eq(twoFactor.userId, id));
      await tx.delete(account).where(eq(account.userId, id));
      await tx
        .update(user)
        .set({ twoFactorEnabled: false })
        .where(eq(user.id, id));
    } else {
      await tx
        .insert(user)
        .values({ id, email, name: "Waleed Shah", emailVerified: true });
    }
    await tx.insert(account).values({
      id: randomUUID(),
      userId: id,
      accountId: id,
      providerId: "credential",
      password: hash,
    });
  });

  console.log(`Email: ${email}\nPassword: ${password}`);
  console.log("Save it in a password manager now. It is not shown again.");
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
