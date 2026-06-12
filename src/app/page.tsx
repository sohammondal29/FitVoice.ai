import TerminalOverlay from "@/components/TerminalOverlay";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  Dumbbell,
  Salad,
  Mic,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative z-10 pt-0 py-8 flex-grow">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            {/* LEFT SIDE */}
            <div className="lg:col-span-7 space-y-6 -mt-18">
              {/* BADGE */}
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-semibold">
                ⚡ AI Powered Fitness Coach
              </div>

              {/* HEADING */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="text-foreground">Talk.</span>{" "}
                <span className="text-primary">Train.</span>{" "}
                <span className="text-foreground">Transform.</span>
              </h1>

              {/* SEPARATOR */}
              <div className="h-px w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50" />

              {/* DESCRIPTION */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                Talk to your AI coach and receive customized workouts, meal plans, and fitness guidance designed around your goals.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                  size="lg"
                  asChild
                  className="bg-primary text-primary-foreground px-8 py-6 text-lg font-semibold shadow-[0_0_30px_rgba(0,255,255,0.35)]"
                >
                  <Link href="/generate-program">
                    Build Your Program
                    <ArrowRightIcon className="ml-2 size-5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:col-span-5 relative">
              {/* CORNERS */}
              <div className="absolute -inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-border" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-border" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-border" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-border" />
              </div>

              <div className="relative aspect-square max-w-sm mx-auto scale-90">
                {/* GLOW EFFECT */}
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />

                <div className="relative overflow-hidden rounded-xl border border-primary/20 bg-cyber-black">
                  <img
                    src="/hero-ai3.png"
                    alt="AI Fitness Coach"
                    className="size-full object-cover object-center"
                  />

                  {/* SCAN LINE */}
                  <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,transparent_calc(50%-1px),var(--cyber-glow-primary)_50%,transparent_calc(50%+1px),transparent_100%)] bg-[length:100%_8px] animate-scanline pointer-events-none" />

                  {/* HUD OVERLAY */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/3 left-1/3 w-1/3 h-1/3 border border-primary/40 rounded-full" />

                    <div className="absolute top-1/2 left-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-1/2 right-0 w-1/4 h-px bg-primary/50" />
                    <div className="absolute top-0 left-1/2 h-1/4 w-px bg-primary/50" />
                    <div className="absolute bottom-0 left-1/2 h-1/4 w-px bg-primary/50" />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                </div>

                <TerminalOverlay />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-16 border-t border-border/50">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
            Why Choose <span className="text-primary">FitVoice.ai{' '}</span>?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <Dumbbell className="size-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                AI Workout Plans
              </h3>
              <p className="text-muted-foreground">
                Personalized workout routines tailored to your goals and
                fitness level.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <Salad className="size-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Smart Nutrition
              </h3>
              <p className="text-muted-foreground">
                AI-generated meal plans and calorie guidance designed for
                optimal results.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <Mic className="size-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Voice Assistant
              </h3>
              <p className="text-muted-foreground">
                Talk naturally with your AI coach and get instant fitness
                recommendations.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
              <TrendingUp className="size-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                Progress Tracking
              </h3>
              <p className="text-muted-foreground">
                Track your improvements and stay motivated with measurable
                progress.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;