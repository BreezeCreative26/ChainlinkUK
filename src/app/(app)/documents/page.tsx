import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

export const metadata: Metadata = { title: "Documents" };

export default function DocumentsPage() {
  return (
    <div>
      <PageHeader
        heading="Documents"
        subheading="All documents across your chains."
      />

      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent">
            <FileText size={22} className="text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">No documents yet</CardTitle>
            <CardDescription className="mt-1 max-w-xs">
              Documents will appear here once Supabase Storage is connected and
              chains are created.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            Document management coming in Phase 2
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
