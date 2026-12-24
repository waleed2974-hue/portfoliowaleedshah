import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const getSession = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  const isOwner =
    session?.user.email.toLowerCase() ===
    process.env.ADMIN_EMAIL?.toLowerCase();
  return isOwner ? session : null;
});

/** Call this first in every admin page, action and route. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (!session.user.twoFactorEnabled) redirect("/admin/security");
  return session;
}
