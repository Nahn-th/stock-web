"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Cpu } from "lucide-react"
import { useState, useEffect } from "react"

export function DashboardHeader() {
  const [isConnected, setIsConnected] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Simulate heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date())
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="h-14 border-b border-border bg-card/50 px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-medium text-muted-foreground">Market Intelligence Console</h1>
        <div className="h-4 w-[1px] bg-border" />
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1.5 bg-background/50 font-mono text-xs">
            <div className={`h-2 w-2 rounded-full ${isConnected ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
            {isConnected ? "SOCKET CONNECTED" : "DISCONNECTED"}
          </Badge>
          <Badge variant="outline" className="gap-1.5 bg-background/50 font-mono text-xs hidden md:flex">
            <Cpu className="h-3 w-3 text-purple-400" />
            WORKERS AI: ACTIVE
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-mono hidden sm:inline-block">
          LAST SYNC: {lastUpdated.toLocaleTimeString()}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => setLastUpdated(new Date())}
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </Button>
      </div>
    </header>
  )
}
