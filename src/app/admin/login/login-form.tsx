"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "code" | "backup">("password");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    setPending(true);
    setError("");

    const { data, error: failure } =
      step === "password"
        ? await authClient.signIn.email({
            email: value("email"),
            password: String(form.get("password") ?? ""),
          })
        : step === "code"
          ? await authClient.twoFactor.verifyTotp({ code: value("code") })
          : await authClient.twoFactor.verifyBackupCode({
              code: value("code"),
            });

    setPending(false);
    if (failure) {
      setError(
        failure.status === 429
          ? "Too many tries. Wait 5 minutes, then try again."
          : step === "password"
            ? "The email or password is not correct."
            : "That code is not correct. Try the newest one.",
      );
    } else if (step === "password" && data && "twoFactorRedirect" in data) {
      setStep("code");
    } else {
      router.replace("/admin");
      router.refresh(); // the frame around the page now shows the dashboard links
    }
  }

  return (
    <form onSubmit={submit} key={step} className="mt-6 grid gap-4">
      {step === "password" ? (
        <>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              className="mt-1"
              required
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <Label htmlFor="code">
              {step === "code" ? "6-digit code from your app" : "Backup code"}
            </Label>
            <Input
              id="code"
              name="code"
              inputMode={step === "code" ? "numeric" : "text"}
              autoComplete="one-time-code"
              className="mt-1"
              autoFocus
              required
            />
          </div>
          <button
            type="button"
            className="text-link cursor-pointer justify-self-start"
            onClick={() => setStep(step === "code" ? "backup" : "code")}
          >
            {step === "code" ? "Use a backup code" : "Use my app"}
          </button>
        </>
      )}
      <p role="alert" className="font-semibold text-wine empty:hidden">
        {error}
      </p>
      <Button type="submit" disabled={pending} className="justify-self-start">
        {pending ? "Checking" : "Sign in"}
      </Button>
    </form>
  );
}
