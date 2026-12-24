import * as React from "react";
import { cn } from "@/lib/utils";

/** Shared by input, textarea and select. The border is `muted` because `line` is too faint. */
export const controlStyles =
  "w-full rounded-control border border-muted bg-white px-3 py-2 text-ink disabled:opacity-60 aria-invalid:border-2 aria-invalid:border-wine";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(controlStyles, "min-h-11", className)}
      {...props}
    />
  );
}

export { Input };
