import * as React from "react";
import { controlStyles } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(controlStyles, "min-h-28", className)}
      {...props}
    />
  );
}

export { Textarea };
