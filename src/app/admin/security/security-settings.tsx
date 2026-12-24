"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { BackupCodes } from "./backup-codes";

const read = (form: HTMLFormElement, name: string) =>
  String(new FormData(form).get(name) ?? "");

const explain = (status: number, fallback: string) =>
  status === 429 ? "Too many tries. Wait 5 minutes, then try again." : fallback;

export function SecuritySettings() {
  const [codes, setCodes] = useState<string[]>([]);
  const [codesError, setCodesError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordStatus, setPasswordStatus] = useState("");
  const [signOutError, setSignOutError] = useState("");

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPasswordError("");
    setPasswordStatus("");
    const { error } = await authClient.changePassword({
      currentPassword: read(form, "current"),
      newPassword: read(form, "new"),
      revokeOtherSessions: true,
    });
    if (error) {
      return setPasswordError(
        explain(
          error.status,
          error.code === "PASSWORD_TOO_SHORT"
            ? "Use at least 14 characters."
            : "The current password is not correct.",
        ),
      );
    }
    form.reset();
    setPasswordStatus("Password changed. Other devices are signed out.");
  }

  async function newCodes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setCodesError("");
    const { data, error } = await authClient.twoFactor.generateBackupCodes({
      password: read(form, "password"),
    });
    if (error) {
      return setCodesError(
        explain(error.status, "That password is not correct."),
      );
    }
    form.reset();
    setCodes(data.backupCodes);
  }

  async function signOutEverywhere() {
    const { error } = await authClient.revokeSessions();
    if (error) return setSignOutError("That did not work. Please try again.");
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/admin/login");
  }

  return (
    <>
      <p className="mt-4">
        Two-step login is on. If you change phones, run{" "}
        <code>npm run admin</code> to set it up again.
      </p>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-semibold">Change password</h2>
        <form onSubmit={changePassword} className="mt-4 grid gap-4">
          <div>
            <Label htmlFor="current">Current password</Label>
            <Input
              id="current"
              name="current"
              type="password"
              autoComplete="current-password"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="new">New password</Label>
            <Input
              id="new"
              name="new"
              type="password"
              autoComplete="new-password"
              minLength={14}
              aria-describedby="new-note"
              className="mt-1"
              required
            />
            <p id="new-note" className="text-muted">
              At least 14 characters.
            </p>
          </div>
          <p role="alert" className="font-semibold text-wine empty:hidden">
            {passwordError}
          </p>
          <p role="status" className="empty:hidden">
            {passwordStatus}
          </p>
          <Button type="submit" className="justify-self-start">
            Change password
          </Button>
        </form>
      </section>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-semibold">New backup codes</h2>
        <p className="mt-2">The old codes stop working.</p>
        <form onSubmit={newCodes} className="mt-4 grid gap-4">
          <div>
            <Label htmlFor="password">Your password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              className="mt-1"
              required
            />
          </div>
          <p role="alert" className="font-semibold text-wine empty:hidden">
            {codesError}
          </p>
          <Button
            type="submit"
            variant="outline"
            className="justify-self-start"
          >
            Make new codes
          </Button>
        </form>
        <div role="status" className="mt-4 grid gap-3">
          {codes.length > 0 && <BackupCodes codes={codes} />}
        </div>
      </section>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-xl font-semibold">Sign out all devices</h2>
        <p className="mt-2">This includes the one you are using now.</p>
        <p role="alert" className="font-semibold text-wine empty:hidden">
          {signOutError}
        </p>
        <Button variant="outline" onClick={signOutEverywhere} className="mt-4">
          Sign out all devices
        </Button>
      </section>
    </>
  );
}
