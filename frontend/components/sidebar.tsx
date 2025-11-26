"use client";

import React from "react";
import { Button } from "@/components/ui/button";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

export function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
  return (
    <div
      className={cn(
        "border-r border-border/50 bg-gradient-to-b from-card/90 to-card/70 backdrop-blur-xl flex flex-col transition-all duration-300 ease-in-out relative overflow-hidden",
        isOpen ? "w-64" : "w-16",
      )}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/3 via-transparent to-transparent pointer-events-none" />

      {/* Logo Area - Enhanced */}
      <div className="relative z-10 h-14 flex items-center px-4 border-b border-border/50 bg-gradient-to-r from-card/80 to-card/60">
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 border border-primary/30 shadow-lg shadow-primary/10 transition-all duration-300 hover:scale-105">
            <LineChart className="h-5 w-5 text-primary" />
          </div>
          {isOpen && (
            <span className="font-bold tracking-tight text-sm bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Market
              <span className="font-normal text-muted-foreground">
                Sentinel
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="relative z-10 flex-1 py-4 flex flex-col gap-1.5 px-2">
        <NavItem
          icon={<LayoutDashboard />}
          label="Dashboard"
          isActive
          isOpen={isOpen}
        />
        <NavItem icon={<Bot />} label="AI Analysis" isOpen={isOpen} />
        <NavItem icon={<Wallet />} label="Portfolio" isOpen={isOpen} />
        <NavItem icon={<Newspaper />} label="News Feed" isOpen={isOpen} />
        <NavItem icon={<Bell />} label="Alerts" isOpen={isOpen} />
      </div>

      {/* Bottom Actions - Enhanced */}
      <div className="relative z-10 p-2 border-t border-border/50 bg-gradient-to-r from-card/80 to-card/60 flex flex-col gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="w-full justify-center hover:bg-muted/80 transition-all duration-300 hover:scale-105 rounded-xl"
        >
          {isOpen ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </Button>
        <NavItem icon={<Settings />} label="Settings" isOpen={isOpen} />
      </div>
    </div>
  );
}

function NavItem({
  icon,
  label,
  isActive,
  isOpen,
}: {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  isOpen: boolean;
}) {
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={cn(
        "w-full justify-start gap-3 h-10 transition-all duration-300 rounded-xl group relative overflow-hidden",
        !isOpen && "justify-center px-0",
        isActive
          ? "bg-gradient-to-r from-primary/15 to-primary/10 text-primary hover:from-primary/20 hover:to-primary/15 shadow-sm shadow-primary/10 border border-primary/20"
          : "hover:bg-muted/80 hover:scale-[1.02]",
      )}
    >
      {/* Hover gradient effect */}
      {!isActive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary/5 to-transparent" />
      )}

      <div className="relative z-10 flex items-center gap-3 w-full">
        {React.cloneElement(icon as React.ReactElement, {
          className: cn(
            "h-4 w-4 shrink-0 transition-all duration-300",
            isActive && "text-primary",
            !isActive && "group-hover:scale-110",
          ),
        })}
        {isOpen && (
          <span
            className={cn(
              "text-sm truncate font-medium transition-colors",
              isActive && "text-primary",
            )}
          >
            {label}
          </span>
        )}
      </div>

      {/* Active indicator */}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-primary to-primary/50 rounded-r-full" />
      )}
    </Button>
  );
}
