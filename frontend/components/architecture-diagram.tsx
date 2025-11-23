import { ArrowRight, Database, Bot, Globe, Server, User, Zap, MessageSquare, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ArchitectureDiagram() {
  return (
    <div className="w-full bg-background/50 p-6 rounded-lg border border-border">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Zap className="text-yellow-500" />
        System Architecture Flow
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {/* Layer 1: Data Sources */}
        <div className="flex flex-col gap-4">
          <div className="text-sm font-semibold text-center text-muted-foreground mb-2">1. Data Sources</div>
          <Card className="p-4 bg-card/50 border-dashed border-primary/30 flex flex-col items-center gap-2">
            <Globe className="h-8 w-8 text-blue-400" />
            <span className="text-xs font-mono">Crypto APIs</span>
            <span className="text-[10px] text-muted-foreground">CoinGecko/Binance</span>
          </Card>
          <Card className="p-4 bg-card/50 border-dashed border-primary/30 flex flex-col items-center gap-2">
            <MessageSquare className="h-8 w-8 text-blue-400" />
            <span className="text-xs font-mono">News Feeds</span>
            <span className="text-[10px] text-muted-foreground">RSS / NewsAPI</span>
          </Card>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex items-center justify-center">
          <ArrowRight className="h-6 w-6 text-muted-foreground animate-pulse" />
        </div>

        {/* Layer 2: Cloudflare Workers (Backend) */}
        <div className="flex flex-col gap-4">
          <div className="text-sm font-semibold text-center text-muted-foreground mb-2">2. Cloudflare Workers</div>
          <Card className="p-4 bg-orange-500/10 border-orange-500/50 flex flex-col items-center gap-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-orange-500" />
            <Clock className="h-6 w-6 text-orange-500" />
            <div className="text-center">
              <div className="text-sm font-bold text-orange-400">Cron Triggers</div>
              <div className="text-[10px] text-muted-foreground">Fetch & Process Data (Every 15m)</div>
            </div>
          </Card>

          <Card className="p-4 bg-blue-500/10 border-blue-500/50 flex flex-col items-center gap-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500" />
            <Server className="h-6 w-6 text-blue-500" />
            <div className="text-center">
              <div className="text-sm font-bold text-blue-400">WebSocket Server</div>
              <div className="text-[10px] text-muted-foreground">Real-time Connection</div>
            </div>
          </Card>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex items-center justify-center">
          <ArrowRight className="h-6 w-6 text-muted-foreground animate-pulse" />
        </div>

        {/* Layer 3: AI & Storage */}
        <div className="flex flex-col gap-4">
          <div className="text-sm font-semibold text-center text-muted-foreground mb-2">3. Intelligence & Storage</div>
          <Card className="p-4 bg-purple-500/10 border-purple-500/50 flex flex-col items-center gap-3">
            <Bot className="h-8 w-8 text-purple-400" />
            <div className="text-center">
              <div className="text-sm font-bold text-purple-400">Workers AI</div>
              <div className="text-[10px] text-muted-foreground">Llama-3 (Chat)</div>
              <div className="text-[10px] text-muted-foreground">BGE (Embeddings)</div>
            </div>
          </Card>

          <Card className="p-4 bg-emerald-500/10 border-emerald-500/50 flex flex-col items-center gap-3">
            <Database className="h-8 w-8 text-emerald-400" />
            <div className="text-center">
              <div className="text-sm font-bold text-emerald-400">Vectorize DB</div>
              <div className="text-[10px] text-muted-foreground">Stores Knowledge (RAG)</div>
            </div>
          </Card>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex items-center justify-center">
          <div className="flex flex-col items-center gap-1">
            <ArrowRight className="h-6 w-6 text-muted-foreground animate-pulse" />
            <span className="text-[10px] font-mono text-muted-foreground">JSON Stream</span>
          </div>
        </div>

        {/* Layer 4: Client */}
        <div className="flex flex-col justify-center h-full">
          <div className="text-sm font-semibold text-center text-muted-foreground mb-2">4. User Interface</div>
          <Card className="h-full max-h-[200px] p-4 bg-background border-border flex flex-col items-center justify-center gap-3 shadow-xl shadow-primary/5">
            <User className="h-10 w-10 text-primary" />
            <div className="text-center">
              <div className="text-sm font-bold">Trading Dashboard</div>
              <div className="text-[10px] text-muted-foreground">Next.js App (This UI)</div>
              <div className="mt-2 text-[10px] bg-secondary px-2 py-1 rounded text-secondary-foreground">
                Connects via WebSocket
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
