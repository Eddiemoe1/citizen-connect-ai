import { AIChatInterface } from "@/components/AIChatInterface";
import { Button } from "@/components/ui/button";
import { ArrowRight, Twitter, Hash } from "lucide-react";

export function CitizenSection() {
  return (
    <section id="citizens" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            For Citizens
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Your Voice,{" "}
            <span className="text-gradient-accent">Your Power</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Share your concerns, ideas, and feedback directly with your leaders. 
            Talk to our AI assistant or use your preferred communication channel.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Chat Interface */}
          <div className="order-2 lg:order-1">
            <AIChatInterface />
          </div>

          {/* Info */}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="bg-card rounded-2xl p-6 shadow-soft border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">How It Works</h3>
              <div className="space-y-4">
                {[
                  { step: "1", title: "Share Your Feedback", desc: "Type, speak, or text your concerns in any language" },
                  { step: "2", title: "AI Processes & Categorizes", desc: "Our AI understands context and routes to right department" },
                  { step: "3", title: "Leaders Take Action", desc: "Your feedback informs resource allocation decisions" },
                  { step: "4", title: "Get Updates", desc: "Track how your feedback is being addressed" },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Twitter Integration */}
            <div className="bg-gradient-to-br from-[#1DA1F2]/10 to-[#1DA1F2]/5 rounded-2xl p-6 border border-[#1DA1F2]/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#1DA1F2] flex items-center justify-center">
                  <Twitter className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Tweet Your Feedback</h3>
                  <p className="text-sm text-muted-foreground">Use X (Twitter) with our hashtag</p>
                </div>
              </div>
              <div className="bg-card rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 text-lg font-mono">
                  <Hash className="w-5 h-5 text-[#1DA1F2]" />
                  <span className="text-foreground font-bold">SautiYetu</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Example: "Need better roads in Kibera #SautiYetu @GovKenya"
                </p>
              </div>
              <Button variant="outline" className="w-full border-[#1DA1F2] text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-primary-foreground">
                Learn More About Twitter Integration
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
