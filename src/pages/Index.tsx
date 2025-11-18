import { useState, useMemo } from "react";
import { Navigation } from "@/components/portfolio/Navigation";
import { Hero } from "@/components/portfolio/Hero";
import { ControlsBar } from "@/components/portfolio/ControlsBar";
import { ProjectsGrid } from "@/components/portfolio/ProjectsGrid";
import { ProjectsIndex } from "@/components/portfolio/ProjectsIndex";
import { Footer } from "@/components/portfolio/Footer";
import { projects } from "@/data/projects";

const Index = () => {
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Extract unique categories from projects
  const categories = useMemo(() => {
    const allTypes = projects.flatMap(p => p.tags || []);
    return ["all", ...Array.from(new Set(allTypes))];
  }, []);

  // Filter projects based on selected category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === "all") {
      return projects;
    }
    return projects.filter(project => 
      project.tags?.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <Hero />
        
        <ControlsBar
          projectCount={filteredProjects.length}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {viewMode === "grid" ? (
          <ProjectsGrid projects={filteredProjects} key={selectedCategory} />
        ) : (
          <ProjectsIndex projects={filteredProjects} key={selectedCategory} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;
