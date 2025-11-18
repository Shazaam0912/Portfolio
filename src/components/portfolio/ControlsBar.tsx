import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ControlsBarProps {
  projectCount: number;
  viewMode: "grid" | "index";
  onViewModeChange: (mode: "grid" | "index") => void;
}

export const ControlsBar = ({ projectCount, viewMode, onViewModeChange }: ControlsBarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="flex items-center justify-between mb-12 px-6"
    >
      {/* Left: Count + View Toggle */}
      <div className="flex items-center gap-3">
        {/* Count Badge */}
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-pill">
          <span className="text-sm font-bold">{projectCount}</span>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-pill rounded-full p-1 shadow-pill">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewModeChange("grid")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              viewMode === "grid"
                ? "bg-accent text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
            aria-pressed={viewMode === "grid"}
          >
            Grid
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewModeChange("index")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              viewMode === "index"
                ? "bg-accent text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            }`}
            aria-pressed={viewMode === "index"}
          >
            Index
          </Button>
        </div>
      </div>

      {/* Right: Filter Dropdown */}
      <button className="flex items-center gap-2 bg-pill rounded-full px-5 py-2.5 shadow-pill text-sm font-medium text-foreground hover:bg-accent transition-colors">
        <span>All</span>
        <ChevronDown className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
