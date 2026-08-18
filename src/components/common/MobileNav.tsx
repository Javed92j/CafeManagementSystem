import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/config/navigation";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

interface MobileNavProps {
  items: NavItem[];
  header: ReactNode;
  footer: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  visibleCheck?: (item: NavItem) => boolean;
}

export function MobileNav({ items, header, footer, open, onOpenChange, visibleCheck }: MobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="flex w-72 flex-col bg-sidebar p-0 text-sidebar-foreground">
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        <div className="p-3">{header}</div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
          {items.map((item) => {
            const visible = visibleCheck ? visibleCheck(item) : true;
            if (!visible) return null;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => onOpenChange(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium transition",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  )
                }
              >
                <Icon className="size-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="border-t border-sidebar-border p-2">{footer}</div>
      </SheetContent>
    </Sheet>
  );
}
