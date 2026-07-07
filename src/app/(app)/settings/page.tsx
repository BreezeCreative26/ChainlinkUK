import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Settings" };

const sections = [
  {
    title: "Profile",
    description: "Your personal account details and preferences.",
  },
  {
    title: "Business Workspace",
    description: "Organisation name, branding, and team members.",
  },
  {
    title: "Notifications",
    description: "Email and in-app notification preferences.",
  },
  {
    title: "Billing",
    description: "Subscription plan and payment details.",
  },
];

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        heading="Settings"
        subheading="Manage your account and workspace preferences."
      />

      <div className="space-y-4 max-w-2xl">
        {sections.map((section) => (
          <Card key={section.title} className="opacity-60">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{section.title}</CardTitle>
                <Badge variant="outline" className="text-xs">
                  Coming soon
                </Badge>
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This section will be available once auth and the data model are
                connected.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
