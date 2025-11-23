import { ArrowUpRight, ArrowDownRight } from "lucide-react"

export function MarketOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
      <MarketCard symbol="BTC/USD" price="64,231.50" change="+2.4%" trend="up" data={[40, 45, 42, 48, 46, 50, 52]} />
      <MarketCard symbol="ETH/USD" price="3,452.10" change="-0.8%" trend="down" data={[35, 32, 36, 30, 32, 28, 29]} />
      <MarketCard symbol="SOL/USD" price="148.25" change="+5.2%" trend="up" data={[10, 15, 12, 18, 20, 25, 28]} />
      <MarketCard symbol="AI/INDEX" price="1,240.00" change="+1.1%" trend="up" data={[80, 82, 85, 84, 88, 89, 90]} />
    </div>
  )
}

function MarketCard({ symbol, price, change, trend, data }: any) {
  const isUp = trend === "up"

  return (
    <div className="bg-card border border-border rounded-lg p-3 flex flex-col gap-2 hover:bg-accent/5 transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{symbol}</span>
        <span
          className={`text-xs px-1.5 py-0.5 rounded flex items-center gap-1 ${isUp ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}
        >
          {isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {change}
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-lg font-bold font-mono tracking-tight">${price}</span>
        {/* Simple sparkline visualization */}
        <div className="flex items-end gap-[2px] h-6">
          {data.map((h: number, i: number) => (
            <div
              key={i}
              className={`w-1 rounded-sm ${isUp ? "bg-emerald-500/50" : "bg-rose-500/50"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
