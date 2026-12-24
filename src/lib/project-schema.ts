import { z } from "zod";

export const imageSchema = z.object({
  url: z.url({ protocol: /^https$/, hostname: /\.public\.blob\.vercel-storage\.com$/ }),
  alt: z.string().trim().max(300),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  section: z.enum(["cover", "process", "final"]),
});

export type ProjectImage = z.infer<typeof imageSchema>;

/** A draft can be incomplete. */
export const draftSchema = z.object({
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and dashes."),
  title: z.string().trim().min(1, "Enter a title.").max(120),
  summary: z.string().trim().max(300),
  year: z.number().int().min(2000).max(2100),
  kind: z.enum(["Personal concept", "Client work"]),
  clientName: z.string().trim().max(120),
  role: z.string().trim().max(120),
  tools: z.array(z.string().trim().min(1).max(40)).max(12),
  problem: z.string().trim().max(3000),
  decision: z.string().trim().max(3000),
  outcome: z.string().trim().max(3000),
  images: z.array(imageSchema).max(30),
});

const noPlaceholder = (text: string) => !/lorem ipsum|\btodo\b/i.test(text);

const finished = (label: string, min: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} is too short to publish.`)
    .refine(noPlaceholder, `${label} still has placeholder text.`);

/** A published project must be complete. */
const publishSchema = draftSchema.extend({
  title: finished("Title", 2),
  summary: finished("Summary", 20),
  role: finished("Role", 3),
  problem: finished("The problem", 40),
  decision: finished("The key decision", 40),
  outcome: finished("The outcome", 20),
  images: z
    .array(
      imageSchema.extend({
        alt: z
          .string()
          .trim()
          .min(5, "Describe what this image shows.")
          .max(300)
          .refine(noPlaceholder, "The description still has placeholder text."),
      }),
    )
    .refine(
      (images) => images.filter((i) => i.section === "cover").length === 1,
      "Choose exactly one cover image.",
    )
    .refine(
      (images) => images.some((i) => i.section === "final"),
      "Add at least one final image.",
    ),
});

export type DraftInput = z.input<typeof draftSchema>;

/** `field` is a path such as "summary" or "images.2.alt". */
export type FieldError = { field: string; message: string };

const toFieldErrors = (error?: z.ZodError): FieldError[] =>
  (error?.issues ?? []).map(({ path, message }) => ({
    field: path.join("."),
    message,
  }));

export function checkDraft(input: unknown) {
  const { data, error } = draftSchema.safeParse(input);
  return { data, errors: toFieldErrors(error) };
}

/** Lists every reason a project cannot go live, not only the first one. */
export function checkPublish(input: DraftInput) {
  const errors = toFieldErrors(publishSchema.safeParse(input).error);
  if (input.kind === "Client work") {
    const client = finished("Client name", 2).safeParse(input.clientName);
    errors.push(
      ...toFieldErrors(client.error).map((e) => ({ ...e, field: "clientName" })),
    );
  }
  return errors;
}

/** What visitors see next to the year: the client, or "Personal concept". */
export const projectLabel = (project: { kind: string; clientName: string }) =>
  project.kind === "Client work"
    ? project.clientName || "Client work"
    : "Personal concept";
