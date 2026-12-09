
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function NewsletterSection() {
  return (
    <section id="newsletter-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-orange-50">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-white/80 backdrop-blur-sm border-green-200 shadow-xl rounded-2xl overflow-hidden">
          <CardContent className="p-12 text-center">
            <div className="mb-8">
              <Mail className="h-16 w-16 text-green-600 mx-auto mb-6 float-3d" />
              <h2 className="text-3xl font-light text-slate-800 mb-4">Join the VOYCE Letter</h2>
              <p className="text-xl text-slate-600">Reflections on wellbeing and emotional awareness</p>
              <p className="text-sm text-slate-500 mt-2">You will complete sign-up on our mailing-list provider, not on this page.</p>
            </div>
            
            <div className="flex justify-center">
              <Button asChild className="min-h-11 rounded-xl px-8">
                <a href="https://mailchi.mp/7027ec706d26/on-a-purpose" target="_blank" rel="noopener noreferrer">
                  Continue to sign-up
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
