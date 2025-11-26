"use client";

import { Code2, Zap, Database, Globe, Shield, TrendingUp } from "lucide-react";

export function TechnicalSpecs() {
  const specs = [
    {
      category: "Compute",
      icon: <Zap className="h-5 w-5" />,
      color: "from-orange-500 to-orange-600",
      items: [
        { label: "Runtime", value: "Cloudflare Workers", badge: "Serverless" },
        { label: "CPU Time", value: "50ms/request", badge: "Edge" },
        { label: "Memory", value: "128MB", badge: "Auto-scale" },
        { label: "Cold Start", value: "~0ms", badge: "Instant" },
      ],
    },
    {
      category: "AI & ML",
      icon: <Code2 className="h-5 w-5" />,
      color: "from-green-500 to-green-600",
      items: [
        { label: "Model", value: "Llama-3-8b-instruct", badge: "8B params" },
        { label: "Inference", value: "Workers AI", badge: "On-demand" },
        { label: "Context", value: "8K tokens", badge: "Extended" },
        { label: "Latency", value: "~890ms", badge: "Edge AI" },
      ],
    },
    {
      category: "Storage",
      icon: <Database className="h-5 w-5" />,
      color: "from-cyan-500 to-cyan-600",
      items: [
        { label: "Type", value: "Cloudflare KV", badge: "Global" },
        { label: "Read Speed", value: "<10ms", badge: "Edge cache" },
        { label: "Consistency", value: "Eventual", badge: "60s" },
        { label: "Capacity", value: "1GB", badge: "Per account" },
      ],
    },
    {
      category: "Real-time",
      icon: <Globe className="h-5 w-5" />,
      color: "from-purple-500 to-purple-600",
      items: [
        { label: "Protocol", value: "WebSocket", badge: "Bidirectional" },
        { label: "Backend", value: "Durable Objects", badge: "Stateful" },
        { label: "Connections", value: "Unlimited", badge: "Per DO" },
        { label: "Latency", value: "<50ms", badge: "Global" },
      ],
    },
    {
      category: "Automation",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "from-blue-500 to-blue-600",
      items: [
        { label: "Scheduler", value: "Cron Triggers", badge: "Native" },
        { label: "Interval", value: "*/5 * * * *", badge: "5 minutes" },
        {
          label: "Jobs",
          value: "News scraping, Price updates",
          badge: "Parallel",
        },
        { label: "Reliability", value: "99.99%", badge: "Guaranteed" },
      ],
    },
    {
      category: "Security",
      icon: <Shield className="h-5 w-5" />,
      color: "from-pink-500 to-pink-600",
      items: [
        { label: "DDoS", value: "Automatic mitigation", badge: "L3/L4/L7" },
        { label: "SSL/TLS", value: "End-to-end encryption", badge: "TLS 1.3" },
        { label: "WAF", value: "Enabled", badge: "Cloudflare" },
        { label: "Rate Limiting", value: "Configurable", badge: "Per route" },
      ],
    },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-xl border border-border/50 rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          Technical Specifications
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Powered by Cloudflare's serverless infrastructure
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specs.map((spec, idx) => (
          <div key={idx} className="space-y-3">
            {/* Category Header */}
            <div className="flex items-center gap-2 pb-2 border-b border-border/50">
              <div
                className={`h-8 w-8 rounded-lg bg-gradient-to-br ${spec.color} flex items-center justify-center`}
              >
                {spec.icon}
              </div>
              <h4 className="font-semibold text-sm">{spec.category}</h4>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {spec.items.map((item, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-background/80 to-background/60 border border-border/40 rounded-lg p-3 hover:border-border/60 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-xs text-muted-foreground font-medium">
                      {item.label}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full bg-gradient-to-r ${spec.color} bg-opacity-10 font-semibold whitespace-nowrap`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <div className="text-sm font-semibold font-mono">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-background/60 to-background/40 border border-border/30 rounded-lg p-4 text-center">
          <div className="text-xl font-bold text-primary font-mono">310+</div>
          <div className="text-xs text-muted-foreground mt-1">
            Edge Locations
          </div>
        </div>
        <div className="bg-gradient-to-br from-background/60 to-background/40 border border-border/30 rounded-lg p-4 text-center">
          <div className="text-xl font-bold text-primary font-mono">100+</div>
          <div className="text-xs text-muted-foreground mt-1">Countries</div>
        </div>
        <div className="bg-gradient-to-br from-background/60 to-background/40 border border-border/30 rounded-lg p-4 text-center">
          <div className="text-xl font-bold text-primary font-mono">0ms</div>
          <div className="text-xs text-muted-foreground mt-1">Cold Start</div>
        </div>
        <div className="bg-gradient-to-br from-background/60 to-background/40 border border-border/30 rounded-lg p-4 text-center">
          <div className="text-xl font-bold text-primary font-mono">∞</div>
          <div className="text-xs text-muted-foreground mt-1">Auto Scale</div>
        </div>
      </div>
    </div>
  );
}
