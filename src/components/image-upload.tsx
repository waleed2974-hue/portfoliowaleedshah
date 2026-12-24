"use client";

import { useState, type ChangeEvent } from "react";
import { upload } from "@vercel/blob/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ProjectImage } from "@/lib/project-schema";

export function ImageUpload({
  onAdd,
}: {
  onAdd: (image: ProjectImage) => void;
}) {
  const [status, setStatus] = useState("");

  async function add(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    for (const file of Array.from(input.files ?? [])) {
      setStatus(`Uploading ${file.name}`);
      try {
        const bitmap = await createImageBitmap(file);
        const { width, height } = bitmap;
        bitmap.close();

        const name = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
        const blob = await upload(`projects/${name}`, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload",
        });
        onAdd({ url: blob.url, alt: "", width, height, section: "final" });
        setStatus("");
      } catch {
        setStatus(
          `${file.name} was not uploaded. Use a JPG, PNG or WebP under 10 MB.`,
        );
        break;
      }
    }
    input.value = "";
  }

  return (
    <div className="mt-4">
      <Label htmlFor="images">Add images</Label>
      <Input
        id="images"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={add}
        aria-describedby="images-status"
        className="mt-1 cursor-pointer"
      />
      <p id="images-status" role="status" className="text-muted">
        {status || "JPG, PNG or WebP, up to 10 MB each."}
      </p>
    </div>
  );
}
