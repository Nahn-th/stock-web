import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function MarketOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
      <MarketCard
        symbol="BTC/USD"
        price="64,231.50"
        change="+2.4%"
        trend="up"
        data={[40, 45, 42, 48, 46, 50, 52]}
      />
      <MarketCard
        symbol="ETH/USD"
        price="3,452.10"
        change="-0.8%"
        trend="down"
        data={[35, 32, 36, 30, 32, 28, 29]}
      />
      <MarketCard
        symbol="SOL/USD"
        price="148.25"
        change="+5.2%"
        trend="up"
        data={[10, 15, 12, 18, 20, 25, 28]}
      />
      <MarketCard
        symbol="AI/INDEX"
        price="1,240.00"
        change="+1.1%"
        trend="up"
        data={[80, 82, 85, 84, 88, 89, 90]}
      />
    </div>
  );
}

function MarketCard({ symbol, price, change, trend, data }: any) {
  const isUp = trend === "up";
  return (
    <div className="group relative bg-gradient-to-br from-card/90 to-card/60 backdrop-blur-sm border border-border/60 rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-border hover:bg-card overflow-hidden">
      {/* Gradient glow overlay */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br pointer-events-none ${isUp ? "from-emerald-500/5 via-transparent to-transparent" : "from-rose-500/5 via-transparent to-transparent"}`}
      />

      {/* Subtle animated border glow */}
      <div
        className={`absolute -inset-[1px] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10 ${isUp ? "bg-gradient-to-br from-emerald-500/20 to-transparent" : "bg-gradient-to-br from-rose-500/20 to-transparent"}`}
      />

      <div className="relative z-10 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              {symbol}
            </span>
            <div
              className={`h-1.5 w-1.5 rounded-full ${isUp ? "bg-emerald-500" : "bg-rose-500"} animate-pulse shadow-sm ${isUp ? "shadow-emerald-500/50" : "shadow-rose-500/50"}`}
            />
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-lg flex items-center gap-1 font-medium backdrop-blur-sm transition-all duration-300 ${isUp ? "bg-emerald-500/15 text-emerald-500 group-hover:bg-emerald-500/25" : "bg-rose-500/15 text-rose-500 group-hover:bg-rose-500/25"}`}
          >
            {isUp ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {change}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-xl font-bold font-mono tracking-tight">
              ${price}
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
              Live
            </span>
          </div>
          {/* Enhanced sparkline visualization */}
          <div className="flex items-end gap-[2px] h-7 opacity-60 group-hover:opacity-100 transition-all duration-300">
            {data.map((h: number, i: number) => (
              <div
                key={i}
                className={`w-1.5 rounded-full transition-all duration-300 ${isUp ? "bg-gradient-to-t from-emerald-500/70 to-emerald-400/90" : "bg-gradient-to-t from-rose-500/70 to-rose-400/90"}`}
                style={{
                  height: `${h}%`,
                  transitionDelay: `${i * 15}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
