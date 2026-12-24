"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { deleteProject } from "./actions";

export function DeleteProject({ id, title }: { id: string; title: string }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const typed = String(new FormData(event.currentTarget).get("title") ?? "");
    startTransition(async () => {
      const result = await deleteProject(id, typed);
      setError(result.ok ? "" : result.errors[0].message);
    });
  }

  return (
    <Dialog onOpenChange={() => setError("")}>
      <DialogTrigger asChild>
        <Button variant="ghost">
          Delete<span className="sr-only"> {title}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete this project?</DialogTitle>
        <DialogDescription>
          This removes the text and its images for good. To hide it from
          visitors instead, unpublish it.
        </DialogDescription>
        <form onSubmit={submit} className="grid gap-4">
          <div>
            <Label htmlFor={`delete-${id}`}>
              Type the title to confirm: {title}
            </Label>
            <Input
              id={`delete-${id}`}
              name="title"
              autoComplete="off"
              aria-describedby={`delete-${id}-error`}
              className="mt-1"
              required
            />
            <p id={`delete-${id}-error`} role="alert" className="text-wine">
              {error}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={pending}>
              {pending ? "Deleting" : "Delete project"}
            </Button>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
