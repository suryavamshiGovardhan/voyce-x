
import { Button } from "@/components/ui/button";
import JapaneseIcon from "@/components/JapaneseIcon";
import { Link } from "react-router-dom";

export default function CallToActionSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <JapaneseIcon type="lotus" className="text-green-500 w-16 h-16 mx-auto mb-8 float-3d" />
        <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-12 leading-relaxed">
          Before you heal the world,<br />
          you must hear your own VOYCE
        </h2>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
          <Button asChild size="lg" 
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-12 py-4 rounded-2xl text-lg haptic-btn shadow-lg"
          >
            <Link to="/start-here">Start here — no account</Link>
          </Button>
          <Button asChild size="lg" 
            variant="outline" 
            className="border-orange-400 text-orange-600 hover:bg-orange-50 px-12 py-4 rounded-2xl text-lg haptic-btn"
          >
            <Link to="/contact">Contact VOYCE</Link>
          </Button>
          <Button asChild size="lg" 
            variant="outline" 
            className="border-green-400 text-green-600 hover:bg-green-50 px-12 py-4 rounded-2xl text-lg haptic-btn"
          >
            <Link to="/partners">Explore partnerships</Link>
          </Button>
        </div>
        
        <div className="border-t border-green-200 pt-8">
          <p className="text-slate-500 italic">
            Website built for VOYCE – founded by S. Suryavamshi<br />
            Inspired by rural narratives, brain science, emotional healing, and personal truth
          </p>
        </div>
      </div>
    </section>
  );
}
