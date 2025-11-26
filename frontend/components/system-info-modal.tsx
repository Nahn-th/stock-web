"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Info, X } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { InfrastructureStatus } from "@/components/infrastructure-status";
import { TechnicalSpecs } from "@/components/technical-specs";

export function SystemInfoModal() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "architecture" | "status" | "specs"
  >("architecture");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 bg-gradient-to-r from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 border-primary/30 hover:border-primary/50 transition-all duration-300"
        >
          <Info className="h-4 w-4" />
          System Info
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-background to-background/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <Info className="h-5 w-5 text-primary" />
            </div>
            System Information & Architecture
          </DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border/50 pb-4">
          <Button
            variant={activeTab === "architecture" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("architecture")}
            className={
              activeTab === "architecture"
                ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary"
                : ""
            }
          >
            Architecture
          </Button>
          <Button
            variant={activeTab === "status" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("status")}
            className={
              activeTab === "status"
                ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary"
                : ""
            }
          >
            Infrastructure Status
          </Button>
          <Button
            variant={activeTab === "specs" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("specs")}
            className={
              activeTab === "specs"
                ? "bg-gradient-to-r from-primary/20 to-primary/10 text-primary"
                : ""
            }
          >
            Technical Specs
          </Button>
        </div>

        {/* Content */}
        <div className="py-4">
          {activeTab === "architecture" && <ArchitectureDiagram />}
          {activeTab === "status" && <InfrastructureStatus />}
          {activeTab === "specs" && <TechnicalSpecs />}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            Built with Cloudflare Workers, Durable Objects, Workers AI, and KV
            Storage
          </p>
          <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
