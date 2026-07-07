import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Clock, CheckCircle2, AlertCircle } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

const stats = [
  { label: "Active Chains", value: "—", icon: TrendingUp, description: "Placeholder" },
  { label: "Pending Tasks", value: "—", icon: Clock, description: "Placeholder" },
  { label: "Completed This Month", value: "—", icon: CheckCircle2, description: "Placeholder" },
  { label: "Needs Attention", value: "—", icon: AlertCircle, description: "Placeholder" },
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        heading="Dashboard"
        subheading="Overview of your active chains and tasks."
      >
        <Button size="sm" disabled>
          <Plus size={14} />
          New Chain
        </Button>
      </PageHeader>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon size={16} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Placeholder content */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Chains</CardTitle>
            <CardDescription>Your most recently active chains.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <Badge variant="outline">No data yet</Badge>
              <p className="text-sm text-muted-foreground">
                Chains will appear here once the data model is connected.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Upcoming Tasks</CardTitle>
            <CardDescription>Tasks due soon across all chains.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <Badge variant="outline">No data yet</Badge>
              <p className="text-sm text-muted-foreground">
                Tasks will appear here once the data model is connected.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
