import { useState } from "react";
import { Navigation } from "@/components/portfolio/Navigation";
import { Hero } from "@/components/portfolio/Hero";
import { ControlsBar } from "@/components/portfolio/ControlsBar";
import { ProjectsGrid } from "@/components/portfolio/ProjectsGrid";
import { ProjectsIndex } from "@/components/portfolio/ProjectsIndex";
import { Footer } from "@/components/portfolio/Footer";
import { projects } from "@/data/projects";

const Index = () => {
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <Hero />
        
        <ControlsBar
          projectCount={projects.length}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {viewMode === "grid" ? (
          <ProjectsGrid projects={projects} />
        ) : (
          <ProjectsIndex projects={projects} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;
