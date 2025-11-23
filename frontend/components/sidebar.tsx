"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  LineChart,
  Newspaper,
  Settings,
  Bot,
  ChevronLeft,
  ChevronRight,
  Wallet,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  isOpen: boolean
  toggleSidebar: () => void
}

export function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
  return (
    <div
      className={cn(
        "border-r border-border bg-card flex flex-col transition-all duration-300 ease-in-out",
        isOpen ? "w-64" : "w-16",
      )}
    >
      {/* Logo Area */}
      <div className="h-14 flex items-center px-4 border-b border-border">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <LineChart className="h-5 w-5 text-primary" />
          </div>
          {isOpen && (
            <span className="font-semibold tracking-tight text-sm">
              Market<span className="text-muted-foreground">Sentinel</span>
            </span>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 py-4 flex flex-col gap-2 px-2">
        <NavItem icon={<LayoutDashboard />} label="Dashboard" isActive isOpen={isOpen} />
        <NavItem icon={<Bot />} label="AI Analysis" isOpen={isOpen} />
        <NavItem icon={<Wallet />} label="Portfolio" isOpen={isOpen} />
        <NavItem icon={<Newspaper />} label="News Feed" isOpen={isOpen} />
        <NavItem icon={<Bell />} label="Alerts" isOpen={isOpen} />
      </div>

      {/* Bottom Actions */}
      <div className="p-2 border-t border-border flex flex-col gap-2">
        <Button variant="ghost" size="sm" onClick={toggleSidebar} className="w-full justify-center hover:bg-muted">
          {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
        <NavItem icon={<Settings />} label="Settings" isOpen={isOpen} />
      </div>
    </div>
  )
}

function NavItem({
  icon,
  label,
  isActive,
  isOpen,
}: { icon: React.ReactNode; label: string; isActive?: boolean; isOpen: boolean }) {
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={cn("w-full justify-start gap-3 h-9", !isOpen && "justify-center px-0")}
    >
      {React.cloneElement(icon as React.ReactElement, { className: "h-4 w-4 shrink-0" })}
      {isOpen && <span className="text-sm truncate">{label}</span>}
    </Button>
  )
}
