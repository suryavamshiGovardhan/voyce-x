
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { PracticeModal } from "./PracticeModal";
import { immersionToolsData } from "@/data/immersionToolsData";

const PRACTICE_PRESENTATION: Record<string, { title: string; description: string }> = {
  "ego-death-meditations": { title: "Observe thoughts", description: "A written meditation guide. No special state is promised; pause or stop whenever you want." },
  "shadow-work-journal": { title: "Notice a pattern", description: "A solo reflection guide. No AI reads or responds to your writing here." },
  "trauma-simulators": { title: "Notice stress states", description: "A text guide only. This page does not simulate trauma, ADHD, or PTSD." },
  "somatic-healing-library": { title: "Body awareness pause", description: "A gentle prompt to notice body sensations. It is not a treatment." },
  "inner-child-rescue": { title: "Past-self reflection", description: "An optional reflection. Skip any step that does not feel right." },
  "anonymous-truth-circle": { title: "Private truth-telling", description: "A solo guide, not an anonymous group or peer-support community." },
  "neural-rewiring-lab": { title: "Habit reflection", description: "A written exercise about routines; it does not reprogram your brain." },
  "love-without-ego": { title: "Relationship reflection", description: "Optional prompts for noticing what matters to you in relationships." },
  "witness-training": { title: "Observe thoughts", description: "Practice noticing thoughts without needing to change them." },
};

export default function ImmersionTools() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const activeToolData = immersionToolsData.find((tool) => tool.title === activeTool);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {immersionToolsData.map((tool) => {
          const IconComponent = tool.icon;
          const presentation = PRACTICE_PRESENTATION[tool.id] ?? {
            title: tool.title,
            description: "An optional written practice. Stop at any time.",
          };
          return (
            <Card key={tool.id} className="group h-full border-border bg-card transition-colors hover:border-primary/40">
              <CardContent className="flex h-full flex-col p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-primary/10">
                    <IconComponent className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> Optional
                  </span>
                </div>
                <h3 className="font-display text-xl">{presentation.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{presentation.description}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">
                    {tool.content.instructions.length} written steps
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11"
                    aria-label={`Open guide: ${presentation.title}`}
                    onClick={() => setActiveTool(tool.title)}
                  >
                    Open guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <PracticeModal
        open={activeTool !== null}
        onOpenChange={(o) => { if (!o) setActiveTool(null); }}
        toolTitle={activeTool ?? ""}
        displayTitle={activeToolData ? PRACTICE_PRESENTATION[activeToolData.id]?.title : undefined}
      />
    </div>
  );
}
