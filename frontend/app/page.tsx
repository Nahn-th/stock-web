"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { MarketOverview } from "@/components/market-overview"
import { TradingChart } from "@/components/trading-chart"
import { NewsFeed } from "@/components/news-feed"
import { AIChatPanel } from "@/components/ai-chat-panel"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground selection:bg-primary/20">
      {/* Navigation Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <DashboardHeader />

        <div className="flex-1 overflow-hidden p-2">
          <ResizablePanelGroup direction="horizontal" className="rounded-lg border border-border bg-card/50">
            {/* Main Center Panel - Charts & Data */}
            <ResizablePanel defaultSize={70} minSize={40}>
              <ResizablePanelGroup direction="vertical">
                {/* Top Section - Chart */}
                <ResizablePanel defaultSize={65} minSize={30} className="p-4">
                  <div className="h-full flex flex-col gap-4">
                    <MarketOverview />
                    <div className="flex-1 min-h-0 border rounded-md border-border bg-background/50 relative overflow-hidden">
                      <TradingChart />
                    </div>
                  </div>
                </ResizablePanel>

                <ResizableHandle withHandle />

                {/* Bottom Section - News & Signals */}
                <ResizablePanel defaultSize={35} minSize={20} className="p-4">
                  <NewsFeed />
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>

            <ResizableHandle withHandle />

            {/* Right Panel - AI Assistant */}
            <ResizablePanel defaultSize={30} minSize={20} maxSize={40} className="bg-background/20">
              <AIChatPanel />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  )
}
