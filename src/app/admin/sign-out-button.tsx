"use client";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  async function signOut() {
    await authClient.signOut();
    // A full page load, so nothing private stays in the browser's memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/admin/login");
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="text-link cursor-pointer"
    >
      Sign out
    </button>
  );
}
