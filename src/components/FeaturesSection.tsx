import { 
  MessageSquare, 
  BarChart3, 
  Users, 
  Shield, 
  Smartphone, 
  Twitter,
  Phone,
  Globe,
  Brain,
  Zap
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Multi-Channel Feedback",
    description: "Collect citizen voices through SMS, USSD, web, mobile apps, and social media platforms like X (Twitter) using hashtags.",
    color: "bg-primary",
  },
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Our AI summarizes thousands of feedback entries into actionable insights, understanding multiple languages and sentiments.",
    color: "bg-accent",
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    description: "Leaders get live analytics on community priorities, enabling data-driven decisions for constituency development funds.",
    color: "bg-primary",
  },
  {
    icon: Phone,
    title: "STK Push for All",
    description: "Inclusive access for elderly and non-smartphone users through simple USSD and STK Push technology.",
    color: "bg-accent",
  },
  {
    icon: Twitter,
    title: "Social Media Integration",
    description: "Automatically capture and analyze citizen requests shared with designated hashtags on X (Twitter) and other platforms.",
    color: "bg-primary",
  },
  {
    icon: Shield,
    title: "Secure & Anonymous",
    description: "End-to-end encryption ensures citizen privacy while maintaining data integrity for governance transparency.",
    color: "bg-accent",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Platform Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Bridging the Gap Between{" "}
            <span className="text-gradient-primary">Citizens & Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive solution that transforms unstructured multilingual feedback 
            from diverse channels into clear, actionable intelligence for decision-makers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-500 border border-border hover:border-primary/30 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Integration showcase */}
        <div className="mt-20 bg-gradient-hero rounded-3xl p-8 md:p-12 shadow-glow">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                Integrated with Platforms Citizens Already Use
              </h3>
              <p className="text-primary-foreground/80 text-lg mb-6">
                No app downloads needed. Citizens can share feedback through WhatsApp, 
                X (Twitter) hashtags, SMS, USSD codes, or our web portal.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                {[
                  { icon: Twitter, label: "X/Twitter" },
                  { icon: Smartphone, label: "USSD/SMS" },
                  { icon: Globe, label: "Web Portal" },
                  { icon: Zap, label: "STK Push" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <item.icon className="w-4 h-4 text-primary-foreground" />
                    <span className="text-sm font-medium text-primary-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center animate-float">
                  <Users className="w-20 h-20 text-primary-foreground/80" />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-elevated">
                  <MessageSquare className="w-8 h-8 text-accent-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}












