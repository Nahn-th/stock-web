import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExternalLink, Clock } from "lucide-react";

const NEWS_ITEMS = [
  {
    id: 1,
    title: "SEC approves Bitcoin ETF options trading",
    source: "Bloomberg",
    time: "2 mins ago",
    impact: "HIGH",
    sentiment: "POSITIVE",
    summary:
      "The SEC has granted accelerated approval for options trading on spot Bitcoin ETFs, a move expected to increase institutional adoption.",
  },
  {
    id: 2,
    title: "Ethereum foundation sells 100 ETH",
    source: "Coindesk",
    time: "15 mins ago",
    impact: "LOW",
    sentiment: "NEUTRAL",
    summary:
      "Routine operational sale by the foundation. Market impact minimal as volume is negligible compared to daily trading.",
  },
  {
    id: 3,
    title: "Fed Chair Powell hints at rate cuts in Q4",
    source: "Reuters",
    time: "1 hour ago",
    impact: "HIGH",
    sentiment: "POSITIVE",
    summary:
      "In a recent statement, Jerome Powell suggested that inflation data is aligning with targets, opening the door for potential rate cuts.",
  },
  {
    id: 4,
    title: "Solana network congestion reports resurface",
    source: "The Block",
    time: "2 hours ago",
    impact: "MEDIUM",
    sentiment: "NEGATIVE",
    summary:
      "Users are reporting failed transactions. Developers are deploying a patch to address the scheduler issues.",
  },
];

export function NewsFeed() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-primary flex items-center gap-2">
          {" "}
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Live Market Intelligence
        </h3>
        <Badge
          variant="secondary"
          className="text-xs font-mono border-border/50 bg-background/50"
        >
          {" "}
          RAG ENABLED
        </Badge>
      </div>

      <ScrollArea className="flex-1 -mr-4 pr-4">
        <div className="flex flex-col gap-4">
          {NEWS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group relative pl-4 border-l-2 border-border hover:border-blue-500 transition-colors py-1 cursor-pointer"
            >
              <div className="absolute left-[-5px] top-[14px] w-2.5 h-2.5 rounded-full bg-border group-hover:bg-blue-500 transition-colors z-10" />

              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground flex items-center gap-1 opacity-80">
                  {" "}
                  <Clock className="h-3 w-3" /> {item.time} • {item.source}
                </span>

                <Badge
                  variant="outline"
                  className={`text-[10px] h-5 font-bold uppercase tracking-wider ${
                    item.sentiment === "POSITIVE"
                      ? "text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                      : item.sentiment === "NEGATIVE"
                        ? "text-rose-500 border-rose-500/30 bg-rose-500/10"
                        : "text-blue-500 border-blue-500/30 bg-blue-500/10"
                  }`}
                >
                  {item.sentiment}
                </Badge>
              </div>
              <h4 className="text-sm font-semibold leading-snug group-hover:text-foreground transition-colors flex items-center gap-1">
                {" "}
                {item.title}
                <ExternalLink className="h-3 w-3 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity group-hover:translate-x-0.5" />
              </h4>
              <p className="text-xs text-muted-foreground/70 mt-1 line-clamp-2">
                {" "}
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
