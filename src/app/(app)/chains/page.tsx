import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Link2 } from "lucide-react";

export const metadata: Metadata = { title: "Chains" };

export default function ChainsPage() {
  return (
    <div>
      <PageHeader
        heading="Chains"
        subheading="All property chains you are managing or participating in."
      >
        <Button size="sm" disabled>
          <Plus size={14} />
          New Chain
        </Button>
      </PageHeader>

      {/* Empty state */}
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent">
            <Link2 size={22} className="text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">No chains yet</CardTitle>
            <CardDescription className="mt-1 max-w-xs">
              Create your first chain to start tracking a residential property
              transaction from offer to completion.
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs">
            Chain creation coming in Phase 1
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
