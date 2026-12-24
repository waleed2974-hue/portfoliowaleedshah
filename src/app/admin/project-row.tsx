"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FieldError, ProjectImage } from "@/lib/project-schema";
import { moveProject, setPublished } from "./actions";
import { DeleteProject } from "./delete-project";

type Props = {
  id: string;
  slug: string;
  title: string;
  live: boolean;
  saved: string;
  cover?: ProjectImage;
  isFirst: boolean;
  isLast: boolean;
};

export function ProjectRow(props: Props) {
  const { id, slug, title, live, saved, cover, isFirst, isLast } = props;
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [pending, startTransition] = useTransition();
  const edit = `/admin/projects/${id}`;

  function togglePublished() {
    startTransition(async () => {
      const result = await setPublished(id, !live);
      setErrors(result.ok ? [] : result.errors);
    });
  }

  function move(direction: "up" | "down") {
    startTransition(() => moveProject(id, direction));
  }

  return (
    <li className="border-b border-line py-5" aria-busy={pending}>
      <div className="grid gap-4 md:grid-cols-[8rem_1fr] md:gap-6">
        <div className="relative aspect-4/3 w-32 bg-line">
          {cover && (
            <Image
              src={cover.url}
              alt=""
              fill
              sizes="128px"
              className="object-cover"
            />
          )}
        </div>
        <div>
          <h2 className="text-xl font-semibold" dir="auto">
            {title}
          </h2>
          <p className="text-muted">
            <strong className={live ? "text-wine" : "text-ink"}>
              {live ? "Live" : "Draft"}
            </strong>
            . Last saved {saved}
          </p>
          {/* Plain links: leaving the editor with Back can then warn about unsaved work. */}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <a href={edit}>
                Edit<span className="sr-only"> {title}</span>
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={live ? `/work/${slug}` : `${edit}/preview`}>
                {live ? "View" : "Preview"}
                <span className="sr-only"> {title}</span>
              </a>
            </Button>
            <Button
              variant={live ? "outline" : "default"}
              onClick={togglePublished}
              disabled={pending}
            >
              {live ? "Unpublish" : "Publish"}
              <span className="sr-only"> {title}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Move ${title} up`}
              onClick={() => move("up")}
              disabled={pending || isFirst}
            >
              <ArrowUp aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Move ${title} down`}
              onClick={() => move("down")}
              disabled={pending || isLast}
            >
              <ArrowDown aria-hidden="true" />
            </Button>
            <DeleteProject id={id} title={title} />
          </div>
          <div role="alert">
            {errors.length > 0 && (
              <div className="mt-4 border-s-4 border-wine ps-4">
                <p className="font-semibold">
                  Not published yet. Fix these first:
                </p>
                <ul className="list-disc ps-5">
                  {errors.map((error) => (
                    <li key={error.field + error.message}>{error.message}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
