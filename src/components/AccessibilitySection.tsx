import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Globe, ArrowRight } from "lucide-react";

export function AccessibilitySection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                Inclusive Access
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Every Voice Matters,{" "}
                <span className="text-gradient-primary">Every Device Works</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We believe governance should be accessible to everyone. Whether you're 
                tech-savvy or prefer traditional communication, your voice will be heard.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Phone,
                    title: "STK Push & USSD",
                    description: "Simple menu-based feedback collection that works on any phone, perfect for elderly citizens and rural areas without smartphones.",
                  },
                  {
                    icon: MessageSquare,
                    title: "SMS Integration",
                    description: "Send your concerns via simple text messages. Our AI processes and categorizes feedback in any local language.",
                  },
                  {
                    icon: Globe,
                    title: "Multilingual Support",
                    description: "Submit feedback in Swahili, English, Kikuyu, Luo, or any local dialect. AI translates and preserves meaning.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 p-4 bg-card rounded-xl border border-border/50 shadow-soft">
                    <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="default" size="lg">
                Learn About Accessibility
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="bg-gradient-hero rounded-3xl p-8 shadow-glow">
                {/* Phone mockup */}
                <div className="bg-foreground/10 backdrop-blur-sm rounded-3xl p-4 max-w-xs mx-auto border border-primary-foreground/20">
                  <div className="bg-primary-foreground rounded-2xl overflow-hidden">
                    {/* Screen */}
                    <div className="bg-gradient-to-b from-primary to-primary/90 p-4 text-center">
                      <p className="text-primary-foreground text-sm font-bold mb-2">M-PESA</p>
                      <p className="text-primary-foreground/80 text-xs">Lipa na M-Pesa</p>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="text-center mb-4">
                        <p className="text-sm font-bold text-foreground">USSD Menu</p>
                        <p className="text-xs text-muted-foreground">*384*SAUTI#</p>
                      </div>
                      {[
                        "1. Submit Feedback",
                        "2. Report Issue",
                        "3. Track My Reports",
                        "4. Contact Leader",
                      ].map((option, index) => (
                        <div key={index} className="bg-muted rounded-lg p-2 text-sm text-foreground">
                          {option}
                        </div>
                      ))}
                      <p className="text-xs text-muted-foreground text-center mt-4">
                        Reply with number to select
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-accent/20 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
