import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Chain" };

interface ChainPageProps {
  params: { id: string };
}

export default function ChainPage({ params }: ChainPageProps) {
  return (
    <div>
      <PageHeader
        heading="Chain Workspace"
        subheading={
          <span>
            Chain ID:{" "}
            <span className="chain-id">{params.id.toUpperCase()}</span>
          </span>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Milestones</CardTitle>
            <CardDescription>
              Key stages in this property transaction.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <Badge variant="outline">No data yet</Badge>
              <p className="text-sm text-muted-foreground">
                Milestones will be loaded once the data model is connected.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Participants</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Party invites coming in Phase 1.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Document uploads coming in Phase 2.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
