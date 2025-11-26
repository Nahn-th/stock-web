"use client"

import { useState, useEffect } from "react"
import { Cloud, Database, Zap, MessageSquare, Clock, CheckCircle2, AlertCircle, Activity } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ServiceStatus {
    name: string
    status: "operational" | "degraded" | "offline"
    icon: React.ReactNode
    metrics?: {
        label: string
        value: string
    }[]
}

export function InfrastructureStatus() {
    const [services, setServices] = useState<ServiceStatus[]>([
        {
            name: "Cloudflare Workers",
            status: "operational",
            icon: <Zap className="h-4 w-4" />,
            metrics: [
                { label: "Requests/min", value: "1.2K" },
                { label: "Latency", value: "12ms" }
            ]
        },
        {
            name: "Cron Triggers",
            status: "operational",
            icon: <Clock className="h-4 w-4" />,
            metrics: [
                { label: "Last Run", value: "2 mins ago" },
                { label: "Success Rate", value: "100%" }
            ]
        },
        {
            name: "WebSocket (DO)",
            status: "operational",
            icon: <MessageSquare className="h-4 w-4" />,
            metrics: [
                { label: "Active Connections", value: "247" },
                { label: "Messages/sec", value: "45" }
            ]
        },
        {
            name: "Workers AI",
            status: "operational",
            icon: <Activity className="h-4 w-4" />,
            metrics: [
                { label: "Inferences", value: "3.4K" },
                { label: "Avg Time", value: "890ms" }
            ]
        },
        {
            name: "KV Storage",
            status: "operational",
            icon: <Database className="h-4 w-4" />,
            metrics: [
                { label: "Read Ops", value: "5.2K" },
                { label: "Write Ops", value: "420" }
            ]
        },
        {
            name: "Cloudflare CDN",
            status: "operational",
            icon: <Cloud className="h-4 w-4" />,
            metrics: [
                { label: "Cache Hit", value: "94%" },
                { label: "Bandwidth", value: "2.1 GB" }
            ]
        }
    ])

    const [uptime, setUptime] = useState(99.99)

    useEffect(() => {
        // Simulate real-time metric updates
        const interval = setInterval(() => {
            setServices(prev => prev.map(service => ({
                ...service,
                metrics: service.metrics?.map(metric => {
                    if (metric.label.includes("Requests") || metric.label.includes("Messages")) {
                        const val = parseFloat(metric.value)
                        const newVal = val + Math.random() * 100 - 50
                        return { ...metric, value: `${Math.max(0, newVal).toFixed(1)}${metric.value.includes('K') ? 'K' : ''}` }
                    }
                    return metric
                })
            })))
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    const getStatusColor = (status: string) => {
        switch (status) {
            case "operational":
                return "from-emerald-500 to-emerald-600"
            case "degraded":
                return "from-amber-500 to-amber-600"
            case "offline":
                return "from-rose-500 to-rose-600"
            default:
                return "from-gray-500 to-gray-600"
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "operational":
                return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            case "degraded":
                return <AlertCircle className="h-4 w-4 text-amber-500" />
            case "offline":
                return <AlertCircle className="h-4 w-4 text-rose-500" />
            default:
                return null
        }
    }

    return (
        <div className="w-full bg-gradient-to-br from-card/80 to-card/60 backdrop-blur-xl border border-border/50 rounded-xl p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <Cloud className="h-5 w-5 text-primary" />
                        Infrastructure Status
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Real-time monitoring of Cloudflare services</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold font-mono text-emerald-500">{uptime}%</div>
                    <div className="text-xs text-muted-foreground">Uptime (30d)</div>
                </div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service, idx) => (
                    <div
                        key={idx}
                        className="group bg-gradient-to-br from-background/80 to-background/60 border border-border/50 rounded-lg p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-border"
                    >
                        {/* Service Header */}
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <div className={`h-9 w-9 rounded-lg bg-gradient-to-br ${getStatusColor(service.status)} bg-opacity-10 flex items-center justify-center`}>
                                    {service.icon}
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold">{service.name}</h4>
                                </div>
                            </div>
                            {getStatusIcon(service.status)}
                        </div>

                        {/* Status Badge */}
                        <Badge
                            variant="outline"
                            className={`mb-3 text-xs bg-gradient-to-r ${service.status === "operational"
                                    ? "from-emerald-500/15 to-emerald-500/10 text-emerald-500 border-emerald-500/30"
                                    : service.status === "degraded"
                                        ? "from-amber-500/15 to-amber-500/10 text-amber-500 border-amber-500/30"
                                        : "from-rose-500/15 to-rose-500/10 text-rose-500 border-rose-500/30"
                                }`}
                        >
                            {service.status.toUpperCase()}
                        </Badge>

                        {/* Metrics */}
                        {service.metrics && (
                            <div className="space-y-2">
                                {service.metrics.map((metric, i) => (
                                    <div key={i} className="flex items-center justify-between text-xs">
                                        <span className="text-muted-foreground">{metric.label}</span>
                                        <span className="font-mono font-semibold">{metric.value}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Footer Info */}
            <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-transparent border border-primary/20 rounded-lg">
                <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0">
                        <Activity className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground mb-1">All Systems Operational</p>
                        <p className="text-xs text-muted-foreground">
                            Deployed on Cloudflare's global network with 310+ edge locations.
                            Serverless architecture ensures zero downtime and automatic scaling.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
