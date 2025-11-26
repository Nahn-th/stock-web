"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Cpu, Info } from "lucide-react";
import { useState, useEffect } from "react";
import { SystemInfoModal } from "@/components/system-info-modal";

export function DashboardHeader() {
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate heartbeat
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setLastUpdated(new Date());
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <header className="h-14 border-b border-border/50 bg-gradient-to-r from-card/90 via-card/70 to-card/90 backdrop-blur-xl px-4 flex items-center justify-between relative overflow-hidden">
      {/* Animated gradient background overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-primary/3 animate-pulse pointer-events-none"
        style={{ animationDuration: "4s" }}
      />

      {/* Left side */}
      <div className="relative z-10 flex items-center gap-4">
        <h1 className="text-sm font-semibold text-foreground">
          Market Intelligence Console
        </h1>
        <div className="h-5 w-[1px] bg-gradient-to-b from-transparent via-border to-transparent" />
        <div className="flex items-center gap-2">
          {/* Connection Badge - Enhanced */}
          <Badge
            variant="outline"
            className="gap-2 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border-emerald-500/30 font-mono text-xs px-3 py-1 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-sm hover:shadow-emerald-500/20"
          >
            <div className="relative flex items-center justify-center">
              <div
                className={`h-2 w-2 rounded-full ${isConnected ? "bg-emerald-500" : "bg-red-500"}`}
              />
              {isConnected && (
                <div className="absolute h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              )}
            </div>
            <span className="font-semibold">
              {isConnected ? "SOCKET CONNECTED" : "DISCONNECTED"}
            </span>
          </Badge>

          {/* Workers AI Badge - Enhanced */}
          <Badge
            variant="outline"
            className="gap-2 bg-gradient-to-r from-purple-500/10 to-purple-500/5 border-purple-500/30 font-mono text-xs px-3 py-1 hidden md:flex transition-all duration-300 hover:border-purple-500/50 hover:shadow-sm hover:shadow-purple-500/20"
          >
            <Cpu className="h-3.5 w-3.5 text-purple-400" />
            <span className="font-semibold">WORKERS AI: ACTIVE</span>
          </Badge>
        </div>
      </div>

      {/* Right side */}
      <div className="relative z-10 flex items-center gap-2">
        <span className="text-xs text-muted-foreground font-mono hidden sm:inline-block bg-background/30 px-3 py-1 rounded-lg border border-border/50">
          LAST SYNC: {lastUpdated.toLocaleTimeString()}
        </span>

        {/* System Info Modal Button */}
        <SystemInfoModal />

        <Button
          variant="outline"
          size="icon"
          className={`h-8 w-8 bg-background/50 hover:bg-background/80 border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 ${isRefreshing ? "animate-spin" : ""}`}
          onClick={handleRefresh}
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </Button>
      </div>
    </header>
  );
}
