"use server";

import * as Sentry from "@sentry/nextjs";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { contactSchema, type ContactState } from "@/lib/contact-schema";

function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

async function isAllowed(ip: string) {
  const limiter = new Ratelimit({
    redis: new Redis({
      url: env("UPSTASH_REDIS_REST_URL"),
      token: env("UPSTASH_REDIS_REST_TOKEN"),
    }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "contact",
  });
  return (await limiter.limit(ip)).success;
}

async function isHuman(token: string, ip: string) {
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({
        secret: env("TURNSTILE_SECRET_KEY"),
        response: token,
        remoteip: ip,
      }),
      signal: AbortSignal.timeout(5000),
    },
  );
  const result = (await response.json()) as { success: boolean };
  return result.success;
}

export async function sendMessage(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Check the marked fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  try {
    const forwarded = (await headers()).get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";

    if (!(await isAllowed(ip))) {
      return {
        status: "error",
        message: `Too many messages for now. Please email ${site.email}.`,
        values,
      };
    }

    const token = String(form.get("cf-turnstile-response") ?? "");
    if (!token || !(await isHuman(token, ip))) {
      return {
        status: "error",
        message: "The spam check did not pass. Please try again.",
        values,
      };
    }

    const { error } = await new Resend(env("RESEND_API_KEY")).emails.send({
      from: env("CONTACT_FROM_EMAIL"),
      to: env("CONTACT_TO_EMAIL"),
      replyTo: parsed.data.email,
      subject: "New message from your portfolio",
      text: `${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`,
    });
    if (error) throw new Error(error.message);

    return { status: "sent", message: "Message sent. Thank you for writing." };
  } catch (error) {
    console.error("Contact form failed", error);
    Sentry.captureException(error); // the error only, never the message text
    return {
      status: "error",
      message: `Your message was not sent. Please email ${site.email}.`,
      values,
    };
  }
}
