"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type RefObject,
} from "react";
import { saveProject } from "@/app/admin/actions";
import { ImageList } from "@/components/image-list";
import { ImageUpload } from "@/components/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Project } from "@/db/schema";
import type { DraftInput, FieldError } from "@/lib/project-schema";

const toSlug = (title: string) =>
  title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");

const toTools = (text: string) =>
  text
    .split(",")
    .map((tool) => tool.trim())
    .filter(Boolean);

/** Asks before closing the tab, going back or following a link. */
function useUnsavedWarning(unsaved: boolean, leaving: RefObject<boolean>) {
  useEffect(() => {
    if (!unsaved) return;
    const onUnload = (event: BeforeUnloadEvent) => {
      if (!leaving.current) event.preventDefault();
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank") return;
      if (link.getAttribute("href")?.startsWith("#")) return;
      if (window.confirm("Leave without saving? Your changes will be lost.")) {
        window.removeEventListener("beforeunload", onUnload);
      } else {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [unsaved, leaving]);
}

type TextField =
  | "title"
  | "slug"
  | "clientName"
  | "summary"
  | "role"
  | "problem"
  | "decision"
  | "outcome";

export function ProjectEditor({
  project,
  thisYear,
  firstStatus = "",
}: {
  project?: Project;
  thisYear: number;
  firstStatus?: string;
}) {
  const id = project?.id ?? null;
  const [live, setLive] = useState(Boolean(project?.publishedAt));
  const [savedSlug, setSavedSlug] = useState(project?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(project));
  const [toolsText, setToolsText] = useState(project?.tools.join(", ") ?? "");
  const [values, setValues] = useState<DraftInput>({
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    year: project?.year ?? thisYear,
    kind: project?.kind ?? "Personal concept",
    clientName: project?.clientName ?? "",
    summary: project?.summary ?? "",
    role: project?.role ?? "",
    tools: project?.tools ?? [],
    problem: project?.problem ?? "",
    decision: project?.decision ?? "",
    outcome: project?.outcome ?? "",
    images: project?.images ?? [],
  });
  const [unsaved, setUnsaved] = useState(false);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [status, setStatus] = useState(firstStatus);
  const [pending, startTransition] = useTransition();
  const summaryRef = useRef<HTMLDivElement>(null);

  const leaving = useRef(false);
  useUnsavedWarning(unsaved, leaving);

  useEffect(() => {
    if (errors.length > 0) summaryRef.current?.focus();
  }, [errors]);

  function change(next: Partial<DraftInput>) {
    setValues((current) => ({ ...current, ...next }));
    setUnsaved(true);
    setStatus("");
  }

  function save(publish: boolean) {
    startTransition(async () => {
      setStatus("");
      const input = { ...values, tools: toTools(toolsText) };
      try {
        const result = await saveProject(id, input, publish);
        if (!result.ok) return setErrors(result.errors);
        if (!id) {
          // The project now has its own address. A full page load gets there
          // without the editor being swapped out while someone is typing.
          leaving.current = true;
          window.location.replace(
            `/admin/projects/${result.id}?saved=${publish ? "live" : "draft"}`,
          );
          return;
        }
        setErrors([]);
        setUnsaved(false);
        setSavedSlug(values.slug);
        setSlugEdited(true);
        if (publish) setLive(true);
        setStatus(
          publish || live ? "Saved. The site is updated." : "Draft saved.",
        );
      } catch {
        setErrors([
          {
            field: "",
            message:
              "Not saved. Check your connection, or sign in again in another tab, then try once more.",
          },
        ]);
      }
    });
  }

  const errorFor = (field: string) =>
    errors.find((error) => error.field === field)?.message;

  const describe = (field: string, hint?: string) => ({
    "aria-invalid": Boolean(errorFor(field)),
    "aria-describedby": `${field}-note`,
    note: errorFor(field) ? (
      <p id={`${field}-note`} className="font-semibold text-wine">
        {errorFor(field)}
      </p>
    ) : (
      <p id={`${field}-note`} className="text-muted">
        {hint}
      </p>
    ),
  });

  function text(
    name: TextField,
    label: string,
    hint?: string,
    rows?: number,
    onText?: (value: string) => void,
  ) {
    const { note, ...aria } = describe(name, hint);
    const props = {
      id: name,
      name,
      dir: "auto" as const,
      value: values[name],
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) =>
        onText
          ? onText(event.target.value)
          : change({ [name]: event.target.value }),
      ...aria,
    };
    return (
      <div>
        <Label htmlFor={name}>{label}</Label>
        {rows ? (
          <Textarea rows={rows} {...props} className="mt-1" />
        ) : (
          <Input {...props} className="mt-1" autoComplete="off" />
        )}
        {note}
      </div>
    );
  }

  const year = describe("year");
  const tools = describe("tools", "Separate them with commas.");

  return (
    <main className="shell max-w-4xl py-10">
      <h1 className="text-3xl font-semibold">
        {id ? `Edit: ${values.title || "Untitled"}` : "New project"}
      </h1>
      <p className="mt-2 text-muted">
        {live
          ? "This project is live. Saving updates the site."
          : "This is a draft. Visitors cannot see it."}
      </p>

      <div ref={summaryRef} tabIndex={-1} role="alert" className="outline-none">
        {errors.length > 0 && (
          <div className="mt-6 border-s-4 border-wine ps-4">
            <h2 className="text-lg font-semibold">
              Nothing was saved. Fix {errors.length === 1 ? "this" : "these"}{" "}
              first:
            </h2>
            <ul className="list-disc ps-5">
              {errors.map((error) => (
                <li key={error.field + error.message}>
                  {error.field ? (
                    <a
                      href={`#${error.field.replaceAll(".", "-")}`}
                      className="underline"
                    >
                      {error.field.startsWith("images.")
                        ? `Image ${Number(error.field.split(".")[1]) + 1}: `
                        : ""}
                      {error.message}
                    </a>
                  ) : (
                    error.message
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <form
        noValidate
        className="mt-8 grid gap-6 [&_:is(input,textarea,button)]:scroll-mb-32"
        onSubmit={(event) => {
          event.preventDefault();
          save(false);
        }}
      >
        {text("title", "Title", undefined, undefined, (title) =>
          change(slugEdited ? { title } : { title, slug: toSlug(title) }),
        )}
        {text(
          "slug",
          "Web address",
          live && values.slug !== savedSlug
            ? "This project is live. If you change its address, links you already shared will stop working."
            : `The page will be at /work/${values.slug || "your-project"}`,
          undefined,
          (slug) => {
            setSlugEdited(true);
            change({ slug });
          },
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="year">Year</Label>
            <Input
              id="year"
              name="year"
              inputMode="numeric"
              autoComplete="off"
              value={values.year || ""}
              onChange={(event) =>
                change({
                  year: Number(
                    event.target.value.replace(/\D/g, "").slice(0, 4),
                  ),
                })
              }
              aria-invalid={year["aria-invalid"]}
              aria-describedby={year["aria-describedby"]}
              className="mt-1"
            />
            {year.note}
          </div>
          <div>
            <Label id="kind-label" htmlFor="kind">
              Type
            </Label>
            <Select
              value={values.kind}
              onValueChange={(kind) =>
                change({ kind: kind as DraftInput["kind"] })
              }
            >
              <SelectTrigger id="kind" className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Personal concept">
                  Personal concept
                </SelectItem>
                <SelectItem value="Client work">Client work</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {values.kind === "Client work" &&
          text(
            "clientName",
            "Client name",
            "Shown to visitors. Get the client's permission first.",
          )}
        {text(
          "summary",
          "Summary",
          "One sentence, shown on the home page and in search results.",
          2,
        )}
        {text(
          "role",
          "Your role",
          "For example: research, wireframes and visual design.",
        )}
        <div>
          <Label htmlFor="tools">Tools</Label>
          <Input
            id="tools"
            name="tools"
            autoComplete="off"
            value={toolsText}
            onChange={(event) => {
              setToolsText(event.target.value);
              change({});
            }}
            aria-invalid={tools["aria-invalid"]}
            aria-describedby={tools["aria-describedby"]}
            className="mt-1"
          />
          {tools.note}
        </div>
        {text("problem", "The problem", "Two or three sentences.", 4)}
        {text("decision", "The key decision", "What you chose, and why.", 6)}
        {text(
          "outcome",
          values.kind === "Client work"
            ? "What happened"
            : "What you would test next",
          values.kind === "Client work"
            ? "Only results you can prove."
            : "A concept has no results yet, so say what you would check first.",
          4,
        )}

        <section aria-labelledby="images-heading">
          <h2 id="images-heading" className="text-xl font-semibold">
            Images
          </h2>
          <p className="text-muted">
            To publish you need one cover, at least one final image, and a
            description for each. Uploaded images have public addresses, even in
            a draft.
          </p>
          {errorFor("images") && (
            <p className="font-semibold text-wine">{errorFor("images")}</p>
          )}
          <ImageUpload
            onAdd={(image) => {
              setValues((current) => {
                const hasCover = current.images.some(
                  (i) => i.section === "cover",
                );
                const section = hasCover ? "final" : "cover";
                return {
                  ...current,
                  images: [...current.images, { ...image, section }],
                };
              });
              setUnsaved(true);
            }}
          />
          <ImageList
            images={values.images}
            errorFor={errorFor}
            onChange={(images) => {
              // Positions may have changed, so old image messages no longer fit.
              if (images.length !== values.images.length) setErrors([]);
              change({ images });
            }}
          />
        </section>

        <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-line bg-paper py-4">
          <Button
            type="submit"
            variant={live ? "default" : "outline"}
            disabled={pending}
          >
            {pending ? "Saving" : live ? "Save and update site" : "Save draft"}
          </Button>
          {!live && (
            <Button type="button" onClick={() => save(true)} disabled={pending}>
              Publish
            </Button>
          )}
          {id && (
            <Button asChild variant="ghost">
              <a href={`/admin/projects/${id}/preview`}>Preview</a>
            </Button>
          )}
          <p role="status" className="text-muted">
            {status || (unsaved ? "You have unsaved changes." : "")}
          </p>
        </div>
      </form>
    </main>
  );
}
