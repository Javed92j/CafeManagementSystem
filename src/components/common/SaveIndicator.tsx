import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function SaveIndicator() {
  const [state, setState] = useState<"saved" | "saving">("saved");

  useEffect(() => {
    const interval = setInterval(() => {
      setState("saving");
      const t = setTimeout(() => setState("saved"), 900);
      return () => clearTimeout(t);
    }, 14000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex")}>
      {state === "saving" ? (
        <>
          <Loader2 className="size-3.5 animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <Check className="size-3.5 text-success" />
          Saved
        </>
      )}
    </div>
  );
}
