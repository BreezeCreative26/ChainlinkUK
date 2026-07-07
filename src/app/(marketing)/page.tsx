import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Link2, Shield, Clock, Users } from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "Full chain visibility",
    description:
      "See every property in your chain — from first-time buyer to top of chain — in one place. No more chasing solicitors for updates.",
  },
  {
    icon: Shield,
    title: "Role-based access",
    description:
      "Agents, conveyancers, buyers and sellers each see exactly what they need. Sensitive legal documents stay private by default.",
  },
  {
    icon: Clock,
    title: "Milestone tracking",
    description:
      "Offer, memorandum of sale, searches, exchange, completion — every milestone logged with a timestamp and owner.",
  },
  {
    icon: Users,
    title: "Multi-party orchestration",
    description:
      "Invite all parties via a secure link. Everyone stays aligned with real-time task notifications — without endless email threads.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-accent/30 to-background py-24 md:py-32">
        <div className="container flex flex-col items-center gap-6 text-center">
          <Badge variant="brand" className="px-3 py-1 text-xs font-medium">
            Foundation scaffold — not yet connected to live data
          </Badge>

          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Property chain tracking that{" "}
            <span className="text-primary">actually works</span>
          </h1>

          <p className="max-w-xl text-lg text-muted-foreground">
            ChainLink gives UK estate agents and conveyancers a single workspace
            to track every transaction in their chains — from offer to
            completion.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/login">
                Get started free
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">View demo dashboard</Link>
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            No credit card required &middot; FCA-aware data handling &middot;
            UK-based infrastructure
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-semibold">
              Everything a chain needs
            </h2>
            <p className="mt-2 text-muted-foreground">
              Built specifically for UK residential conveyancing workflows.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-border/60">
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-accent">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-accent/20 py-20">
        <div className="container flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl font-semibold">
            Ready to stop chasing updates?
          </h2>
          <p className="max-w-md text-muted-foreground">
            Join estate agents and conveyancers already using ChainLink to
            reduce transaction fall-through.
          </p>
          <Button size="lg" asChild>
            <Link href="/login">
              Start tracking your chains
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
