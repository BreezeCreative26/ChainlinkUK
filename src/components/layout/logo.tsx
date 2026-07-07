import { cn } from "@/lib/utils";
import { Link2 } from "lucide-react";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { icon: 16, text: "text-base" },
  md: { icon: 20, text: "text-lg" },
  lg: { icon: 28, text: "text-2xl" },
};

export function Logo({ className, showWordmark = true, size = "md" }: LogoProps) {
  const { icon, text } = sizeMap[size];
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Link2 size={icon} strokeWidth={2.5} />
      </div>
      {showWordmark && (
        <span className={cn("font-display font-semibold tracking-tight text-foreground", text)}>
          ChainLink
        </span>
      )}
    </div>
  );
}
