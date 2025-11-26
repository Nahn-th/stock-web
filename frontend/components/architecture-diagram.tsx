"use client"

import { Cloud, Database, Zap, MessageSquare, Clock, Server, Globe, Cpu } from "lucide-react"
import { useState } from "react"

export function ArchitectureDiagram() {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null)

    const services = [
        {
            id: "workers",
            name: "Cloudflare Workers",
            icon: <Zap className="h-5 w-5" />,
            color: "from-orange-500 to-orange-600",
            description: "Serverless compute at the edge",
            features: ["Edge computing", "Auto-scaling", "Zero cold starts"]
        },
        {
            id: "cron",
            name: "Cron Triggers",
            icon: <Clock className="h-5 w-5" />,
            color: "from-blue-500 to-blue-600",
            description: "Scheduled jobs every 5 minutes",
            features: ["News scraping", "Price updates", "Market analysis"]
        },
        {
            id: "websocket",
            name: "WebSocket (Durable Objects)",
            icon: <MessageSquare className="h-5 w-5" />,
            color: "from-purple-500 to-purple-600",
            description: "Real-time bidirectional communication",
            features: ["Live chat", "Instant updates", "Persistent connections"]
        },
        {
            id: "ai",
            name: "Workers AI",
            icon: <Cpu className="h-5 w-5" />,
            color: "from-green-500 to-green-600",
            description: "On-demand AI inference",
            features: ["Llama-3-8b", "Sentiment analysis", "Market insights"]
        },
        {
            id: "kv",
            name: "KV Storage",
            icon: <Database className="h-5 w-5" />,
            color: "from-cyan-500 to-cyan-600",
            description: "Global key-value storage",
            features: ["News cache", "Price history", "User sessions"]
        },
        {
            id: "cdn",
            name: "Cloudflare CDN",
            icon: <Globe className="h-5 w-5" />,
            color: "from-pink-500 to-pink-600",
            description: "Global content delivery",
            features: ["Static assets", "Edge caching", "DDoS protection"]
        }
    ]

    return (
        <div className="w-full bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-xl border border-border/50 rounded-xl p-8">
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center border border-orange-500/30">
                        <Cloud className="h-6 w-6 text-orange-400" />
                    </div>
                    Cloudflare Serverless Architecture
                </h2>
                <p className="text-sm text-muted-foreground">
                    Distributed edge computing with real-time AI and data processing
                </p>
            </div>

            {/* Architecture Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="group relative bg-gradient-to-br from-background/80 to-background/60 border border-border/50 rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer overflow-hidden"
                        onMouseEnter={() => setHoveredNode(service.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                    >
                        {/* Gradient overlay on hover */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${service.color} opacity-5`} />

                        {/* Glow effect */}
                        <div className={`absolute -inset-[1px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10 bg-gradient-to-br ${service.color}`} style={{ opacity: hoveredNode === service.id ? 0.2 : 0 }} />

                        <div className="relative z-10">
                            {/* Icon & Title */}
                            <div className="flex items-start gap-3 mb-3">
                                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110`}>
                                    {service.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-sm leading-tight">{service.name}</h3>
                                    <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-1.5 mt-4">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${service.color}`} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Data Flow Diagram */}
            <div className="bg-gradient-to-br from-background/60 to-background/40 border border-border/30 rounded-xl p-6">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <Server className="h-4 w-4 text-primary" />
                    System Data Flow
                </h3>
                <div className="flex flex-col gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 font-mono bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-lg border border-orange-500/30">
                            <Clock className="h-3 w-3" />
                            Cron Trigger
                        </div>
                        <span>→</span>
                        <span className="bg-muted/50 px-2 py-1 rounded">Scrape news & prices</span>
                        <span>→</span>
                        <div className="flex items-center gap-2 font-mono bg-cyan-500/10 text-cyan-400 px-3 py-1.5 rounded-lg border border-cyan-500/30">
                            <Database className="h-3 w-3" />
                            Store in KV
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 font-mono bg-purple-500/10 text-purple-400 px-3 py-1.5 rounded-lg border border-purple-500/30">
                            <MessageSquare className="h-3 w-3" />
                            User Query
                        </div>
                        <span>→</span>
                        <div className="flex items-center gap-2 font-mono bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-lg border border-orange-500/30">
                            <Zap className="h-3 w-3" />
                            Worker
                        </div>
                        <span>→</span>
                        <div className="flex items-center gap-2 font-mono bg-green-500/10 text-green-400 px-3 py-1.5 rounded-lg border border-green-500/30">
                            <Cpu className="h-3 w-3" />
                            AI Analysis
                        </div>
                        <span>→</span>
                        <span className="bg-muted/50 px-2 py-1 rounded">Response</span>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/30 rounded-lg p-4">
                    <div className="text-2xl font-bold text-orange-400 font-mono">~0ms</div>
                    <div className="text-xs text-muted-foreground mt-1">Cold Start</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/30 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-400 font-mono">5min</div>
                    <div className="text-xs text-muted-foreground mt-1">Cron Interval</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/30 rounded-lg p-4">
                    <div className="text-2xl font-bold text-purple-400 font-mono">Real-time</div>
                    <div className="text-xs text-muted-foreground mt-1">WebSocket</div>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/30 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-400 font-mono">310+</div>
                    <div className="text-xs text-muted-foreground mt-1">Edge Locations</div>
                </div>
            </div>
        </div>
    )
}
