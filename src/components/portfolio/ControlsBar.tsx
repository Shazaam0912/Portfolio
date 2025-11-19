import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";

interface ControlsBarProps {
  projectCount: number;
  viewMode: "grid" | "index";
  onViewModeChange: (mode: "grid" | "index") => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const ControlsBar = ({ 
  projectCount, 
  viewMode, 
  onViewModeChange,
  categories,
  selectedCategory,
  onCategoryChange
}: ControlsBarProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatCategoryName = (category: string) => {
    return category === "all" ? "All" : category;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="flex items-center justify-between mb-12 px-6 bg-white"
    >
      {/* Left: Count + View Toggle */}
      <div className="flex items-center gap-3">
        {/* Count Badge */}
        <motion.div 
          key={projectCount}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-pill"
        >
          <span className="text-sm font-bold">{projectCount}</span>
        </motion.div>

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
      <div className="relative" ref={dropdownRef}>
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 bg-pill rounded-full px-5 py-2.5 shadow-pill text-sm font-medium text-foreground hover:bg-accent transition-colors"
          aria-expanded={isDropdownOpen}
        >
          <span>{formatCategoryName(selectedCategory)}</span>
          <motion.div
            animate={{ rotate: isDropdownOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-48 bg-pill rounded-2xl shadow-card-hover overflow-hidden z-50 border border-border"
            >
              <div className="py-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      onCategoryChange(category);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-sm font-medium text-left flex items-center justify-between transition-colors ${
                      selectedCategory === category
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    }`}
                  >
                    <span>{formatCategoryName(category)}</span>
                    {selectedCategory === category && (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
