"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ProjectImage } from "@/lib/project-schema";

type Props = {
  images: ProjectImage[];
  onChange: (images: ProjectImage[]) => void;
  errorFor: (field: string) => string | undefined;
};

export function ImageList({ images, onChange, errorFor }: Props) {
  const update = (index: number, next: Partial<ProjectImage>) =>
    onChange(
      images.map((image, i) => (i === index ? { ...image, ...next } : image)),
    );

  function swap(from: number, to: number) {
    const next = [...images];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  }

  return (
    <ol className="mt-4">
      {images.map((image, index) => {
        const altId = `images-${index}-alt`;
        const error = errorFor(`images.${index}.alt`);
        const number = index + 1;
        return (
          <li
            key={image.url}
            className="grid gap-4 border-t border-line py-5 md:grid-cols-[12rem_1fr]"
          >
            <Image
              src={image.url}
              alt={image.alt || `Image ${number}, not described yet`}
              width={image.width}
              height={image.height}
              sizes="192px"
              className="h-auto max-h-64 w-48 object-contain object-left-top"
            />
            <div className="grid gap-3">
              <div>
                <Label htmlFor={altId}>
                  Image {number}: what does it show?
                </Label>
                <Textarea
                  id={altId}
                  rows={2}
                  dir="auto"
                  className="mt-1 min-h-0"
                  value={image.alt}
                  onChange={(event) =>
                    update(index, { alt: event.target.value })
                  }
                  aria-invalid={Boolean(error)}
                  aria-describedby={`${altId}-error`}
                />
                <p id={`${altId}-error`} className="font-semibold text-wine">
                  {error}
                </p>
              </div>
              <div className="flex flex-wrap items-end gap-2">
                <div className="w-44">
                  <Label htmlFor={`images-${index}-section`}>Section</Label>
                  <Select
                    value={image.section}
                    onValueChange={(section) =>
                      update(index, {
                        section: section as ProjectImage["section"],
                      })
                    }
                  >
                    <SelectTrigger
                      id={`images-${index}-section`}
                      className="mt-1"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cover">Cover</SelectItem>
                      <SelectItem value="process">Process</SelectItem>
                      <SelectItem value="final">Final work</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Move image ${number} up`}
                  disabled={index === 0}
                  onClick={() => swap(index, index - 1)}
                >
                  <ArrowUp aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Move image ${number} down`}
                  disabled={index === images.length - 1}
                  onClick={() => swap(index, index + 1)}
                >
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => onChange(images.filter((_, i) => i !== index))}
                >
                  Remove<span className="sr-only"> image {number}</span>
                </Button>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
