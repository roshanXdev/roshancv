import { HeroComponent } from "@/components/ui/experience-hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white" data-testid="page-home">
      <HeroComponent />
    </main>
  );
}
