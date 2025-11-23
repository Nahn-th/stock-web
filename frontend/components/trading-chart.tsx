"use client"

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { useState, useEffect } from "react"
import { Loader2 } from "lucide-react"

// Generate initial dummy data
const generateData = (count: number) => {
  const data = []
  let price = 64000
  const now = Date.now()

  for (let i = count; i > 0; i--) {
    const change = (Math.random() - 0.48) * 200 // Slight upward trend bias
    price += change
    data.push({
      time: new Date(now - i * 60000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      price: price,
      volume: Math.floor(Math.random() * 1000),
    })
  }
  return data
}

export function TradingChart() {
  const [data, setData] = useState<any[]>([])

  // Initialize data
  useEffect(() => {
    setData(generateData(60))
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const lastPrice = prev[prev.length - 1].price
        const change = (Math.random() - 0.5) * 150
        const newPrice = lastPrice + change
        const newPoint = {
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          price: newPrice,
          volume: Math.floor(Math.random() * 1000),
        }
        return [...prev.slice(1), newPoint]
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  if (data.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const currentPrice = data[data.length - 1].price
  const startPrice = data[0].price
  const isProfit = currentPrice >= startPrice

  return (
    <div className="w-full h-full p-2 flex flex-col">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-sm font-medium text-muted-foreground">BTC/USD - Realtime Cloudflare Stream</h3>
        <p className={`text-xl font-mono font-bold ${isProfit ? "text-emerald-500" : "text-rose-500"}`}>
          ${currentPrice.toFixed(2)}
        </p>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={isProfit ? "var(--color-chart-1)" : "var(--color-chart-2)"}
                stopOpacity={0.2}
              />
              <stop
                offset="95%"
                stopColor={isProfit ? "var(--color-chart-1)" : "var(--color-chart-2)"}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} opacity={0.5} />
          <XAxis
            dataKey="time"
            stroke="var(--color-muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            minTickGap={30}
          />
          <YAxis
            domain={["auto", "auto"]}
            orientation="right"
            stroke="var(--color-muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => `$${val.toFixed(0)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--color-card)",
              borderColor: "var(--color-border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            itemStyle={{ color: "var(--color-foreground)" }}
            formatter={(value: number) => [`$${value.toFixed(2)}`, "Price"]}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke={isProfit ? "var(--color-chart-1)" : "var(--color-chart-2)"}
            fillOpacity={1}
            fill="url(#colorPrice)"
            strokeWidth={2}
            animationDuration={500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
