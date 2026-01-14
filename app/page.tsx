import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:bg-card/80 hover:border-border">
      <CardHeader>
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary/20">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="text-primary">⚡</span> DSA Visualizer
          </div>
          <nav className="flex gap-4">
            <Link
              href="https://github.com"
              target="_blank"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>

          <div className="container px-4 md:px-6 mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Master Algorithms <br className="hidden sm:inline" />
                <span className="bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                  Visually & Intuitively
                </span>
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Stop memorizing code. Start understanding patterns. Interactive
                visualizations and step-by-step walkthroughs for every major
                algorithm.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/visualizer">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base rounded-full shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all"
                >
                  Start Visualizing
                </Button>
              </Link>
              <Link href="https://github.com" target="_blank">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base rounded-full hover:bg-muted/50"
                >
                  View on GitHub
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container px-4 md:px-6 mx-auto py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-3">
            <FeatureCard
              title="Interactive Visuals"
              description="Watch algorithms execute step-by-step. See exactly how variables change and pointers move in real-time."
              icon={<span className="text-2xl">👁️</span>}
            />
            <FeatureCard
              title="Pattern Recognition"
              description="Don't just solve problems. Learn the underlying patterns like Two Pointers, Sliding Window, and Hashing."
              icon={<span className="text-2xl">🧠</span>}
            />
            <FeatureCard
              title="Code Walkthroughs"
              description="Clean, highlighted code snippets that sync perfectly with the visualization for maximum retention."
              icon={<span className="text-2xl">💻</span>}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4 md:px-6 mx-auto">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built with ❤️ for the community.
          </p>
        </div>
      </footer>
    </div>
  );
}
