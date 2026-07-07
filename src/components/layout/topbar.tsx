"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface TopbarProps {
  className?: string;
}

export function Topbar({ className }: TopbarProps) {
  return (
    <header
      className={`flex h-14 items-center justify-between border-b bg-card px-6 ${className ?? ""}`}
    >
      <div className="flex items-center gap-3" />

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell size={16} />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs font-medium">JD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
