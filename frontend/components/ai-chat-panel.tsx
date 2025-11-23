"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bot, Send, User, Loader2, Wifi, WifiOff } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function AIChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your Market Sentinel. I monitor news, prices, and trends in real-time. Ask me about Bitcoin's latest movement or summarize the news for you.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const ws = useRef<WebSocket | null>(null)

  useEffect(() => {
    const connectWebSocket = () => {
      try {
        ws.current = new WebSocket("wss://agent-cf.mquan592003.workers.dev/ws")

        ws.current.onopen = () => {
          console.log("Connected to AI Sentinel")
          setIsConnected(true)
        }

        ws.current.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data)
            setMessages((prev) => [
              ...prev,
              {
                id: Date.now().toString(),
                role: "assistant",
                content: data.content,
                timestamp: new Date(),
              },
            ])
            setIsLoading(false)
          } catch (error) {
            console.error("Failed to parse message", error)
          }
        }

        ws.current.onerror = (error) => {
          console.error("WebSocket error:", error)
          setIsConnected(false)
          setIsLoading(false)
        }

        ws.current.onclose = () => {
          console.log("Disconnected from AI Sentinel")
          setIsConnected(false)
        }
      } catch (e) {
        console.error("Connection failed", e)
        setIsConnected(false)
      }
    }

    connectWebSocket()

    return () => {
      ws.current?.close()
    }
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({ content: userMsg.content }))
    } else {
      console.warn("WebSocket not connected, using mock response")
      setTimeout(() => {
        const mockResponse = generateMockResponse(userMsg.content)
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: "assistant",
            content: mockResponse,
            timestamp: new Date(),
          },
        ])
        setIsLoading(false)
      }, 1500)
    }
  }

  return (
    <div className="h-full flex flex-col bg-background/50 backdrop-blur-sm">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
            <Bot className="h-4 w-4 text-purple-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Sentinel AI</h3>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? "bg-emerald-500" : "bg-amber-500"}`} />
              {isConnected ? "Online • Llama-3-8b" : "Offline • Demo Mode"}
            </p>
          </div>
        </div>
        <div title={isConnected ? "Connected to Cloudflare Workers" : "Disconnected - Using Demo Mode"}>
          {isConnected ? <Wifi className="h-4 w-4 text-emerald-500" /> : <WifiOff className="h-4 w-4 text-amber-500" />}
        </div>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="h-6 w-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="h-3 w-3 text-purple-400" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-lg p-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground ml-12"
                    : "bg-muted text-foreground border border-border mr-8"
                }`}
              >
                {msg.content}
              </div>

              {msg.role === "user" && (
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-1">
                  <User className="h-3 w-3 text-primary" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="h-6 w-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                <Bot className="h-3 w-3 text-purple-400" />
              </div>
              <div className="bg-muted border border-border rounded-lg p-3 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Analyzing market data...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border bg-background/50">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about markets or news..."
            className="flex-1 bg-background"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}

function generateMockResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes("bitcoin") || lower.includes("btc")) {
    return "Based on the latest data, Bitcoin is trading around $64,230 with a bullish momentum (+2.4%). Technical indicators suggest strong support at $62,500. Recent news about ETF options is fueling positive sentiment."
  }
  if (lower.includes("news") || lower.includes("update")) {
    return "The most significant update is the SEC's approval of Bitcoin ETF options, which Bloomberg reports could increase liquidity. Meanwhile, the Fed's latest comments have calmed bond yields, supporting risk assets."
  }
  if (lower.includes("ethereum") || lower.includes("eth")) {
    return "Ethereum is currently consolidating near $3,450. There's some minor selling pressure from the Foundation's operational treasury management, but network activity remains high with L2 scaling solutions seeing record volume."
  }
  return "I'm currently in Demo Mode because the connection to Cloudflare Workers is not established. Once you deploy your worker and update the URL in the code, I'll provide real-time AI analysis using Llama-3."
}
