
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImmersionTools from "@/components/ImmersionTools";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { hapticFeedback } from "@/utils/hapticFeedback";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import BreathWidget from "@/components/engagement/BreathWidget";

export default function ToolsPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

  useEffect(() => {
    const buttons = [...(sectionRef.current?.querySelectorAll('button, a') ?? [])];
    const onClick = () => hapticFeedback.onClick();
    const onHover = () => hapticFeedback.onHover();
    buttons.forEach((button) => {
      button.addEventListener('click', onClick);
      button.addEventListener('mouseenter', onHover);
    });
    return () => buttons.forEach((button) => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('mouseenter', onHover);
    });
  }, []);

  useEffect(() => {
    if (hash !== "#breathing-pause") return;
    const timer = window.setTimeout(() => {
      document.getElementById("breathing-pause")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <SEOHead 
        title="Mental Health Tools"
        description="Practical mental health tools including breathing exercises, meditation guides, mood trackers, and mindfulness resources for daily emotional wellbeing."
        keywords="mental health tools, meditation, breathing exercises, mood tracking, mindfulness resources, VOYCE tools"
      />
      <div className="min-h-screen flex flex-col bg-background" ref={sectionRef}>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow">
          <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <Button asChild variant="ghost" className="mb-8 h-11 text-foreground hover:bg-card">
                <Link to="/">
                  <ArrowLeft className="mr-2 h-5 w-5" aria-hidden="true" />
                  Back to Home
                </Link>
              </Button>

              <div className="mx-auto max-w-3xl text-center">
                <h1 className="font-display text-4xl tracking-tight sm:text-5xl">A small pause for right now</h1>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Start with one minute of breathing. You can stop at any time. Longer text-guided practices are optional
                  and are not therapy, diagnosis, or crisis support.
                </p>
              </div>

              <div className="mx-auto mt-10 max-w-2xl">
                <BreathWidget />
              </div>

              <details className="mt-14 border-t border-border pt-7">
                <summary className="min-h-11 cursor-pointer py-3 font-medium text-foreground">
                  Explore longer guided practices
                </summary>
                <div className="pt-5">
                  <p className="mb-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    These are solo written guides. VOYCE does not provide an AI counsellor, peer community, trauma
                    simulator, or clinical treatment here. Skip or stop any practice that does not feel right.
                  </p>
                  <ImmersionTools />
                </div>
              </details>
            </div>
          </section>
        </main>
      <Footer />
    </div>
    </>
  );
}
