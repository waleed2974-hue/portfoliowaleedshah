"use client";

import { useActionState, useEffect, useRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { sendMessage } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ContactState } from "@/lib/contact-schema";

const initialState: ContactState = { status: "idle" };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const turnstile = useRef<TurnstileInstance>(null);
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.status === "sent") sent.current?.focus();
    if (state.status !== "error") return;
    // Each Turnstile token works once, so ask for a new one after a failed try.
    turnstile.current?.reset();
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <p
        ref={sent}
        role="status"
        tabIndex={-1}
        className="text-2xl outline-none"
      >
        {state.message}
      </p>
    );
  }

  const error = (name: "name" | "email" | "message") => (
    <p
      id={`${name}-error`}
      className="mt-1 font-semibold text-accent empty:hidden"
    >
      {state.errors?.[name]?.[0]}
    </p>
  );

  return (
    <form ref={form} action={action} noValidate className="grid gap-5">
      {fields.map((field) => (
        <div key={field.name}>
          <Label htmlFor={field.name}>{field.label}</Label>
          <Input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            defaultValue={state.values?.[field.name]}
            aria-invalid={Boolean(state.errors?.[field.name])}
            aria-describedby={`${field.name}-error`}
            className="mt-1"
            required
          />
          {error(field.name)}
        </div>
      ))}

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={state.values?.message}
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby="message-error"
          className="mt-1"
          required
        />
        {error("message")}
      </div>

      <Turnstile
        ref={turnstile}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
        options={{ theme: "light" }}
      />

      <p role="alert" className="font-semibold text-accent empty:hidden">
        {state.message}
      </p>
      <Button type="submit" disabled={pending} className="justify-self-start">
        {pending ? "Sending" : "Send message"}
      </Button>
    </form>
  );
}
