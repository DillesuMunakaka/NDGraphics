import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center flex flex-col gap-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Welcome to <span className="text-primary">Jules Demo</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          This is a demonstration of a Next.js application built from scratch,
          featuring Shadcn/UI components and Tailwind CSS.
        </p>
        <div className="flex gap-4">
          <Button>Get Started</Button>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>
    </main>
  );
}
