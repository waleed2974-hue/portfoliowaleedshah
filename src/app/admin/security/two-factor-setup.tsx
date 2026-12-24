"use client";

import { useState, type FormEvent } from "react";
import { toDataURL } from "qrcode";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { BackupCodes } from "./backup-codes";

type Setup = { qr: string; secret: string; backupCodes: string[] };

export function TwoFactorSetup() {
  const router = useRouter();
  const [setup, setSetup] = useState<Setup>();
  const [error, setError] = useState("");

  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    const { data, error: failure } = await authClient.twoFactor.enable({
      password,
    });
    if (failure || !data || !("totpURI" in data)) {
      return setError(
        failure?.status === 429
          ? "Too many tries. Wait 5 minutes, then try again."
          : "That password is not correct.",
      );
    }
    setError("");
    setSetup({
      qr: await toDataURL(data.totpURI), // drawn in the browser, never sent away
      secret: new URL(data.totpURI).searchParams.get("secret") ?? "",
      backupCodes: data.backupCodes,
    });
  }

  async function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code")).trim();
    const { error: failure } = await authClient.twoFactor.verifyTotp({ code });
    if (failure)
      return setError("That code is not correct. Try the newest one.");
    router.replace("/admin");
    router.refresh();
  }

  if (!setup) {
    return (
      <form onSubmit={start} key="start" className="mt-6 grid gap-4">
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
          {error}
        </p>
        <Button type="submit" className="justify-self-start">
          Set up two-step login
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={confirm} key="confirm" className="mt-6 grid gap-4">
      <p>Scan this with an authenticator app, or type the key by hand.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={setup.qr}
        alt="QR code for your authenticator app"
        className="w-52"
      />
      <code className="break-all">{setup.secret}</code>
      <BackupCodes codes={setup.backupCodes} />
      <div>
        <Label htmlFor="code">6-digit code from the app</Label>
        <Input
          id="code"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          className="mt-1"
          required
        />
      </div>
      <p role="alert" className="font-semibold text-wine empty:hidden">
        {error}
      </p>
      <Button type="submit" className="justify-self-start">
        Confirm
      </Button>
    </form>
  );
}
