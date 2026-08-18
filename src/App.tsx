import { QueryProvider } from "@/app/providers/QueryProvider";
import { AppRouter } from "@/app/router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <QueryProvider>
      <TooltipProvider delayDuration={200}>
        <AppRouter />
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </QueryProvider>
  );
}
