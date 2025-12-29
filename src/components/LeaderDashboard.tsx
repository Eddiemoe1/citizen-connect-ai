import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  AlertTriangle,
  MapPin,
  BarChart,
  PieChart,
  Activity
} from "lucide-react";

const mockData = {
  totalFeedback: 12847,
  activeTopics: 24,
  satisfactionRate: 78,
  urgentIssues: 12,
};

const topIssues = [
  { category: "Road Infrastructure", count: 3420, percentage: 27, trend: "+12%" },
  { category: "Water Supply", count: 2890, percentage: 22, trend: "+8%" },
  { category: "Healthcare Access", count: 2150, percentage: 17, trend: "+5%" },
  { category: "Education", count: 1980, percentage: 15, trend: "+3%" },
  { category: "Security", count: 1540, percentage: 12, trend: "-2%" },
];

const recentFeedback = [
  { location: "Kibera", message: "Street lights needed on main road", time: "2 min ago", sentiment: "neutral" },
  { location: "Westlands", message: "Thank you for the new clinic", time: "5 min ago", sentiment: "positive" },
  { location: "Mathare", message: "Water shortage persists", time: "8 min ago", sentiment: "negative" },
];

export function LeaderDashboard() {
  return (
    <section id="dashboard" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            For Leaders
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Real-Time Governance{" "}
            <span className="text-gradient-accent">Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Transform thousands of citizen voices into clear, prioritized action items. 
            AI-powered analytics help you allocate resources where they matter most.
          </p>
        </div>

        {/* Dashboard Preview */}
        <div className="bg-card rounded-3xl shadow-elevated border border-border overflow-hidden">
          {/* Dashboard Header */}
          <div className="bg-muted/50 px-6 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-destructive/60"></span>
                <span className="w-3 h-3 rounded-full bg-accent/60"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/60"></span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">Constituency Dashboard</span>
            </div>
            <span className="text-xs text-muted-foreground">Last updated: Just now</span>
          </div>

          <div className="p-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Feedback", value: mockData.totalFeedback.toLocaleString(), icon: MessageSquare, color: "text-primary", bg: "bg-primary/10" },
                { label: "Active Topics", value: mockData.activeTopics, icon: BarChart, color: "text-accent", bg: "bg-accent/10" },
                { label: "Satisfaction Rate", value: `${mockData.satisfactionRate}%`, icon: TrendingUp, color: "text-green-600", bg: "bg-green-500/10" },
                { label: "Urgent Issues", value: mockData.urgentIssues, icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
              ].map((stat) => (
                <div key={stat.label} className="bg-muted/30 rounded-xl p-4 border border-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Top Issues */}
              <div className="lg:col-span-2 bg-muted/30 rounded-xl p-5 border border-border/50">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Priority Issues (AI Summarized)
                  </h3>
                </div>
                <div className="space-y-4">
                  {topIssues.map((issue) => (
                    <div key={issue.category}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-foreground">{issue.category}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground">{issue.count.toLocaleString()} reports</span>
                          <span className={`text-xs font-medium ${issue.trend.startsWith('+') ? 'text-green-600' : 'text-destructive'}`}>
                            {issue.trend}
                          </span>
                        </div>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                          style={{ width: `${issue.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Feed */}
              <div className="bg-muted/30 rounded-xl p-5 border border-border/50">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    <Activity className="w-5 h-5 text-accent" />
                    Live Feedback
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                </div>
                <div className="space-y-3">
                  {recentFeedback.map((item, index) => (
                    <div key={index} className="bg-card rounded-lg p-3 border border-border/30">
                      <div className="flex items-center gap-2 mb-1.5">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground">{item.location}</span>
                        <span className={`ml-auto w-2 h-2 rounded-full ${
                          item.sentiment === 'positive' ? 'bg-green-500' : 
                          item.sentiment === 'negative' ? 'bg-destructive' : 'bg-accent'
                        }`}></span>
                      </div>
                      <p className="text-sm text-foreground line-clamp-2">{item.message}</p>
                      <span className="text-xs text-muted-foreground mt-1 block">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}export default LeaderDashboard;

