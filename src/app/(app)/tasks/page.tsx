import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckSquare } from "lucide-react";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <div>
      <PageHeader
        heading="Tasks"
        subheading="All outstanding tasks across your chains."
      />

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent">
            <CheckSquare size={22} className="text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">No tasks yet</CardTitle>
            <CardDescription className="mt-1 max-w-xs">
              Tasks will appear here once chains and their milestones are created.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            Task management coming in Phase 2
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
