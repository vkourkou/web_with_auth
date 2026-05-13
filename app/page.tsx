import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">MyApp</span>
          <nav className="flex items-center gap-4">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/login" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              Sign in
            </Link>
            <Link href="/login" className={cn(buttonVariants({ size: "sm" }))}>
              Get started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-background to-muted/40">
        <span className="inline-block mb-4 rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Template · Next.js + Tailwind + shadcn/ui
        </span>
        <h1 className="text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
          Build something great,{" "}
          <span className="text-primary">faster than ever.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-xl">
          A clean, ready-to-extend starter with authentication, a landing page,
          and a protected dashboard — all wired up and waiting for your idea.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/login" className={cn(buttonVariants({ size: "lg" }))}>
            Get started for free
          </Link>
          <Link href="#features" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            Learn more
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-muted/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Everything you need</h2>
          <p className="text-center text-muted-foreground mb-14">
            A solid foundation so you can focus on what makes your product unique.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border bg-background p-6 shadow-sm">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="pricing" className="py-24 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-muted-foreground mb-8">
          Sign in and try the dashboard — it takes five seconds.
        </p>
        <Link href="/login" className={cn(buttonVariants({ size: "lg" }))}>
          Sign in now
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} MyApp. Built with Next.js & shadcn/ui.
      </footer>
    </div>
  );
}

const FEATURES = [
  {
    icon: "🔐",
    title: "Authentication",
    description:
      "JWT-based auth with httpOnly cookies. Swap in a real database whenever you're ready.",
  },
  {
    icon: "🛡️",
    title: "Route protection",
    description:
      "Next.js middleware guards every protected route on the server — no client-side hacks.",
  },
  {
    icon: "🎨",
    title: "Beautiful UI",
    description:
      "Built with Tailwind CSS and shadcn/ui components. Accessible, responsive, and easy to customise.",
  },
];
