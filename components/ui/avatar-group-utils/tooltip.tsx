"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type TooltipContextValue = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  side: "top" | "bottom";
  sideOffset: number;
};

const TooltipItemContext = React.createContext<TooltipContextValue | null>(null);

export type TooltipProviderProps = {
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
};

export function TooltipProvider({ children }: TooltipProviderProps) {
  return <>{children}</>;
}

export type TooltipProps = {
  children: React.ReactNode;
  side?: "top" | "bottom";
  sideOffset?: number;
};

export function Tooltip({
  children,
  side = "top",
  sideOffset = 12,
}: TooltipProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <TooltipItemContext.Provider value={{ open, setOpen, side, sideOffset }}>
      <div
        className="relative inline-flex"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {children}
      </div>
    </TooltipItemContext.Provider>
  );
}

export function TooltipTrigger({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  const ctx = React.useContext(TooltipItemContext);

  return (
    <div
      data-slot="tooltip-trigger"
      tabIndex={0}
      onClick={() => ctx?.setOpen((prev) => !prev)}
      className={cn("inline-flex cursor-pointer outline-none", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export type TooltipContentProps = React.ComponentProps<"div">;

export function TooltipContent({
  children,
  className,
}: TooltipContentProps) {
  const ctx = React.useContext(TooltipItemContext);
  const open = ctx?.open ?? false;
  const side = ctx?.side ?? "top";
  const offset = ctx?.sideOffset ?? 12;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: side === "top" ? 6 : -6, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: side === "top" ? 4 : -4, scale: 0.95 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{
            [side === "top" ? "bottom" : "top"]: `calc(100% + ${offset}px)`,
          }}
          className={cn(
            "pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#171412]/15 bg-[#171412] px-3 py-1.5 font-mono text-[11px] font-medium text-[#f6f4f0] shadow-[0_12px_28px_-10px_rgba(23,20,18,0.45)]",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
