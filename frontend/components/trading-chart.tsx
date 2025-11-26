"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useState, useEffect } from "react";
import { Loader2, Activity } from "lucide-react";

// Generate initial dummy data
const generateData = (count: number) => {
  const data = [];
  let price = 64000;
  const now = Date.now();

  for (let i = count; i > 0; i--) {
    const change = (Math.random() - 0.48) * 200; // Slight upward trend bias
    price += change;
    data.push({
      time: new Date(now - i * 60000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      price: price,
      volume: Math.floor(Math.random() * 1000),
    });
  }
  return data;
};

export function TradingChart() {
  const [data, setData] = useState<any[]>([]);

  // Initialize data
  useEffect(() => {
    setData(generateData(60));
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const lastPrice = prev[prev.length - 1].price;
        const change = (Math.random() - 0.5) * 150;
        const newPrice = lastPrice + change;
        const newPoint = {
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          price: newPrice,
          volume: Math.floor(Math.random() * 1000),
        };
        return [...prev.slice(1), newPoint];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-background/50 to-background/30">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="text-sm text-muted-foreground font-medium">
            Loading chart data...
          </span>
        </div>
      </div>
    );
  }

  const currentPrice = data[data.length - 1].price;
  const startPrice = data[0].price;
  const isProfit = currentPrice >= startPrice;

  return (
    <div className="w-full h-full p-2 flex flex-col relative">
      {/* Enhanced header with glassmorphism */}
      <div className="absolute top-6 left-6 z-10 backdrop-blur-md bg-card/80 border border-border/50 rounded-xl p-2 shadow-lg">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-sm font-semibold text-muted-foreground">
            BTC/USD - Realtime Cloudflare Stream
          </h3>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
            <Activity className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">
              Live
            </span>
          </div>
        </div>
        <p
          className={`text-3xl font-mono font-bold transition-colors duration-300 ${isProfit ? "text-emerald-500" : "text-rose-500"}`}
        >
          ${currentPrice.toFixed(2)}
        </p>
        <p
          className={`text-xs font-medium mt-1 ${isProfit ? "text-emerald-500/70" : "text-rose-500/70"}`}
        >
          {isProfit ? "+" : ""}
          {(((currentPrice - startPrice) / startPrice) * 100).toFixed(2)}% from
          start
        </p>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            {/* Enhanced gradient with more vibrant colors */}
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={isProfit ? "rgb(16, 185, 129)" : "rgb(244, 63, 94)"}
                stopOpacity={0.4}
              />
              <stop
                offset="50%"
                stopColor={isProfit ? "rgb(16, 185, 129)" : "rgb(244, 63, 94)"}
                stopOpacity={0.15}
              />
              <stop
                offset="95%"
                stopColor={isProfit ? "rgb(16, 185, 129)" : "rgb(244, 63, 94)"}
                stopOpacity={0}
              />
            </linearGradient>

            {/* Glow effect for line */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--color-border)"
            vertical={false}
            opacity={0.3}
            strokeWidth={0.5}
          />

          <XAxis
            dataKey="time"
            stroke="var(--color-muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            minTickGap={30}
            opacity={0.7}
          />

          <YAxis
            domain={["auto", "auto"]}
            orientation="right"
            stroke="var(--color-muted-foreground)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `$${val.toFixed(0)}`}
            opacity={0.7}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(12px)",
              borderColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              fontSize: "12px",
              padding: "12px",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
            }}
            itemStyle={{
              color: isProfit ? "rgb(16, 185, 129)" : "rgb(244, 63, 94)",
              fontWeight: 600,
              fontFamily: "monospace",
            }}
            labelStyle={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "11px",
              marginBottom: "4px",
            }}
            formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
          />

          <Area
            type="monotone"
            dataKey="price"
            stroke={isProfit ? "rgb(16, 185, 129)" : "rgb(244, 63, 94)"}
            fillOpacity={1}
            fill="url(#colorPrice)"
            strokeWidth={2.5}
            animationDuration={500}
            filter="url(#glow)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
