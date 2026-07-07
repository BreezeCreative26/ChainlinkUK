import React from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  heading: string;
  subheading?: string | React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  heading,
  subheading,
  className,
  children,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 pb-6 md:flex-row md:items-center md:justify-between",
        className
      )}
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{heading}</h1>
        {subheading && (
          <div className="mt-0.5 text-sm text-muted-foreground">{subheading}</div>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
